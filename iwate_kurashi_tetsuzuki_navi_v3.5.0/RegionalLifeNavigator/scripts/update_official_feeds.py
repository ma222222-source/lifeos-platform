#!/usr/bin/env python3
"""33市町村の公式サイトからRSS/Atomを自動検出し、公式新着JSONを更新します。標準ライブラリのみ使用。"""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urljoin, urlparse
from html.parser import HTMLParser
import json, datetime, email.utils, xml.etree.ElementTree as ET, re, hashlib
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'data'/'official-feed.json'
TIMEOUT=15
UA='IwateLifeNavigator/3.5 (+official-data-updater)'
class Discovery(HTMLParser):
    def __init__(self): super().__init__(); self.feeds=[]; self.links=[]; self.title=''; self._title=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='title': self._title=True
        if tag=='link' and 'alternate' in a.get('rel','').lower() and any(x in a.get('type','').lower() for x in ('rss','atom','xml')) and a.get('href'): self.feeds.append(a['href'])
        if tag=='a' and a.get('href'): self.links.append((a.get('href',''),a.get('title','')))
    def handle_endtag(self,tag):
        if tag=='title': self._title=False
    def handle_data(self,data):
        if self._title:self.title+=data

def request(url):
    req=Request(url,headers={'User-Agent':UA,'Accept':'application/rss+xml, application/atom+xml, application/xml, text/xml, text/html;q=0.9,*/*;q=0.5'})
    with urlopen(req,timeout=TIMEOUT) as r:return r.read(),r.headers.get_content_type(),r.geturl()
def txt(node,*names):
    for name in names:
        found=node.find(name)
        if found is not None and found.text:return found.text.strip()
    return ''
def date(value):
    if not value:return None
    try:return email.utils.parsedate_to_datetime(value).astimezone(datetime.timezone.utc).isoformat()
    except Exception:return value
def parse_feed(raw,source,feed_url):
    root=ET.fromstring(raw); rows=[]; now=datetime.datetime.now(datetime.timezone.utc).isoformat()
    if root.tag.lower().endswith('rss') or root.find('.//item') is not None:
        for n in root.findall('.//item')[:50]:
            link=txt(n,'link'); title=txt(n,'title')
            if title and link: rows.append({'id':txt(n,'guid') or hashlib.sha256((title+link).encode()).hexdigest(),'title':title,'url':urljoin(feed_url,link),'publishedAt':date(txt(n,'pubDate','date'))})
    else:
        ns='{http://www.w3.org/2005/Atom}'
        for n in root.findall('.//'+ns+'entry')[:50]:
            link=n.find(ns+'link'); href=link.get('href','') if link is not None else ''
            title=txt(n,ns+'title')
            if title and href: rows.append({'id':txt(n,ns+'id') or hashlib.sha256((title+href).encode()).hexdigest(),'title':title,'url':urljoin(feed_url,href),'publishedAt':txt(n,ns+'updated',ns+'published')})
    return [dict(x,sourceId=source['id'],sourceName=source['name'],municipality=source['municipality'],official=True,fetchedAt=now,feedUrl=feed_url) for x in rows]
def discover(source):
    raw,ctype,final=request(source['url'])
    if any(x in ctype for x in ('rss','atom','xml')): return final,raw
    p=Discovery(); p.feed(raw.decode('utf-8','ignore'))
    candidates=[urljoin(final,x) for x in p.feeds]
    if not candidates:
        for href,_ in p.links:
            h=href.lower()
            if any(k in h for k in ('rss','atom','feed')) and not h.startswith(('javascript:','mailto:')):candidates.append(urljoin(final,href))
    for candidate in dict.fromkeys(candidates):
        try:
            fraw,fctype,ffinal=request(candidate)
            ET.fromstring(fraw)
            return ffinal,fraw
        except Exception:pass
    raise RuntimeError('RSS/Atomを自動検出できませんでした')
def main():
    data=json.loads(OUT.read_text(encoding='utf-8')); old={x.get('id'):x for x in data.get('items',[]) if x.get('id')}; items=[]; errors=[]; ok=0; discovered=0
    for source in data.get('sources',[]):
        if not source.get('enabled',True):continue
        try:
            if source['type']=='rss': feed_url,raw=source['url'],request(source['url'])[0]
            else: feed_url,raw=discover(source); discovered+=1
            rows=parse_feed(raw,source,feed_url); items.extend(rows); ok+=1
            source['status']='ok'; source['feedUrl']=feed_url; source['lastFetchedAt']=datetime.datetime.now(datetime.timezone.utc).isoformat(); source.pop('lastError',None)
            print('OK',source['municipality'],len(rows),feed_url)
        except Exception as exc:
            source['status']='unavailable'; source['lastError']=str(exc); errors.append({'sourceId':source['id'],'municipality':source['municipality'],'error':str(exc)})
            items.extend(x for x in old.values() if x.get('sourceId')==source['id']); print('SKIP',source['municipality'],exc)
    unique={x['id']:x for x in items if x.get('id')}; rows=sorted(unique.values(),key=lambda x:x.get('publishedAt') or x.get('fetchedAt') or '',reverse=True)[:600]
    data['items']=rows; data['updatedAt']=datetime.datetime.now(datetime.timezone.utc).isoformat(); data['errors']=errors; data['coverage']={'municipalitiesRegistered':33,'sourcesRegistered':len(data.get('sources',[])),'successfulSources':ok,'feedsDiscovered':discovered,'items':len(rows)}
    OUT.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8'); print('saved',OUT,len(rows),'sources',ok)
if __name__=='__main__':main()
