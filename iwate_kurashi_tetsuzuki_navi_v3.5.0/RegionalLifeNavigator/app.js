const municipalityNames = ['盛岡市','宮古市','大船渡市','花巻市','北上市','久慈市','遠野市','一関市','陸前高田市','釜石市','二戸市','八幡平市','奥州市','滝沢市','雫石町','葛巻町','岩手町','紫波町','矢巾町','金ケ崎町','西和賀町','平泉町','住田町','大槌町','山田町','岩泉町','田野畑村','普代村','軽米町','野田村','九戸村','洋野町','一戸町'];

const municipalityUrls = Object.freeze({
  '盛岡市':'https://www.city.morioka.iwate.jp/','八幡平市':'https://www.city.hachimantai.lg.jp/','雫石町':'https://www.town.shizukuishi.iwate.jp/','葛巻町':'https://www.town.kuzumaki.iwate.jp/','岩手町':'https://www.town.iwate.iwate.jp/','滝沢市':'https://www.city.takizawa.iwate.jp/','紫波町':'https://www.town.shiwa.iwate.jp/','矢巾町':'https://www.town.yahaba.iwate.jp/',
  '花巻市':'https://www.city.hanamaki.iwate.jp/','北上市':'https://www.city.kitakami.iwate.jp/','遠野市':'https://www.city.tono.iwate.jp/','一関市':'https://www.city.ichinoseki.iwate.jp/','奥州市':'https://www.city.oshu.iwate.jp/','西和賀町':'https://www.town.nishiwaga.lg.jp/','金ケ崎町':'https://www.town.kanegasaki.iwate.jp/','平泉町':'https://www.town.hiraizumi.iwate.jp/',
  '宮古市':'https://www.city.miyako.iwate.jp/','大船渡市':'https://www.city.ofunato.iwate.jp/','陸前高田市':'https://www.city.rikuzentakata.iwate.jp/','釜石市':'https://www.city.kamaishi.iwate.jp/','住田町':'https://www.town.sumita.iwate.jp/','大槌町':'https://www.town.otsuchi.iwate.jp/','山田町':'https://www.town.yamada.iwate.jp/','岩泉町':'https://www.town.iwaizumi.iwate.jp/','田野畑村':'https://www.vill.tanohata.iwate.jp/',
  '久慈市':'https://www.city.kuji.iwate.jp/','二戸市':'https://www.city.ninohe.lg.jp/','普代村':'https://www.vill.fudai.iwate.jp/','軽米町':'https://www.town.karumai.iwate.jp/','野田村':'https://www.vill.noda.iwate.jp/','九戸村':'https://www.vill.kunohe.iwate.jp/','洋野町':'https://www.town.hirono.iwate.jp/','一戸町':'https://www.town.ichinohe.iwate.jp/'
});


const guides = {
  moving:{icon:'住',title:'引っ越しをする・した',summary:'住所変更と新生活の手続き',time:'目安 2分',keywords:['引っ越し','転入','転出','転居','住所','住民票','水道','ガス','電気','保険','住む'],lead:'住所変更を先に済ませると、その後の手続きが進めやすくなります。',links:[['マイナポータル','https://myna.go.jp/']],items:[['転入・転居・転出の届出','住民票の住所を変える手続きです。転出する市町村と、住み始めた市町村で確認します。','14日以内'],['健康保険・年金の住所変更','加入している人は、住所変更と保険証の手続きを確認します。','早めに'],['電気・水道・ガスの開始連絡','開始日や立ち会いの有無を、各事業者に確認します。','入居前'],['子どもの転校・保育園の相談','在学・在園中なら、学校や自治体にも早めに連絡します。','早めに']]},
  certificate:{icon:'証',title:'住民票・証明書を取りたい',summary:'住民票、戸籍、印鑑登録などの確認',time:'目安 2分',keywords:['住民票','証明書','戸籍','印鑑証明','印鑑登録','課税証明','納税証明','コンビニ交付','マイナンバー'],lead:'証明書は使い道によって必要な種類が異なります。必要な証明書を確認してから、選んだ市町村の公式案内で窓口・必要なものを確認しましょう。',links:[['マイナポータル','https://myna.go.jp/'],['デジタル庁：マイナンバー制度','https://www.digital.go.jp/policies/mynumber/']],items:[['必要な証明書と使い道を確認','提出先から、住民票・戸籍・印鑑証明など、どの証明書が必要かを確認します。','まず確認'],['市町村の公式案内で窓口を確認','取り扱う窓口、受付時間、手数料、利用できる方法は市町村ごとに異なります。','出かける前'],['本人確認書類などを準備','必要な本人確認書類や、印鑑登録証などを市町村の案内で確認します。','出かける前'],['代理人が行く場合は条件を確認','委任状などが必要になる場合があります。本人以外が申請する場合は事前に確認します。','事前に']]},
  medical:{icon:'医',title:'病院・薬局を探したい',summary:'診療中の医療機関や薬局を確認',time:'目安 1分',keywords:['病院','医療','救急','夜間','休日診療','診療中','発熱','けが','薬局','薬','歯科','小児科'],lead:'生命の危険が疑われるときは119番を優先してください。それ以外は、公式の医療情報で診療中の医療機関や薬局を確認しましょう。',links:[['医療情報ネット（ナビイ）','https://www.iryou.teikyouseido.mhlw.go.jp/znk-web/juminkanja/S2300/initialize'],['岩手県：医療機能情報提供制度','https://www.pref.iwate.jp/kurashikankyou/iryou/seido/1079914/1030358.html']],items:[['緊急かどうかを先に判断','生命の危険が疑われるとき、救急車が必要なときは119番を優先します。','すぐに'],['診療中・休日夜間の医療機関を探す','医療情報ネット（ナビイ）で、場所や受付時間などから医療機関を確認します。','受診前'],['受診前に受付方法を確認','診療時間、受付の可否、持ち物などは変わることがあるため、医療機関へ確認します。','受診前'],['薬局を探す','薬局も医療情報ネットで検索できます。処方箋や薬の相談は薬局へ確認します。','必要に応じて']]},
  waste:{icon:'分',title:'ごみ・粗大ごみを出したい',summary:'分別、収集日、粗大ごみの出し方',time:'目安 2分',keywords:['ごみ','ゴミ','分別','粗大ごみ','収集日','資源ごみ','リサイクル','不用品','家電','ごみ捨て'],lead:'ごみの分別・収集日・粗大ごみの出し方は市町村ごとに異なります。選んだ市町村の公式案内で、品目ごとの出し方を確認しましょう。',links:[['岩手県：一般廃棄物','https://www.pref.iwate.jp/kurashikankyou/kankyou/ippai/1006101.html'],['岩手県：不用品回収を頼む前の注意','https://www.pref.iwate.jp/kurashikankyou/kankyou/ippai/1006103.html']],items:[['品目と分別区分を確認','燃やすごみ、資源ごみ、粗大ごみなど、出したい物がどの区分か市町村の案内で確認します。','まず確認'],['収集日・場所・時間を確認','出せる曜日や場所、時間は地域ごとに異なります。収集カレンダーや公式案内を確認します。','出す前'],['粗大ごみの方法を確認','収集、持ち込みなど、粗大ごみの扱いは市町村ごとに異なります。予約や手数料の要否を確認します。','出す前'],['不用品回収を頼む前に公式案内を確認','回収方法が分からないときは、まず市町村の具体的な案内を確認します。','依頼前']]},
  snow:{icon:'路',title:'雪道・通行止めを確認したい',summary:'道路状況、除雪、通行規制の確認',time:'目安 1分',keywords:['雪','雪道','除雪','通行止め','道路','凍結','積雪','路面','冬','気温','交通規制'],lead:'雪や凍結で危険を感じるときは、無理に移動せず、出発前に公式の道路情報を確認しましょう。',links:[['岩手県道路情報提供サービス','https://www.douro.com/'],['岩手県：通行規制情報','https://www.pref.iwate.jp/kendozukuri/douro/ijikanri/1038106/index.html']],items:[['道路情報で通行規制を確認','岩手県道路情報提供サービスで、災害・工事・冬期の通行規制を確認します。','出発前'],['路面・気温・雪量を確認','路面監視カメラや気温、冬期の雪量情報を確認し、移動の判断に役立てます。','出発前'],['市町村の除雪案内を確認','生活道路などの除雪に関する案内は、選んだ市町村の公式サイトで確認します。','必要に応じて'],['危険な場合は移動を見合わせる','視界や路面の状況が悪いときは、不要不急の移動を避けます。','すぐに']]},
  pet:{icon:'犬',title:'犬・猫が迷子・保護された',summary:'保護動物、迷子、飼育の公式案内',time:'目安 2分',keywords:['犬','猫','ペット','迷子','保護犬','保護猫','動物','野良猫','譲渡','犬がいない','猫がいない','犬を保護','猫を保護'],lead:'犬や猫がいなくなった、または保護したときは、まず安全を確保し、岩手県の保護動物情報を確認しましょう。かみつき・けがなどで人や動物に危険があるときは、無理に近づかず警察や関係機関へ相談してください。',links:[['岩手県：岩手県内の保護動物情報','https://www.pref.iwate.jp/kurashikankyou/anzenanshin/pet/1004615.html'],['岩手県：動物愛護管理','https://www.pref.iwate.jp/kurashikankyou/anzenanshin/pet/index.html'],['岩手県：犬、猫の譲渡情報','https://www.pref.iwate.jp/kennan/hana_hoken/1013542/1013544.html']],items:[['迷子なら特徴と最後に見た場所を整理','首輪・写真・名前・犬種や毛色、最後に見た場所と時刻を整理します。岩手県の保護動物情報で該当する動物がいないか確認します。','まず確認'],['保護した動物は安全を優先','近づくことで危険がある場合は無理に触れません。けがや事故を防ぐため、安全な距離を保ちます。','すぐに'],['岩手県の保護動物情報を確認','保護・収容された犬や猫の情報は、岩手県の公式案内で確認します。地域の保健所などの案内もあわせて確認します。','早めに'],['飼育・譲渡は公式の注意事項を確認','飼い続けられるか、譲渡や保護に関する条件を、岩手県の動物愛護管理の案内で確認します。','相談前'],['市町村の案内も確認','犬の登録など地域で必要な手続きは、選んだ市町村の公式サイトで確認します。','必要に応じて']]},
  water:{icon:'水',title:'水道・断水・水漏れを相談したい',summary:'水道、下水道、断水、水漏れの確認',time:'目安 2分',keywords:['水道','下水道','断水','水漏れ','水道料金','排水','トイレ','浄化槽','水が出ない'],lead:'水漏れ・断水・下水道の相談先や対応は市町村ごとに異なります。選んだ市町村の公式案内で確認しましょう。',links:[['岩手県：市町村公式サイト一覧','https://www.pref.iwate.jp/kensei/toukei/toukei/1012206.html']],items:[['症状と場所を確認','水が出ない、水漏れ、下水道など、今起きていることと場所を整理します。','まず確認'],['市町村の水道・下水道案内を確認','断水・水漏れ・料金などの相談先は、選んだ市町村の公式案内で確認します。','早めに'],['断水のときは公式のお知らせを確認','復旧予定や給水に関する案内は、自治体からのお知らせを確認します。','必要に応じて'],['料金・名義変更は必要なものを確認','水道料金や引っ越しに伴う手続きは、市町村の案内で必要なものを確認します。','手続き前']]},
  death:{icon:'届',title:'家族が亡くなった',summary:'死亡届と、その後の生活の手続き',time:'目安 3分',keywords:['亡くなった','死亡','死亡届','葬儀','葬式','相続','遺族','おくやみ','死亡診断書','年金'],lead:'まずは、死亡届を出す市町村の窓口と、必要な書類を確認しましょう。手続きを一度に抱え込まず、順番に確認することが大切です。',links:[['厚生労働省：死亡診断書（死体検案書）','https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/sibousinndannsyo.html'],['政府広報：相続の基本','https://www.gov-online.go.jp/article/202403/entry-5848.html']],items:[['死亡届の提出先と必要書類を確認','死亡の事実を知った日から原則7日以内の届出が必要です。死亡診断書など必要なものを、市町村の戸籍窓口へ確認します。','まず確認'],['健康保険・年金・勤務先へ連絡','加入していた制度や勤め先ごとに、必要な届出や受け取れる案内を確認します。','早めに'],['契約や口座に関する書類をまとめる','保険、年金、公共料金、金融機関などの案内を一か所に集め、誰に確認するかを整理します。','少しずつ'],['相続の相談先を確認','相続人や財産の状況で必要なことが変わります。政府の案内や専門の相談窓口で確認します。','状況に応じて']]},
  child:{icon:'子',title:'子どもが生まれた',summary:'出生届、健康保険、子育て支援',time:'目安 2分',keywords:['子ども','出産','出生','赤ちゃん','保育園','児童手当','子育て','予防接種','母子手帳','妊娠'],lead:'出生届には期限があります。必要書類を産院や自治体に確認しましょう。',links:[['こども家庭庁','https://www.cfa.go.jp/'],['マイナポータル','https://myna.go.jp/']],items:[['出生届を出す','出生証明書が必要です。提出先は本籍地・届出人の所在地・子どもの出生地の市町村です。','14日以内'],['健康保険に加入させる','親の健康保険の扶養に入れるか、国民健康保険の手続きが必要かを確認します。','早めに'],['児童手当を確認する','お住まいの市町村で申請方法と必要なものを確認します。','早めに'],['乳幼児健診・予防接種の案内を受け取る','自治体から届く案内や母子健康手帳を確認します。','数か月以内']]},
  pregnancy:{icon:'母',title:'妊娠した・出産の準備をしたい',summary:'母子健康手帳、健診、相談先の確認',time:'目安 2分',keywords:['妊娠','妊婦','出産予定','出産準備','母子健康手帳','母子手帳','妊婦健診','妊娠届','里帰り出産','不妊','産後'],lead:'妊娠に気づいたら、まずお住まいの市町村で妊娠の届出と母子健康手帳の案内を確認しましょう。体調の急変や強い痛み・出血などがあるときは、かかりつけの産婦人科または119番を優先してください。',links:[['岩手県子育て応援ポータルサイト','https://www5.pref.iwate.jp/~hp0359/'],['こども家庭庁：母子保健・不妊症・不育症など','https://www.cfa.go.jp/policies/boshihoken'],['マイナポータル','https://myna.go.jp/']],items:[['体調の急変は医療機関へ相談','強い腹痛・出血など、急いで相談したい症状があるときは、かかりつけの産婦人科へ連絡します。緊急で救急車が必要なときは119番を優先します。','急ぐとき'],['市町村で妊娠の届出を確認','母子健康手帳の交付や妊婦健診の案内は市町村ごとに異なります。選んだ市町村の公式サイトで、窓口・必要なもの・予約の有無を確認します。','早めに'],['母子健康手帳を受け取る','妊娠中の健診、出産後の手続き、子どもの予防接種などで使います。交付方法はお住まいの市町村で確認します。','届出時'],['妊婦健診・出産する場所を相談','受診の予定や出産する場所について、医療機関と相談します。受診票などの扱いも市町村・医療機関の案内を確認します。','早めに'],['不安や生活面のことも相談','妊娠・出産・子育ての不安、生活面の困りごとは、市町村の母子保健担当や岩手県の子育て応援ポータルの相談先を確認します。','迷ったら']]},
  care:{icon:'介',title:'家族の介護が必要になった',summary:'相談窓口、介護保険、日々の支え',time:'目安 3分',keywords:['介護','高齢者','認知症','親','施設','要介護','ケアマネ','地域包括','老人','物忘れ'],lead:'一人で抱えず、まず地域包括支援センターへ相談するのが近道です。',links:[['岩手県 地域包括支援センター','https://www.pref.iwate.jp/kurashikankyou/fukushi/koureisha/1003646/1003649.html'],['岩手県 介護情報ポータル','https://www.pref.iwate.jp/kurashikankyou/fukushi/kaigo/kaigo/index.html']],items:[['地域包括支援センターへ相談','介護の総合相談窓口です。お住まいの地域の相談先を確認します。','まず最初に'],['要介護認定を申請する','介護サービスを使うための申請です。本人や家族が市町村へ申請できます。','早めに'],['主治医と困りごとを共有','通院、薬、日常生活で困っていることをメモして相談します。','早めに'],['家族の休息も相談する','短期利用など、介護する家族が休む仕組みも一緒に相談します。','継続して']]},
  income:{icon:'円',title:'仕事・収入に困っている',summary:'相談窓口、仕事、生活の立て直し',time:'目安 2分',keywords:['生活費','お金','収入','仕事','失業','家賃','給付金','借金','ハローワーク','困窮','職探し'],lead:'期限がある制度もあります。退職日や収入が変わった日を控えて相談しましょう。',links:[['岩手県 生活困窮者自立支援制度','https://www.pref.iwate.jp/kurashikankyou/fukushi/seikatujiritsusien/1003572.html'],['ハローワークインターネットサービス','https://www.hellowork.mhlw.go.jp/']],items:[['相談窓口を確認する','岩手県の案内で、お住まいの地域の自立相談支援機関を確認できます。','早めに'],['ハローワークへ相談','仕事探しだけでなく、雇用保険の手続きについても相談できます。','早めに'],['健康保険・年金の切替を確認','退職後は保険や年金の手続きが必要になる場合があります。','早めに'],['必要書類を保管する','離職票、退職証明、本人確認書類、通帳などをまとめておきます。','すぐに']]},
  disaster:{icon:'災',title:'災害に備える・被害を受けた',summary:'避難、安否確認、生活再建の情報',time:'目安 1分',keywords:['災害','避難','地震','大雨','洪水','台風','火事','り災','被害','防災','津波','土砂'],lead:'危険が迫っているときは、この案内より自治体の避難情報・緊急情報を優先してください。',links:[['岩手県 防災','https://www.pref.iwate.jp/kurashikankyou/anzenanshin/bosai/index.html'],['気象庁 防災情報','https://www.jma.go.jp/bosai/']],items:[['自治体の避難情報を確認','避難場所と避難の必要性を、公式情報で確認します。','すぐに'],['家族・近所の安否を確認','無理のない範囲で、連絡方法や集合場所を確認します。','すぐに'],['被害を写真で記録する','片付ける前に、家や家財の被害を写真で残すと手続きに役立つ場合があります。','早めに'],['り災証明書を自治体へ確認','支援制度の利用に必要になることがあります。市町村の案内を確認します。','早めに']]},
  car:{icon:'車',title:'車・運転免許の手続きをしたい',summary:'免許更新、住所変更、車検・登録の確認',time:'目安 2分',keywords:['車','自動車','運転免許','免許更新','免許証','車検','車検証','名義変更','住所変更','バイク','軽自動車','ナンバー'],lead:'運転免許と車の登録・車検では案内先が異なります。何を変えたいかを整理して、公式の手続き案内を確認しましょう。',links:[['岩手県警察：運転免許','https://www.pref.iwate.jp/kenkei/kotsu/menkyo/'],['東北運輸局：岩手運輸支局 自動車登録','https://wwwtb.mlit.go.jp/tohoku/it/it-to01.html'],['国土交通省：自動車の検査・登録','https://www.mlit.go.jp/jidosha/jidosha_tk6_000064.html']],items:[['必要な手続きを分けて確認','免許更新・免許の記載変更なのか、車検・車検証・車の登録なのかを確認します。','まず確認'],['運転免許は岩手県警察の案内を確認','更新や住所変更などは、岩手県警察の運転免許案内で受付場所・必要なものを確認します。','出かける前'],['車検・登録は運輸局の公式案内を確認','普通車の車検や登録に関する手続きは、岩手運輸支局・国土交通省の案内を確認します。','手続き前'],['車検証などを手元に用意','車の手続きを相談・確認する場合は、車検証など車両が分かる書類を手元に用意します。','確認時']]},
  tax:{icon:'税',title:'税金・納付・確定申告を確認したい',summary:'住民税、県税、納付、確定申告の確認',time:'目安 2分',keywords:['税金','住民税','市民税','県民税','納付','納税','確定申告','所得税','税金払えない','納税通知書','自動車税','税金'],lead:'住民税は市町村、県税は岩手県、所得税・確定申告は国税庁が主な案内先です。届いた書類の種類を確認して、公式案内へ進みましょう。',links:[['岩手県：県税の納税','https://www.pref.iwate.jp/kensei/zei/nouzei/index.html'],['岩手県：県税について','https://www.pref.iwate.jp/kensei/zei/soudan/1011281.html'],['国税庁：確定申告等情報','https://www.nta.go.jp/taxes/tetsuzuki/shinkoku/index.htm']],items:[['届いた書類の種類を確認','住民税・県税・所得税など、通知書や案内に書かれている税目と期限を確認します。','まず確認'],['住民税は選んだ市町村の公式案内を確認','住民税や市民税に関する窓口・納付方法は、選んだ市町村の公式案内で確認します。','確認時'],['県税は岩手県の案内を確認','自動車税など県税に関する納付・相談は、岩手県の県税案内を確認します。','確認時'],['確定申告は国税庁の公式案内を確認','所得税や確定申告については、国税庁の案内で手続き方法や必要な情報を確認します。','申告前'],['納付が難しいときは早めに相談','一度に納めることが難しい場合も、放置せず、通知書にある窓口や公式案内を早めに確認します。','早めに']]},
  fraud:{icon:'守',title:'詐欺・契約トラブルを相談したい',summary:'不審な連絡、請求、契約の相談先',time:'目安 1分',keywords:['詐欺','特殊詐欺','詐欺メール','詐欺電話','怪しい','不審','だまされた','振り込んだ','契約','解約','消費者','請求','副業詐欺','投資詐欺','SNS詐欺'],lead:'電話・メール・SNSなどでお金や個人情報を求められたときは、慌てて支払ったり送ったりせず、公式の相談先へ確認しましょう。身の危険や進行中の犯罪は110番を優先してください。',links:[['岩手県：消費生活相談窓口','https://www.pref.iwate.jp/kurashikankyou/shouhiseikatsu/soudan/1004975.html'],['岩手県警察：特殊詐欺発生情報','https://www.pref.iwate.jp/kenkei/anzen/sagi/3002229/index.html'],['岩手県警察：特殊詐欺','https://www.pref.iwate.jp/kenkei/anzen/sagi/index.html']],items:[['支払い・送信は一度止める','不審な連絡でお金や個人情報を求められたときは、慌てて支払いや送信をせず、いったん画面や連絡内容を残します。','すぐに'],['危険や進行中の犯罪は110番','身の危険がある、犯罪が進行しているなど緊急の場合は110番を優先します。','緊急時'],['消費者トラブルは188へ相談','契約・請求・解約など消費生活の困りごとは、消費者ホットライン188や岩手県の相談窓口を確認します。','早めに'],['詐欺の情報は岩手県警察で確認','手口や被害情報は岩手県警察の公式情報で確認し、必要に応じて警察へ相談します。','確認時'],['連絡内容を保存する','相手の連絡先、メッセージ、画面、振込先などは、消さずに記録しておくと相談時に役立ちます。','相談前']]},
  disability:{icon:'福',title:'障がい福祉・手帳の相談をしたい',summary:'手帳、福祉サービス、相談窓口の確認',time:'目安 2分',keywords:['障害','障がい','障害者','障がい者','障害者手帳','手帳','療育手帳','精神障害者保健福祉手帳','身体障害者手帳','福祉サービス','補装具','就労支援'],lead:'手帳の申請・変更や福祉サービスの利用は、まずお住まいの市町村の障がい福祉担当窓口に確認すると進めやすくなります。必要な条件や書類は状況によって異なります。',links:[['岩手県：障がい福祉','https://www.pref.iwate.jp/kurashikankyou/fukushi/shougai/index.html'],['岩手県：手帳・手当・給付・助成','https://www.pref.iwate.jp/kurashikankyou/fukushi/shougai/techou/index.html'],['岩手県：障がい相談','https://www.pref.iwate.jp/fukushisoudan/shougai/index.html']],items:[['困っていることを整理','手帳、通所・就労・生活の支援、補装具など、相談したい内容を短く整理します。','まず確認'],['市町村の障がい福祉窓口を確認','申請や福祉サービスの相談窓口・必要なものは、選んだ市町村の公式案内で確認します。','相談前'],['手帳・給付の公式案内を確認','手帳や給付・助成については、岩手県の公式案内も確認します。','必要に応じて'],['利用したい支援を相談','福祉サービスを利用したい場合は、利用条件や相談先を市町村の窓口で確認します。','早めに'],['書類は窓口の案内に合わせて準備','診断書などが必要になる場合があります。先に窓口の公式案内で確認してから準備します。','手続き前']]},
  mental:{icon:'心',title:'こころの不調・依存を相談したい',summary:'つらさ、不眠、ひきこもり、依存の相談先',time:'目安 1分',keywords:['つらい','眠れない','不眠','こころ','心','メンタル','うつ','孤独','ひきこもり','依存','アルコール','ギャンブル','薬物','自殺','消えたい'],lead:'ひとりで抱えず、相談先につながることを優先しましょう。自分や他者を傷つけるおそれなど、今すぐの危険を感じるときは119番または110番を優先してください。',links:[['岩手県精神保健福祉センター','https://www.pref.iwate.jp/seishinhoken/'],['岩手県：電話相談・来所相談のご案内','https://www.pref.iwate.jp/seishinhoken/1037916/1038034/'],['岩手県：依存症相談拠点機関','https://www.pref.iwate.jp/seishinhoken/1065036.html']],items:[['今すぐの危険がないか確認','自分や他者を傷つけるおそれなど、今すぐの危険を感じるときは119番または110番を優先します。','緊急時'],['話せる人や相談先につながる','一人で抱え込まず、家族・身近な人・医療機関・公的な相談先など、話せる先を一つ選びます。','早めに'],['岩手県のこころの相談を確認','岩手県精神保健福祉センターの公式案内で、電話・来所などの相談方法を確認します。','相談前'],['依存が心配なときは専用相談を確認','アルコール・薬物・ギャンブルなどが生活に影響していると感じる場合は、岩手県の依存症相談案内を確認します。','必要に応じて'],['受診・相談で伝えたいことをメモ','いつ頃から、眠りや気分、生活で困ることが続いているかを簡単にメモすると相談しやすくなります。','相談前']]},
  insurance:{icon:'保',title:'健康保険・年金の手続きをしたい',summary:'国民健康保険、国民年金、保険料の確認',time:'目安 2分',keywords:['健康保険','国民健康保険','国保','保険','保険証','資格確認書','年金','国民年金','社会保険','扶養','退職','保険料','加入','脱退'],lead:'退職・転職・引っ越しなどで保険や年金の手続きが必要になる場合があります。加入している制度や変わった日を確認し、まず市町村の公式案内で確認しましょう。',links:[['厚生労働省：国民健康保険の加入・脱退','https://www.mhlw.go.jp/stf/newpage_21539.html'],['日本年金機構：年金に加入する','https://www.nenkin.go.jp/service/mokutekibetsu/kojin/kanyu/index.html'],['日本年金機構：国民年金の加入手続き','https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-04.html?referral=square']],items:[['変わった日と加入状況を確認','退職・転職・引っ越し・扶養の変更など、いつ何が変わったかと、今加入している保険・年金を確認します。','まず確認'],['健康保険は市町村の公式案内を確認','国民健康保険の加入・脱退は、選んだ市町村の窓口、期限、必要書類を公式案内で確認します。','早めに'],['年金の手続き先を確認','国民年金に関する手続きは、市町村または年金事務所の公式案内で確認します。','早めに'],['必要書類を案内に合わせて準備','本人確認書類や退職・扶養に関する書類など、必要なものは公式案内を確認してから準備します。','出かける前'],['保険料の支払いが難しいときは相談','保険料・年金保険料の納付が難しい場合も、放置せず早めに市町村や年金の相談先へ確認します。','早めに']]},
  family:{icon:'家',title:'離婚・家族の法律手続きを相談したい',summary:'離婚届、子どものこと、法律相談の確認',time:'目安 2分',keywords:['離婚','離婚したい','別居','別居したい','親権','養育費','面会交流','DV','家庭裁判所','家族','夫婦','婚姻','法律相談'],lead:'離婚や家族に関する手続きは状況で必要なことが変わります。危険を感じるときは安全を優先し、届出や法律上の判断は公式案内・相談窓口で確認しましょう。',links:[['法務省：離婚届','https://www.moj.go.jp/ONLINE/FAMILYREGISTER/5-3.html'],['法テラス岩手','https://www.houterasu.or.jp/site/chihoujimusho-iwate/'],['岩手県：相談窓口一覧','https://www.pref.iwate.jp/soudan/1002076.html']],items:[['危険を感じるときは安全を優先','暴力や脅しなどで今すぐ危険があるときは110番・119番を優先します。安全な場所を確保してから相談先につながります。','緊急時'],['状況と希望を短く整理','離婚届、子どものこと、住まい、お金など、今困っていること・急ぐことをメモに整理します。','まず確認'],['市町村の戸籍窓口を確認','離婚届の提出先・受付時間・本人確認などは、選んだ市町村の公式案内で確認します。','届出前'],['法律相談の案内を確認','親権、養育費、財産、調停など判断に迷うことは、法テラス岩手などの公式相談先を確認します。','早めに'],['子どもの生活に関わる手続きを確認','子どもがいる場合は、住所・学校・手当など、必要な手続きを市町村の案内で確認します。','状況に応じて']]},
  foreign:{icon:'多',title:'在留・外国語での相談をしたい',summary:'在留カード、生活手続き、多言語の相談先',time:'目安 2分',keywords:['在留','在留カード','在留カードを更新したい','在留資格','ビザ','visa','residence card','外国人','外国語','多言語','通訳','日本語','入管','出入国在留管理庁','immigration'],lead:'在留手続きや日本での生活に不安があるときは、必要な言語で相談できる窓口につながりましょう。在留カード・在留資格の手続きは出入国在留管理庁の公式案内で確認します。',links:[['岩手県：いわて外国人県民相談・支援センター','https://www.pref.iwate.jp/kyouikubunka/kokusai/tabunka/1023802.html'],['出入国在留管理庁：手続の種類から探す','https://www.moj.go.jp/isa/applications/procedures/index.html'],['出入国在留管理庁：在留カード有効期間の更新','https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00011.html'],['岩手県国際交流協会：生活情報','https://iwate-ia.or.jp/?l=jp&p=3-2-living']],items:[['困っていることと言語を整理','在留カード、仕事、医療、住まい、子どもなど、相談したいことと、使いたい言語を短く整理します。','まず確認'],['岩手県の多言語相談を確認','いわて外国人県民相談・支援センターの公式案内で、相談できる内容・言語・利用方法を確認します。','早めに'],['在留カード・在留資格は公式案内を確認','更新・変更などの手続きは、出入国在留管理庁の公式案内で必要な手続きと持ちものを確認します。','手続き前'],['市町村の生活手続きを確認','住民登録、保険、ごみ、水道、子どものことなどは、選んだ市町村の公式サイトで確認します。','必要に応じて'],['分からない書類は相談先へ確認','書類の意味や準備に迷うときは、自己判断せず、公式の相談窓口に確認します。','出かける前']]},
  school:{icon:'学',title:'いじめ・学校の困りごとを相談したい',summary:'いじめ、不登校、学校生活の相談先',time:'目安 1分',keywords:['いじめ','いじめられている','いじめられた','不登校','学校','登校','学校に行けない','友達','先生','進路','ネットいじめ','SNSいじめ','子どもSOS'],lead:'一人で抱えず、信頼できる大人や相談先につながりましょう。身の危険があるときは110番・119番を優先してください。学校に行くことを無理に急がず、状況に合った相談先を確認します。',links:[['文部科学省：24時間子供SOSダイヤル','https://www.mext.go.jp/a_menu/shotou/seitoshidou/1306988.htm?iref=pc_rellink_02'],['岩手県：子ども・若者向け相談窓口','https://www.pref.iwate.jp/kurashikankyou/fukushi/ryouiku/1004168.html'],['岩手県：不登校支援ポータルサイト','https://www.pref.iwate.jp/kyouikubunka/kyouiku/gakkou/seitoshidou/1090334/index.html']],items:[['今すぐ危険なら110番・119番','暴力、脅し、自分や他者を傷つけるおそれなど、今すぐ危険があるときは110番・119番を優先します。','緊急時'],['話せる大人・相談先を一つ選ぶ','家族、先生、養護教諭、スクールカウンセラーなど、話せる相手を一人選んで状況を伝えます。','まず確認'],['起きたことを短く残す','いつ・どこで・何があったか、メッセージや画面などを無理のない範囲で残すと相談時に伝えやすくなります。','相談前'],['24時間の相談先を確認','夜間や休日を含め、すぐに話したいときは文部科学省の24時間子供SOSダイヤルの公式案内を確認します。','必要なとき'],['学校・教育委員会と支援を相談','いじめ、不登校、登校方法などは、学校や教育委員会、岩手県の不登校支援ポータルで相談先を確認します。','早めに']]},
  housing:{icon:'住',title:'住まい・家賃に困っている',summary:'家賃、住居確保、住まい探しの相談先',time:'目安 2分',keywords:['家賃','家賃が払えない','住まい','住居','家がない','住む場所','退去','立ち退き','住居確保給付金','住宅','ホームレス','住居支援','引越し費用'],lead:'家賃や住まいに不安があるときは、住居を失う前に早めに相談しましょう。利用できる支援や条件は状況で異なるため、市町村・自立相談支援機関の公式案内で確認します。',links:[['岩手県：生活困窮者自立支援制度','https://www.pref.iwate.jp/kurashikankyou/fukushi/seikatujiritsusien/1003572.html'],['厚生労働省：住居確保給付金の制度概要','https://corona-support.mhlw.go.jp/jukyokakuhokyufukin/index.html?scid=wi_mny_tax_deductible_article_2106_00005_39778_01'],['岩手県：住宅確保要配慮者居住支援法人','https://www.pref.iwate.jp/kurashikankyou/kenchiku/sumai/1010358/1025083.html']],items:[['今の住まいと期限を確認','家賃の支払日、契約、退去に関する連絡など、いつまでに何が必要かを確認します。','まず確認'],['市町村・自立相談支援機関へ早めに相談','生活困窮者自立支援制度の窓口で、住まい・家計・仕事をまとめて相談できる場合があります。','早めに'],['住居確保給付金の公式案内を確認','家賃や転居費用に関する支援は、収入・資産などの条件があります。対象かどうかは公式案内と窓口で確認します。','相談前'],['貸主・管理会社への連絡を急がず整理','支払いに関する連絡がある場合は、内容を記録し、相談窓口で対応を確認してから進めます。','必要に応じて'],['住まい探しの支援を確認','高齢、障がい、子育て、収入などで住まい探しに困るときは、岩手県の居住支援法人の案内を確認します。','状況に応じて']]},
  welfare:{icon:'福',title:'生活保護について相談したい',summary:'福祉事務所、生活の相談、申請の確認',time:'目安 2分',keywords:['生活保護','生活保護を受けたい','生活保護を申請したい','福祉事務所','生活ができない','お金がない','食べるものがない','困窮','保護申請','生活費がない'],lead:'生活費、住まい、医療などに困っているときは、一人で抱えず福祉事務所へ相談しましょう。利用できる制度や必要な手続きは状況で異なるため、受給できるかどうかを含めて公式窓口で確認します。',links:[['岩手県：生活保護について','https://www.pref.iwate.jp/kurashikankyou/fukushi/seikatsuhogo/1003567.html'],['厚生労働省：生活保護を申請したい方へ','https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/seikatsuhogo/seikatsuhogopage.html'],['岩手県：生活困窮者自立支援制度','https://www.pref.iwate.jp/kurashikankyou/fukushi/seikatujiritsusien/1003572.html']],items:[['今日・今週の生活で困ることを整理','食べ物、住まい、医療、支払いなど、今すぐ困っていることと期限を短く整理します。','まず確認'],['福祉事務所へ相談','生活保護の相談・申請については、お住まいの地域を担当する福祉事務所の公式案内を確認します。','早めに'],['手元にある書類をまとめる','収入、住まい、通帳、連絡書類など、手元にあるものを相談時に持参できるよう整理します。足りないものは窓口で確認します。','相談前'],['生活困窮の相談先も確認','生活保護以外も含めて生活・家計・仕事を相談したいときは、岩手県の自立相談支援制度の窓口を確認します。','必要に応じて'],['決定前に一人で抱え込まない','制度の利用可否や必要な手続きは個別の状況で決まります。疑問は公式の相談窓口で確認します。','継続して']]},
  cardloss:{icon:'停',title:'マイナンバーカードをなくした',summary:'一時停止、遺失・盗難届、再交付の確認',time:'目安 1分',keywords:['マイナンバーカード','マイナンバーカードをなくした','マイナンバーカード紛失','マイナンバーをなくした','カードを盗まれた','カード紛失','個人番号カード','一時停止','再交付','遺失届','盗難届'],lead:'マイナンバーカードをなくしたり盗まれたりしたときは、悪用を防ぐため、まずカード機能の一時停止を確認しましょう。その後、必要に応じて警察への届出と市町村での再交付手続きを進めます。',links:[['マイナンバーカード総合サイト：紛失・盗難時の手続き','https://www.kojinbango-card.go.jp/faq_lost_found1/'],['デジタル庁：マイナンバー総合フリーダイヤル','https://www.digital.go.jp/policies/posts/mynumber_contact'],['マイナポータル：紛失時のよくある質問','https://faq.myna.go.jp/faq/show/10184?category_id=312&site_domain=default']],items:[['カード機能の一時停止を確認','マイナンバーカード総合フリーダイヤル（0120-95-0178、音声案内2番）の公式案内で、一時停止の手続きを確認します。','すぐに'],['遺失・盗難届の受理番号を控える','紛失・盗難の場合は警察へ届出を行い、受理番号を控えます。必要な対応は公式案内で確認します。','早めに'],['市町村で再交付を確認','再交付を希望する場合は、住民登録のある市町村の公式案内で窓口・必要なものを確認します。','手続き前'],['見つかったときの手続きを確認','一時停止後にカードが見つかった場合の利用再開・解除手続きも、公式案内で確認します。','見つかったとき'],['受診が必要なら保険の案内を確認','カードがなくても受診が必要な場合は、加入している保険者の案内を確認します。','必要なとき']]},
  dv:{icon:'安',title:'DV・暴力の相談をしたい',summary:'安全確保、DV相談、岩手県の相談先',time:'目安 1分',keywords:['DV','DVを受けている','暴力','暴力を受けた','彼氏に暴力','夫に暴力','パートナー','配偶者暴力','ストーカー','脅し','逃げたい','身の危険'],lead:'今すぐ危険があるときは110番を優先してください。安全な場所・安全に使える端末を確保してから、DV相談ナビや岩手県の相談先につながりましょう。相談先では状況に応じた支援を確認できます。',links:[['内閣府：DV相談ナビ（#8008）','https://www.gender.go.jp/policy/no_violence/dv_navi/index.html'],['岩手県：女性相談の案内','https://www.pref.iwate.jp/fukushisoudan/josei/1015938.html'],['岩手県警察：ストーカー・配偶者からの暴力（DV）','https://www.pref.iwate.jp/kenkei/anzen/stoker/index.html']],items:[['今すぐ危険なら110番','暴力・脅しなどで今すぐ危険があるときは110番を優先します。けがや救急が必要なときは119番を優先します。','緊急時'],['安全な場所と連絡方法を優先','相手に見られるおそれがある場合は、無理に操作を続けず、安全な場所・安全に使える端末から相談先へ連絡します。','まず確認'],['DV相談ナビ（#8008）を確認','どこに相談すればよいか分からないときは、内閣府のDV相談ナビ（#8008）の公式案内を確認します。','早めに'],['岩手県の女性相談へ相談','岩手県の女性相談では、配偶者や恋人などからの暴力、結婚・離婚・人間関係などの相談先を公式案内で確認できます。','相談前'],['記録は安全な範囲で残す','けが、メッセージ、日時などは、安全を損なわない範囲で記録すると相談時に役立つ場合があります。','安全を優先']]}
};

const guideFilters = Object.freeze([
  ['all','すべて'],['procedure','暮らし・手続き'],['money','お金・仕事'],['health','健康・福祉'],['safety','安全・トラブル']
]);
const guideCategoryByKey = Object.freeze({
  moving:'procedure',certificate:'procedure',waste:'procedure',pet:'procedure',water:'procedure',death:'procedure',child:'procedure',car:'procedure',insurance:'procedure',family:'procedure',foreign:'procedure',cardloss:'procedure',
  income:'money',tax:'money',housing:'money',welfare:'money',medical:'health',pregnancy:'health',care:'health',disability:'health',mental:'health',snow:'safety',disaster:'safety',fraud:'safety',school:'safety',dv:'safety'
});

const topics = [
  ['health','病気・けが・医療の相談','病院、救急、薬、健康診断、体調不良','緊急で命の危険があると感じるときは119番へ。急がない相談は、お住まいの地域の医療機関や岩手県の公式案内を確認してください。',['病院','医療','病気','けが','救急','薬','健康','健診','体調','発熱']],
  ['disability','障がいに関する相談','障害、手帳、福祉サービス、発達','市町村の障がい福祉窓口に、今困っていることと必要な支援を相談してください。',['障害','障がい','手帳','発達','療育','車椅子','福祉サービス','難病']],
  ['mental','こころ・メンタルの相談','眠れない、不安、孤立、こころの不調','つらさが続くときは一人で抱え込まず、医療機関や公的な相談窓口につながってください。',['うつ','不安','眠れない','メンタル','こころ','自殺','孤独','ひきこもり']],
  ['safety','DV・虐待・暴力の相談','DV、虐待、暴力、危険を感じる','今すぐ危険なら110番へ。安全な場所を確保してから、相談先に連絡してください。',['DV','暴力','虐待','暴言','ストーカー','危険','子ども虐待']],
  ['work','働き方・労働の相談','残業、解雇、休職、職場の困りごと','雇用条件や記録を手元に置き、労働に関する相談窓口へ確認してください。',['残業','解雇','退職','休職','パワハラ','セクハラ','労働','給料','賃金']],
  ['housing','住まい・家賃・空き家の相談','家賃、住居、空き家、住む場所','住む場所が不安定なときは、早めに市町村または生活相談窓口へ相談してください。',['住まい','住宅','家賃','空き家','立ち退き','ホームレス','引越し']],
  ['tax','税金・保険料・年金の相談','税、保険料、年金、納付、滞納','納付が難しいときも、放置せず担当窓口に早めに相談してください。',['税金','市民税','国保','保険料','年金','滞納','納付','差し押さえ']],
  ['consumer','詐欺・契約・消費生活の相談','詐欺、契約、返品、ネット通販、悪徳商法','お金を払う前に、契約内容や相手の連絡先を保存して相談してください。',['詐欺','契約','返品','解約','ネット通販','悪徳商法','訪問販売','消費者']],
  ['legal','法律・相続・離婚の相談','法律、相続、離婚、親権、調停','期限がある場合があります。経緯や書類を整理して公的・専門の相談先へ確認してください。',['法律','相続','離婚','親権','慰謝料','裁判','調停','弁護士']],
  ['school','学校・教育の相談','学校、いじめ、不登校、転校、奨学金','本人の安全を優先し、学校や教育相談窓口へ早めに共有してください。',['学校','いじめ','不登校','転校','奨学金','教育','部活','先生']],
  ['waste','ごみ・リサイクルの相談','ごみ、分別、粗大ごみ、収集日','分別方法や収集日は市町村ごとに異なります。選んだ市町村の公式情報で確認してください。',['ごみ','ゴミ','分別','粗大ごみ','収集日','リサイクル','資源ごみ']],
  ['pet','犬・猫などペットの相談','犬、猫、迷子、保護、動物','迷子や保護、飼育の困りごとは市町村・保健所の案内を確認してください。',['犬','猫','ペット','動物','迷子','保護','野良猫']],
  ['transport','交通・免許・事故の相談','運転、免許、交通事故、公共交通','交通事故など緊急のときは110番・119番を優先してください。',['運転','免許','交通事故','バス','電車','タクシー','道路']],
  ['cards','身分証・マイナンバーの相談','マイナンバー、保険証、紛失、証明書','紛失や盗難なら、悪用を防ぐために早めに関係機関へ連絡してください。',['マイナンバー','保険証','免許証','紛失','盗難','住民票','証明書']],
  ['business','事業・農業・商売の相談','起業、農業、経営、補助金、商店','事業の状況に応じて、岩手県や市町村の担当窓口・支援制度を確認してください。',['起業','農業','経営','事業','補助金','商店','会社','創業']],
  ['foreign','外国語・在留の相談','外国人、在留、通訳、日本語','言葉の支援が必要なときは、自治体の国際交流・相談窓口を確認してください。',['外国人','在留','ビザ','日本語','通訳','多言語']],
  ['weather','雪・寒さ・道路の相談','雪、除雪、凍結、寒さ、停電','天候が危険なときは不要不急の移動を避け、岩手県・気象庁の公式情報を確認してください。',['雪','除雪','凍結','寒い','停電','冬','道路','大雪']],
  ['water','水道・下水道・断水の相談','水道料金、水漏れ、断水、下水道、トイレの詰まり','水漏れや断水、下水道の相談先は市町村ごとに異なります。市町村を選び、公式サイトの水道・下水道の案内を確認してください。',['水道','下水道','断水','水漏れ','水道料金','排水','トイレ','浄化槽']],
  ['family','結婚・妊娠・家族の相談','結婚、妊娠、家庭、ひとり親','必要な支援は状況によって変わります。市町村の窓口で早めに確認してください。',['結婚','妊娠','ひとり親','家庭','育児','妊婦']],
  ['community','地域活動・施設の相談','公民館、自治会、イベント、ボランティア','地域の施設や活動は市町村ごとの案内を確認してください。',['公民館','自治会','イベント','ボランティア','地域','施設']]
];

const aliases = {お金:['生活費','収入','家賃','給付金'],おかね:['生活費','収入','家賃'],仕事:['失業','労働','給料'],こころ:['メンタル','不安','眠れない'],子供:['子ども','子育て'],こども:['子ども','子育て'],雪道:['雪','凍結','道路'],ゴミ:['ごみ','分別'],病院:['医療','救急'],親:['介護','高齢者']};
Object.assign(aliases,{
  '\u304a\u91d1\u304c\u306a\u3044':['\u751f\u6d3b\u8cbb','\u53ce\u5165','\u5bb6\u8cc3','\u7d66\u4ed8\u91d1'],
  '\u751f\u6d3b\u304c\u82e6\u3057\u3044':['\u751f\u6d3b\u8cbb','\u53ce\u5165','\u5bb6\u8cc3','\u7d66\u4ed8\u91d1'],
  '\u5bb6\u8cc3\u6255\u3048\u306a\u3044':['\u4f4f\u307e\u3044','\u5bb6\u8cc3','\u751f\u6d3b\u8cbb'],
  '\u501f\u91d1':['\u6d88\u8cbb\u751f\u6d3b','\u6cd5\u5f8b','\u751f\u6d3b\u8cbb'],
  '\u4ed5\u4e8b\u8f9e\u3081\u305f':['\u5931\u696d','\u52b4\u50cd','\u751f\u6d3b\u8cbb'],
  '\u5931\u696d':['\u4ed5\u4e8b','\u52b4\u50cd','\u751f\u6d3b\u8cbb'],
  '\u96e2\u5a5a':['\u6cd5\u5f8b','\u5bb6\u65cf','\u4f4f\u307e\u3044'],
  '\u8a8d\u77e5\u75c7':['\u4ecb\u8b77','\u9ad8\u9f62\u8005','\u5730\u57df\u5305\u62ec\u652f\u63f4\u30bb\u30f3\u30bf\u30fc'],
  '\u9ad8\u9f62\u8005':['\u4ecb\u8b77','\u9ad8\u9f62\u8005','\u5065\u5eb7'],
  '\u6551\u6025':['\u533b\u7642','\u3051\u304c','\u75c5\u9662'],
  '\u5730\u9707':['\u707d\u5bb3','\u907f\u96e3','\u9632\u707d'],
  '\u5927\u96e8':['\u707d\u5bb3','\u907f\u96e3','\u571f\u7802'],
  '\u96ea\u304b\u304d':['\u96ea','\u9053\u8def','\u51cd\u7d50'],
  '\u3054\u307f\u306e\u65e5':['\u3054\u307f','\u5206\u5225','\u81ea\u6cbb\u4f53'],
  '\u30de\u30a4\u30ca\u30f3\u30d0\u30fc':['\u8eab\u5206\u8a3c','\u624b\u7d9a\u304d','\u5e02\u753a\u6751'],
  '\u5f15\u8d8a\u3057':['\u8ee2\u5165','\u8ee2\u51fa','\u4f4f\u6240\u5909\u66f4'],
  '\u3044\u3058\u3081':['\u5b66\u6821','\u6559\u80b2','\u3053\u3053\u308d'],
  'DV':['DV','\u5b89\u5168','\u76f8\u8ac7'],
  '\u8a50\u6b3a':['\u6d88\u8cbb\u751f\u6d3b','\u5951\u7d04','\u76f8\u8ac7'],
  '\u56fd\u6c11\u5065\u5eb7\u4fdd\u967a':['\u5065\u5eb7\u4fdd\u967a','\u56fd\u4fdd','\u4fdd\u967a\u6599'],
  '\u56fd\u4fdd':['\u56fd\u6c11\u5065\u5eb7\u4fdd\u967a','\u5065\u5eb7\u4fdd\u967a','\u4fdd\u967a\u6599'],
  '\u56fd\u6c11\u5e74\u91d1':['\u5e74\u91d1','\u4fdd\u967a\u6599','\u52a0\u5165'],
  '\u4fdd\u967a\u8a3c':['\u5065\u5eb7\u4fdd\u967a','\u56fd\u6c11\u5065\u5eb7\u4fdd\u967a'],
  '\u9000\u8077\u5f8c\u306e\u4fdd\u967a':['\u5065\u5eb7\u4fdd\u967a','\u56fd\u6c11\u5e74\u91d1','\u52a0\u5165'],
  '\u96e2\u5a5a\u3057\u305f\u3044':['\u96e2\u5a5a','\u5bb6\u65cf','\u6cd5\u5f8b\u76f8\u8ac7'],
  '\u5225\u5c45\u3057\u305f\u3044':['\u5225\u5c45','\u96e2\u5a5a','\u5bb6\u65cf'],
  '\u990a\u80b2\u8cbb':['\u96e2\u5a5a','\u5b50\u3069\u3082','\u6cd5\u5f8b\u76f8\u8ac7'],
  '\u5728\u7559\u30ab\u30fc\u30c9\u3092\u66f4\u65b0\u3057\u305f\u3044':['\u5728\u7559\u30ab\u30fc\u30c9','\u5728\u7559','\u66f4\u65b0'],
  '\u30d3\u30b6':['\u5728\u7559\u8cc7\u683c','\u5728\u7559\u30ab\u30fc\u30c9','\u51fa\u5165\u56fd\u5728\u7559\u7ba1\u7406\u5e81'],
  'visa':['\u5728\u7559\u8cc7\u683c','\u5728\u7559\u30ab\u30fc\u30c9'],
  'residence card':['\u5728\u7559\u30ab\u30fc\u30c9','\u5728\u7559\u8cc7\u683c'],
  '\u3044\u3058\u3081\u3089\u308c\u3066\u3044\u308b':['\u3044\u3058\u3081','\u5b66\u6821','\u5b50\u3069\u3082SOS'],
  '\u5b66\u6821\u306b\u884c\u3051\u306a\u3044':['\u4e0d\u767b\u6821','\u5b66\u6821','\u76f8\u8ac7'],
  '\u30cd\u30c3\u30c8\u3044\u3058\u3081':['\u3044\u3058\u3081','SNS','\u5b66\u6821'],
  '\u5bb6\u8cc3\u304c\u6255\u3048\u306a\u3044':['\u5bb6\u8cc3','\u4f4f\u5c45\u78ba\u4fdd\u7d66\u4ed8\u91d1','\u4f4f\u307e\u3044'],
  '\u5bb6\u304c\u306a\u3044':['\u4f4f\u307e\u3044','\u4f4f\u5c45\u78ba\u4fdd\u7d66\u4ed8\u91d1','\u751f\u6d3b\u56f0\u7a76'],
  '\u7acb\u3061\u9000\u304d':['\u4f4f\u307e\u3044','\u5bb6\u8cc3','\u6cd5\u5f8b\u76f8\u8ac7'],
  '\u751f\u6d3b\u4fdd\u8b77\u3092\u53d7\u3051\u305f\u3044':['\u751f\u6d3b\u4fdd\u8b77','\u798f\u7949\u4e8b\u52d9\u6240','\u751f\u6d3b\u56f0\u7a76'],
  '\u751f\u6d3b\u4fdd\u8b77\u3092\u7533\u8acb\u3057\u305f\u3044':['\u751f\u6d3b\u4fdd\u8b77','\u7533\u8acb','\u798f\u7949\u4e8b\u52d9\u6240'],
  '\u751f\u6d3b\u8cbb\u304c\u306a\u3044':['\u751f\u6d3b\u4fdd\u8b77','\u751f\u6d3b\u56f0\u7a76','\u751f\u6d3b\u8cbb'],
  '\u30de\u30a4\u30ca\u30f3\u30d0\u30fc\u30ab\u30fc\u30c9\u3092\u306a\u304f\u3057\u305f':['\u30de\u30a4\u30ca\u30f3\u30d0\u30fc\u30ab\u30fc\u30c9','\u7d1b\u5931','\u4e00\u6642\u505c\u6b62'],
  '\u30de\u30a4\u30ca\u30f3\u30d0\u30fc\u30ab\u30fc\u30c9\u7d1b\u5931':['\u30de\u30a4\u30ca\u30f3\u30d0\u30fc\u30ab\u30fc\u30c9','\u7d1b\u5931','\u4e00\u6642\u505c\u6b62'],
  '\u30ab\u30fc\u30c9\u3092\u76d7\u307e\u308c\u305f':['\u30de\u30a4\u30ca\u30f3\u30d0\u30fc\u30ab\u30fc\u30c9','\u76d7\u96e3','\u4e00\u6642\u505c\u6b62'],
  'DV\u3092\u53d7\u3051\u3066\u3044\u308b':['DV','\u66b4\u529b','\u5b89\u5168'],
  '\u5f7c\u6c0f\u306b\u66b4\u529b':['DV','\u66b4\u529b','\u5973\u6027\u76f8\u8ac7'],
  '\u592b\u306b\u66b4\u529b':['DV','\u66b4\u529b','\u5973\u6027\u76f8\u8ac7'],
  '\u9003\u3052\u305f\u3044':['DV','\u5b89\u5168','\u5973\u6027\u76f8\u8ac7']
});
Object.assign(aliases,{
  '水道':['水道','下水道','断水','水漏れ'],
  '水漏れ':['水道','下水道','断水'],
  '水が出ない':['水道','断水','市町村'],
  '水道が止まった':['水道','断水','市町村'],
  'トイレ':['下水道','水道','排水'],
  'トイレ詰まり':['下水道','水道','排水'],
  'トイレつまり':['下水道','水道','排水'],
  '断水':['水道','市町村','防災'],
  '水道料金':['水道','料金'],
  '水道代':['水道料金','水道','市町村'],
  '車検':['車検','車','自動車','運転免許'],
  '運転免許':['運転免許','免許更新','車','自動車'],
  '免許更新':['運転免許','免許証','車'],
  '車の住所変更':['車','住所変更','車検証'],
  '車検証':['車検','車','自動車'],
  '住民税':['住民税','市民税','県民税','税金'],
  '税金':['税金','住民税','納付','確定申告'],
  '納税':['税金','納付','住民税'],
  '確定申告':['確定申告','所得税','税金'],
  '税金払えない':['税金','納付','県税','市町村'],
  '詐欺':['詐欺','特殊詐欺','消費者','契約'],
  '詐欺メール':['詐欺','特殊詐欺','消費者'],
  '詐欺電話':['詐欺','特殊詐欺','警察'],
  'だまされた':['詐欺','特殊詐欺','消費者','警察'],
  '怪しい電話':['詐欺','特殊詐欺','警察'],
  '契約解除':['契約','解約','消費者'],
  '障害者手帳':['障害者手帳','障害','障がい','手帳','福祉'],
  '障がい者手帳':['障害者手帳','障害','障がい','手帳','福祉'],
  '療育手帳':['療育手帳','障害','障がい','手帳','福祉'],
  '福祉サービス':['障害','障がい','福祉','市町村'],
  '補装具':['障害','障がい','補装具','福祉'],
  '眠れない':['眠れない','不眠','こころ','メンタル'],
  'つらい':['つらい','こころ','メンタル','相談'],
  'ひきこもり':['ひきこもり','こころ','メンタル','相談'],
  'ギャンブルやめられない':['依存','ギャンブル','こころ','相談'],
  '消えたい':['つらい','こころ','相談'],
  '引っ越した':['転入','住所変更','市町村'],
  '引越してきた':['転入','住所変更','市町村'],
  '住民票':['住民票','証明書','市町村'],
  '戸籍':['戸籍','証明書','市町村'],
  '印鑑証明':['印鑑証明','印鑑登録','市町村'],
  '印鑑登録':['印鑑証明','印鑑登録','市町村'],
  '課税証明':['課税証明','証明書','市町村'],
  'コンビニ交付':['住民票','証明書','マイナンバー'],
  '夜に病院':['病院','夜間','救急'],
  '今やってる病院':['病院','診療中','救急'],
  '休日診療':['病院','休日診療','救急'],
  '発熱した':['病院','医療','発熱'],
  '薬局':['薬局','医療','薬'],
  'ごみを捨てたい':['ごみ','分別','収集日'],
  '粗大ごみ':['粗大ごみ','ごみ','市町村'],
  '不用品':['粗大ごみ','ごみ','市町村'],
  '雪道を通れる':['雪道','通行止め','道路'],
  '道路が通れる':['道路','通行止め','雪道'],
  '除雪してほしい':['除雪','道路','市町村'],
  '亡くなった':['死亡届','相続','市町村'],
  '家族が亡くなった':['死亡届','相続','市町村'],
  '葬儀':['死亡届','相続','遺族'],
  '葬式':['死亡届','相続','遺族'],
  '相続':['死亡届','遺族','手続き'],
  'おくやみ':['死亡届','遺族','相続'],
  '子どもが生まれた':['出生届','子育て','市町村'],
  '妊娠した':['妊娠','母子手帳','市町村'],
  '妊娠':['妊娠','母子健康手帳','妊婦健診'],
  '妊婦':['妊娠','母子健康手帳','妊婦健診'],
  '出産予定':['妊娠','出産準備','母子健康手帳'],
  '母子手帳':['母子健康手帳','妊娠','市町村'],
  '母子健康手帳':['母子健康手帳','妊娠','市町村'],
  '妊婦健診':['妊婦健診','妊娠','市町村'],
  '妊娠届':['妊娠','母子健康手帳','市町村'],
  '里帰り出産':['妊娠','出産予定','母子健康手帳'],
  '犬':['犬','迷子','保護動物'],
  '猫':['猫','迷子','保護動物'],
  'ペット':['犬','猫','保護動物'],
  '犬がいない':['犬','迷子','保護動物'],
  '猫がいない':['猫','迷子','保護動物'],
  '犬を保護した':['犬','保護動物','動物愛護'],
  '猫を保護した':['猫','保護動物','動物愛護'],
  '保護犬':['犬','保護動物','譲渡'],
  '保護猫':['猫','保護動物','譲渡'],
  '失業保険':['失業','仕事','労働'],
  '仕事がない':['失業','労働','生活費'],
  'ゴミ捨て':['ごみ','分別','収集日'],
  '粗大ゴミ':['粗大ごみ','ごみ','市町村'],
  '雪かき大変':['雪','除雪','道路']
});
const select=document.querySelector('#municipality');
const grid=document.querySelector('#scenarioGrid');
const guideDialog=document.querySelector('#guideDialog');
const savedDialog=document.querySelector('#savedDialog');
const noteDialog=document.querySelector('#noteDialog');
const themeButton=document.querySelector('#toggleTheme');
const themeLabel=document.querySelector('#themeLabel');
const textSizeButton=document.querySelector('#toggleTextSize');
const textSizeLabel=document.querySelector('#textSizeLabel');
const mobileTextSize=document.querySelector('#mobileTextSize');
const mapCanvas=document.querySelector('#mapCanvas');
const mapPaths=document.querySelector('#municipalityPaths');
const mapLabels=document.querySelector('#municipalityLabels');
const mapTooltip=document.querySelector('#mapTooltip');
let active=null;
let activeGuideFilter='all';
let saved=JSON.parse(localStorage.getItem('iwate-navi-saved')||'[]');
let recent=JSON.parse(localStorage.getItem('iwate-navi-recent')||'[]');
let mapZoomLevel=1;
select.insertAdjacentHTML('beforeend',municipalityNames.map(name=>`<option value="${name}">${name}</option>`).join(''));
select.value=localStorage.getItem('iwate-navi-area')||'';
grid.innerHTML=Object.entries(guides).map(([key,guide])=>`<button class="scenario" type="button" data-guide="${key}" data-guide-category="${guideCategoryByKey[key]||'procedure'}"><div class="scenario-top"><span class="scenario-icon">${guide.icon}</span><span class="scenario-time">${guide.time}</span></div><strong>${guide.title}</strong><small>${guide.summary}</small></button>`).join('');
document.querySelector('#guideFilters').innerHTML=guideFilters.map(([key,label])=>`<button type="button" data-guide-filter="${key}" aria-pressed="${key==='all'}">${label}</button>`).join('');
document.querySelector('#topicGrid').innerHTML=topics.map(([key,title,summary])=>`<button class="topic-card" type="button" data-topic="${key}" aria-label="${title}について探す"><strong>${title}</strong><span aria-hidden="true">→</span></button>`).join('');


function updateTimeGreeting(){
  const hour=new Date().getHours();
  const greeting=hour<5?'こんばんは':hour<11?'おはようございます':hour<17?'こんにちは':'こんばんは';
  const message=hour<10?'朝の確認を、必要なものだけ。':hour<17?'今日の手続きと相談先を案内します。':'明日の準備や夜間の相談先も確認できます。';
  const greetingNode=document.querySelector('#timeGreeting');const messageNode=document.querySelector('#timeMessage');
  if(greetingNode)greetingNode.textContent=greeting;if(messageNode)messageNode.textContent=message;
}
function updateMunicipalitySheet(name){
  const sheet=document.querySelector('#municipalitySheet');const quick=document.querySelector('#municipalityQuick');
  if(!sheet)return;
  if(!name){sheet.hidden=true;if(quick)quick.hidden=true;return}
  document.querySelector('#municipalitySheetTitle').textContent=name;
  document.querySelector('#municipalitySheetLead').textContent=`${name}の公式情報、困りごと検索、相談前メモへすぐ進めます。`;
  const official=document.querySelector('#municipalitySheetOfficial');official.href=municipalityUrls[name]||'https://www.pref.iwate.jp/';
  if(quick){document.querySelector('#municipalityQuickTitle').textContent=`${name}ですぐ探す`;document.querySelector('#municipalityQuickStatus').textContent=`${name}を優先`;quick.hidden=false}
  sheet.hidden=false;
}
function setMapZoom(next){
  mapZoomLevel=Math.min(1.55,Math.max(.85,next));
  const map=document.querySelector('#municipalityMap');if(map)map.style.transform=`scale(${mapZoomLevel})`;
  mapCanvas.dataset.zoom=String(mapZoomLevel);
}

function message(text){const el=document.querySelector('#toast');el.textContent=text;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600)}
function filterGuides(category){activeGuideFilter=category;let count=0;document.querySelectorAll('#scenarioGrid [data-guide]').forEach(card=>{const visible=category==='all'||card.dataset.guideCategory===category;card.hidden=!visible;if(visible)count+=1});document.querySelectorAll('[data-guide-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.guideFilter===category)));const label=guideFilters.find(([key])=>key===category)?.[1]||'すべて';document.querySelector('#guideFilterCount').textContent=`${label}：${count}件の案内`}
function setTheme(theme){const dark=theme==='dark';document.documentElement.dataset.theme=dark?'dark':'light';themeButton.setAttribute('aria-pressed',String(dark));themeButton.setAttribute('aria-label',dark?'ライトモードに切り替える':'ダークモードに切り替える');themeButton.title=dark?'ライトモードに切り替える':'ダークモードに切り替える';themeLabel.textContent=dark?'昼':'夜';localStorage.setItem('iwate-navi-theme',dark?'dark':'light')}
function updateNetworkStatus(){const panel=document.querySelector('#networkStatus');if(navigator.onLine){panel.hidden=true;panel.textContent=''}else{panel.hidden=false;panel.textContent='オフラインです。保存済みの案内と地図は利用できますが、公式サイトは開けない場合があります。'}}
function rememberGuide(key){recent=[key,...recent.filter(item=>item!==key)].slice(0,4);localStorage.setItem('iwate-navi-recent',JSON.stringify(recent));renderRecent()}
function renderRecent(){const section=document.querySelector('#recentSection');const grid=document.querySelector('#recentGrid');const valid=recent.filter(key=>guides[key]);recent=valid;if(!valid.length){section.hidden=true;grid.innerHTML='';return}section.hidden=false;grid.innerHTML=valid.map(key=>{const guide=guides[key];return `<button class="recent-card" type="button" data-guide="${key}"><span class="recent-icon">${guide.icon}</span><span><strong>${guide.title}</strong><small>${guide.summary}</small></span><b aria-hidden="true">→</b></button>`}).join('')}
function setLargeText(enabled){const label=enabled?'文字を標準に戻す':'文字を大きく';document.documentElement.classList.toggle('large-text',enabled);textSizeButton.setAttribute('aria-pressed',String(enabled));textSizeButton.setAttribute('aria-label',label);textSizeButton.title=label;textSizeLabel.textContent=label;mobileTextSize.textContent=enabled?'A−':'A+';localStorage.setItem('iwate-navi-large-text',enabled?'yes':'no')}
function openNote(){document.querySelector('#noteMunicipality').textContent=select.value||'未選択';document.querySelector('#consultationNote').value=localStorage.getItem('iwate-navi-consultation-note')||'';noteDialog.showModal()}
function updateCount(){document.querySelector('#savedCount').textContent=saved.length}
function chooseMunicipality(name,announce=true){
  select.value=name||'';localStorage.setItem('iwate-navi-area',name||'');
  updateMunicipalitySheet(name);
  const hasSelection=Boolean(name);const clearButton=document.querySelector('#clearMunicipality');
  clearButton.disabled=!hasSelection;clearButton.setAttribute('aria-disabled',String(!hasSelection));
  document.querySelectorAll('[data-municipality]').forEach(item=>{const selected=item.dataset.municipality===name;item.classList.toggle('selected',selected);item.setAttribute('aria-pressed',String(selected))});
  const box=document.querySelector('#selectedPlace');
  const mapSelectionHint=document.querySelector('#mapSelectionHint');const mapSelectionBadge=document.querySelector('#mapSelectionBadge');
  if(name){const url=municipalityUrls[name];box.innerHTML=`<b>選択中：${name}</b><span>${name}の手続き・相談窓口を公式サイトで確認できます。</span>${url?`<a class="municipality-link" href="${url}" target="_blank" rel="noreferrer">${name} 公式サイト ↗</a>`:''}`;mapSelectionHint.innerHTML=`<strong>選択中：${name}</strong><span>地図の下で公式サイトを開けます。</span>${url?`<a class="map-selection-link" href="${url}" target="_blank" rel="noreferrer">公式サイト ↗</a>`:''}`;mapSelectionBadge.textContent=`選択中：${name}`;mapSelectionBadge.hidden=false;mapSelectionBadge.style.display='inline-flex';if(announce)message(`${name}を選びました。`)}
  else {box.innerHTML='<b>市町村を選ぶと、公式案内を探せます。</b><span>選んだ内容はこの端末にだけ保存されます。</span>';mapSelectionHint.textContent='市町村を選ぶと、選択中の地域名と次の操作がここに表示されます。';mapSelectionBadge.textContent='';mapSelectionBadge.hidden=true;mapSelectionBadge.style.display='none'}
}
function polygonsFor(geometry){return geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates}
function flattenCoordinates(geometry){return polygonsFor(geometry).flat(2)}
function geometryCentroid(geometry){
  const points=flattenCoordinates(geometry);if(!points.length)return [0,0];
  return points.reduce((sum,point)=>[sum[0]+point[0],sum[1]+point[1]],[0,0]).map(value=>value/points.length);
}
function shortMunicipalityName(name){return name.replace(/[市町村]$/,'')}
function renderMap(data){
  const points=data.features.map(feature=>flattenCoordinates(feature.geometry)).flat();
  const xs=points.map(point=>point[0]),ys=points.map(point=>point[1]);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  const width=420,height=610,padding=11,scale=Math.min((width-padding*2)/(maxX-minX),(height-padding*2)/(maxY-minY));
  const offsetX=(width-(maxX-minX)*scale)/2-minX*scale;const offsetY=(height-(maxY-minY)*scale)/2+maxY*scale;
  const project=point=>[point[0]*scale+offsetX,-point[1]*scale+offsetY];
  const ringPath=ring=>ring.map((point,index)=>`${index?'L':'M'}${project(point).map(value=>value.toFixed(1)).join(' ')}`).join(' ')+'Z';
  mapPaths.innerHTML=data.features.map((feature,index)=>{
    const name=feature.properties.name||feature.properties.N03_004;
    const d=polygonsFor(feature.geometry).map(polygon=>polygon.map(ring=>ringPath(ring)).join(' ')).join(' ');
    return `<path class="municipality-path" style="--map-index:${index}" data-municipality="${name}" data-name="${name}" tabindex="0" role="button" aria-label="${name}を選ぶ" aria-keyshortcuts="Enter Space" aria-pressed="false" d="${d}"><title>${name}</title></path>`;
  }).join('');
  mapLabels.innerHTML=data.features.map(feature=>{
    const name=feature.properties.name||feature.properties.N03_004;const [x,y]=project(geometryCentroid(feature.geometry));
    return `<text class="municipality-label" data-label-for="${name}" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${shortMunicipalityName(name)}</text>`;
  }).join('');
  document.querySelector('#mapFallback').hidden=true;
  mapCanvas.classList.remove('loading','map-error');mapCanvas.classList.add('map-ready');chooseMunicipality(select.value,false);
}
async function loadMap(){
  mapCanvas.classList.add('loading');
  try{const response=await fetch('./assets/iwate-municipalities.geojson');if(!response.ok)throw new Error('map unavailable');renderMap(await response.json())}
  catch(error){mapCanvas.classList.remove('loading');mapCanvas.classList.add('map-error')}
}
function setMapHover(name=''){mapCanvas.dataset.hovered=name;document.querySelectorAll('.municipality-label').forEach(label=>label.classList.toggle('active',label.dataset.labelFor===name))}
function showTooltip(event,name){const box=mapCanvas.getBoundingClientRect();mapTooltip.hidden=false;mapTooltip.innerHTML=`<strong>${name}</strong><span>クリックで生活案内を開く</span>`;mapTooltip.style.left=`${Math.min(event.clientX-box.left,box.width-105)}px`;mapTooltip.style.top=`${Math.min(event.clientY-box.top,box.height-55)}px`;setMapHover(name)}
function hideTooltip(){mapTooltip.hidden=true;setMapHover('')}
function openGuide(key){
  active=key;rememberGuide(key);const guide=guides[key];const checked=guide.items.filter((_,i)=>localStorage.getItem(`iwate-navi-${key}-${i}`)==='yes').length;
  const items=guide.items.map((item,i)=>`<li><input type="checkbox" data-item="${i}" id="item-${i}" ${localStorage.getItem(`iwate-navi-${key}-${i}`)==='yes'?'checked':''}><label for="item-${i}"><strong>${item[0]}</strong><p>${item[1]}</p></label><span class="badge">${item[2]}</span></li>`).join('');
  const links=guide.links.map(([label,url])=>`<a href="${url}" target="_blank" rel="noreferrer">${label} ↗</a>`).join('');const place=select.value?`${select.value} `:'';const query=encodeURIComponent(`岩手県 ${place}${guide.title} 公式 窓口`);const localLink=select.value&&municipalityUrls[select.value]?`<a class="municipality-guide-link" data-municipality-guide-link href="${municipalityUrls[select.value]}" target="_blank" rel="noreferrer">${select.value}の公式サイト（手続き・相談窓口） ↗</a>`:'';
  document.querySelector('#guideContent').innerHTML=`<div class="guide-content"><p class="dialog-eyebrow">手続きガイド</p><h2 id="guideTitle">${guide.title}</h2><p class="dialog-lead" id="guideLead">${guide.lead}</p><div class="first-action"><strong>まずやること</strong>${guide.items[0][0]}：${guide.items[0][1]}</div><div class="progress"><span>確認できた項目</span><span id="progressText">${checked} / ${guide.items.length}</span></div><div class="progress-bar"><span id="progressBar" style="width:${checked/guide.items.length*100}%"></span></div><div class="next-action" id="nextAction" role="status"></div><ul class="guide-list">${items}</ul><div class="guide-progress-actions"><button id="focusNextItem" type="button">次の未確認項目へ</button><button id="completeAllItems" type="button">すべて確認済みにする</button></div><div class="guide-actions"><a href="https://www.google.com/search?q=${query}" target="_blank" rel="noreferrer">選んだ地域の公式窓口を探す</a><button id="printGuide" type="button">印刷する</button><button class="save" id="saveGuide" type="button">この案内を保存</button></div><div class="official-links"><h3>公式情報</h3>${localLink}${links}</div></div>`;
  guideDialog.showModal();refreshProgress();guideDialog.querySelector('[data-close="guideDialog"]').focus();
}
function openTopic(key){
  const topic=topics.find(item=>item[0]===key);if(!topic)return;
  const [,,summary,action]=topic;const place=select.value?`${select.value} `:'';const query=encodeURIComponent(`site:pref.iwate.jp 岩手県 ${place}${topic[1]} 公式`);const localLink=select.value&&municipalityUrls[select.value]?`<a class="municipality-guide-link" data-municipality-guide-link href="${municipalityUrls[select.value]}" target="_blank" rel="noreferrer">${select.value}の公式サイト（手続き・相談窓口） ↗</a>`:'';
  document.querySelector('#guideContent').innerHTML=`<div class="guide-content"><p class="dialog-eyebrow">困りごと案内</p><h2 id="guideTitle">${topic[1]}</h2><p class="dialog-lead" id="guideLead">${summary}</p><div class="first-action"><strong>まずやること</strong>${action}</div><div class="guide-actions"><a href="https://www.google.com/search?q=${query}" target="_blank" rel="noreferrer">岩手県の公式情報を探す</a><button id="printGuide" type="button">印刷する</button></div><div class="official-links"><h3>関連する言葉</h3>${localLink}${topic[4].map(word=>`<span>${word}</span>`).join(' ・ ')}</div></div>`;
  guideDialog.showModal();guideDialog.querySelector('[data-close="guideDialog"]').focus();
}
function refreshProgress(){
  const boxes=[...document.querySelectorAll('[data-item]')];
  const count=boxes.filter(box=>box.checked).length;
  const progressText=document.querySelector('#progressText');const progressBar=document.querySelector('#progressBar');
  if(progressText)progressText.textContent=`${count} / ${boxes.length}`;
  if(progressBar)progressBar.style.width=`${boxes.length?count/boxes.length*100:0}%`;
  const next=document.querySelector('#nextAction');const nextBox=boxes.find(box=>!box.checked);
  if(next){
    if(nextBox){const label=document.querySelector(`label[for="${nextBox.id}"] strong`);next.className='next-action';next.innerHTML=`<small>次にやること</small><strong>${label?.textContent||'次の項目を確認'}</strong>`}
    else{next.className='next-action is-complete';next.innerHTML='<small>確認完了</small><strong>すべての項目を確認しました</strong>'}
  }
  document.querySelector('#focusNextItem')?.toggleAttribute('disabled',!nextBox);
  document.querySelector('#completeAllItems')?.toggleAttribute('disabled',boxes.length>0&&count===boxes.length);
}
function openSaved(){const target=document.querySelector('#savedContent');target.innerHTML=saved.length?saved.map(key=>`<div class="saved-entry"><div><strong>${guides[key].title}</strong><p>${guides[key].summary}</p></div><div><button data-open="${key}" type="button">開く</button><button data-remove="${key}" type="button">削除</button></div></div>`).join(''):'<p class="saved-empty">まだ保存した案内はありません。</p>';savedDialog.showModal()}
function normalizeText(value){return String(value).normalize('NFKC').toLowerCase().replace(/[\s　・、。ー－/]/g,'')}
function normalizedTerms(word){const clean=normalizeText(word);const genericRelatedTerms=new Set(['相談','市町村','手続き','公式','確認']);const related=Object.entries(aliases).filter(([phrase])=>clean.includes(normalizeText(phrase))).flatMap(([,terms])=>terms).map(normalizeText).filter(term=>term&&!genericRelatedTerms.has(term));return [...new Set([clean,...related])].filter(Boolean)}
function updateSearchSuggestions(word){
  const panel=document.querySelector('#searchSuggestions');const input=document.querySelector('#keyword');const terms=normalizedTerms(word);
  if(!terms.length){panel.hidden=true;panel.innerHTML='';input.setAttribute('aria-expanded','false');return}
  const candidates=[];
  Object.entries(guides).forEach(([key,guide])=>{const target=normalizeText([guide.title,guide.summary,guide.lead,...guide.keywords,...guide.items.flat()].join(' '));const score=terms.reduce((sum,term)=>sum+(target.includes(term)?1:0),0);if(score)candidates.push({key,title:guide.title,summary:guide.summary,score})});
  topics.forEach(([key,title,summary,,keywords])=>{const target=normalizeText([title,summary,...keywords].join(' '));const score=terms.reduce((sum,term)=>sum+(target.includes(term)?1:0),0);if(score)candidates.push({key,title,summary,score})});
  const matches=candidates.sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title,'ja')).slice(0,4);
  if(!matches.length){panel.hidden=true;panel.innerHTML='';input.setAttribute('aria-expanded','false');return}
  panel.innerHTML=`<span>近い案内</span>${matches.map(item=>`<button type="button" data-word="${item.title}">${item.title}</button>`).join('')}`;
  panel.hidden=false;input.setAttribute('aria-expanded','true');
}
function performSearch(word){
  document.querySelector('#searchSuggestions').hidden=true;document.querySelector('#keyword').setAttribute('aria-expanded','false');
  const terms=normalizedTerms(word);if(!terms.length){message('困りごとや手続き名を入れてください。');return}
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const index=[];
  const labelMatches=(matches,source)=>matches.map(term=>term===terms[0]?String(word).trim():(source.find(value=>normalizeText(value)===term)||term));
  Object.entries(guides).forEach(([key,guide])=>{const source=[guide.title,guide.summary,guide.lead,...guide.keywords,...guide.items.flat()];const target=normalizeText(source.join(' '));const allMatches=terms.filter(term=>target.includes(term));const matches=allMatches.slice(0,2);const score=allMatches.length;if(score)index.push({type:'guide',key,title:guide.title,summary:`${guide.summary} ・ ${guide.time}`,matchLabels:labelMatches(matches,source),score:score+.1})});
  topics.forEach(([key,title,summary,,keywords])=>{const source=[title,summary,...keywords];const target=normalizeText(source.join(' '));const allMatches=terms.filter(term=>target.includes(term));const matches=allMatches.slice(0,2);const score=allMatches.length;if(score)index.push({type:'topic',key,title,summary,matchLabels:labelMatches(matches,source),score})});
  index.sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title,'ja'));const total=index.length;const visibleResults=index.slice(0,8);
  document.querySelector('#resultTitle').textContent=`「${word}」の案内`;
  document.querySelector('#resultNote').textContent=total?(total>visibleResults.length?`${total}件のうち、近い案内を${visibleResults.length}件表示しています。言葉を足すと、さらに絞り込めます。`:`${total}件見つかりました。気になる案内を開くと、まずやることが分かります。`):'言い方を変えて探すか、公式の相談窓口へ進んでください。';
  document.querySelector('#resultList').innerHTML=total?visibleResults.map(result=>{const reason=result.matchLabels.length?`<span class="result-match" aria-label="一致した言葉：${escapeHtml(result.matchLabels.join('、'))}">一致：${result.matchLabels.map(escapeHtml).join('・')}</span>`:'';return `<button class="result-card" data-${result.type}="${result.key}" type="button"><strong>${result.title}</strong><span>${result.summary}</span>${reason}</button>`}).join(''):'<div class="result-card no-result-card"><strong>近い案内が見つかりませんでした</strong><span>言葉を変えて探すか、岩手県の公式相談窓口一覧から内容別に探せます。</span><a href="https://www.pref.iwate.jp/soudan/1002076.html" target="_blank" rel="noreferrer">岩手県 相談窓口一覧を開く ↗</a></div>';
  const section=document.querySelector('#searchResults');section.hidden=false;section.scrollIntoView({behavior:'smooth',block:'start'});document.querySelector('#resultTitle').focus({preventScroll:true});
}
document.addEventListener('click',event=>{
  const guideFilter=event.target.closest('[data-guide-filter]');if(guideFilter)filterGuides(guideFilter.dataset.guideFilter);
  const guide=event.target.closest('[data-guide]');if(guide)openGuide(guide.dataset.guide);
  const topic=event.target.closest('[data-topic]');if(topic)openTopic(topic.dataset.topic);
  const municipality=event.target.closest('[data-municipality]');if(municipality)chooseMunicipality(municipality.dataset.municipality);
  if(event.target.closest('#openNote'))openNote();
  if(event.target.closest('#clearMunicipality'))chooseMunicipality('',false);
  if(event.target.closest('#closeResults')){document.querySelector('#searchResults').hidden=true;document.querySelector('#keyword').focus();}
  const close=event.target.closest('[data-close]');if(close)document.querySelector(`#${close.dataset.close}`).close();
  if(event.target.closest('#printGuide'))window.print();
  if(event.target.closest('#saveNote')){localStorage.setItem('iwate-navi-consultation-note',document.querySelector('#consultationNote').value);message('相談前メモをこの端末に保存しました。')}
  if(event.target.closest('#clearNote')){document.querySelector('#consultationNote').value='';localStorage.removeItem('iwate-navi-consultation-note');message('相談前メモを消しました。')}
  if(event.target.closest('#copyNote')){const note=document.querySelector('#consultationNote').value.trim();if(!note){message('コピーするメモがありません。')}else if(navigator.clipboard?.writeText){navigator.clipboard.writeText(note).then(()=>message('相談前メモをコピーしました。')).catch(()=>message('コピーできませんでした。'))}else{document.querySelector('#consultationNote').select();document.execCommand('copy');message('相談前メモをコピーしました。')}}
  if(event.target.closest('#printNote'))window.print();
  if(event.target.closest('#saveGuide')){if(!saved.includes(active)){saved.push(active);localStorage.setItem('iwate-navi-saved',JSON.stringify(saved));updateCount();message('案内を保存しました。')}else message('この案内はすでに保存されています。')}
  const open=event.target.closest('[data-open]');if(open){savedDialog.close();openGuide(open.dataset.open)}
  const remove=event.target.closest('[data-remove]');if(remove){saved=saved.filter(key=>key!==remove.dataset.remove);localStorage.setItem('iwate-navi-saved',JSON.stringify(saved));updateCount();openSaved()}
  const word=event.target.closest('[data-word]');if(word){document.querySelector('#keyword').value=word.dataset.word;performSearch(word.dataset.word)}
});
mapCanvas.addEventListener('pointermove',event=>{const box=mapCanvas.getBoundingClientRect();mapCanvas.style.setProperty('--pointer-x',`${event.clientX-box.left}px`);mapCanvas.style.setProperty('--pointer-y',`${event.clientY-box.top}px`);const path=event.target.closest('.municipality-path');if(path)showTooltip(event,path.dataset.name);else hideTooltip()});
mapCanvas.addEventListener('pointerleave',hideTooltip);
mapCanvas.addEventListener('focusin',event=>{const path=event.target.closest('.municipality-path');if(path){setMapHover(path.dataset.name);mapTooltip.hidden=false;mapTooltip.innerHTML=`<strong>${path.dataset.name}</strong><span>Enterで選択</span>`;mapTooltip.style.left='50%';mapTooltip.style.top='12px';}});
mapCanvas.addEventListener('focusout',event=>{if(event.target.closest('.municipality-path'))hideTooltip()});
mapCanvas.addEventListener('keydown',event=>{const path=event.target.closest('.municipality-path');if(path&&(event.key==='Enter'||event.key===' ')){event.preventDefault();chooseMunicipality(path.dataset.municipality)}});
select.addEventListener('change',()=>chooseMunicipality(select.value));
document.addEventListener('change',event=>{if(event.target.matches('[data-item]')){localStorage.setItem(`iwate-navi-${active}-${event.target.dataset.item}`,event.target.checked?'yes':'no');refreshProgress()}});
document.querySelector('#showSaved').addEventListener('click',openSaved);
themeButton.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
document.querySelector('#clearHistory').addEventListener('click',()=>{recent=[];localStorage.removeItem('iwate-navi-recent');renderRecent();message('最近見た案内を消しました。')});
window.addEventListener('online',updateNetworkStatus);
window.addEventListener('offline',updateNetworkStatus);
textSizeButton.addEventListener('click',()=>setLargeText(!document.documentElement.classList.contains('large-text')));
document.querySelector('#findMunicipality').addEventListener('click',()=>{if(!select.value){message('地図またはリストから市町村を選んでください。');return}window.open(municipalityUrls[select.value]||'https://www.pref.iwate.jp/kensei/toukei/toukei/1012206.html','_blank','noopener')});
document.querySelector('#keyword').addEventListener('input',event=>updateSearchSuggestions(event.target.value));
document.querySelector('#keyword').addEventListener('keydown',event=>{const buttons=[...document.querySelectorAll('#searchSuggestions button')];if(event.key==='ArrowDown'&&buttons.length){event.preventDefault();buttons[0].focus()}if(event.key==='Escape'){document.querySelector('#searchSuggestions').hidden=true;event.currentTarget.setAttribute('aria-expanded','false')}});
document.querySelector('#searchSuggestions').addEventListener('keydown',event=>{const buttons=[...document.querySelectorAll('#searchSuggestions button')];const index=buttons.indexOf(document.activeElement);if(index<0)return;if(event.key==='ArrowDown'){event.preventDefault();buttons[(index+1)%buttons.length].focus()}if(event.key==='ArrowUp'){event.preventDefault();(index?buttons[index-1]:document.querySelector('#keyword')).focus()}if(event.key==='Escape'){event.preventDefault();document.querySelector('#searchSuggestions').hidden=true;document.querySelector('#keyword').setAttribute('aria-expanded','false');document.querySelector('#keyword').focus()}});
document.querySelector('#keywordForm').addEventListener('submit',event=>{event.preventDefault();performSearch(document.querySelector('#keyword').value)});

document.querySelector('#mapZoomIn')?.addEventListener('click',()=>setMapZoom(mapZoomLevel+.12));
document.querySelector('#mapZoomOut')?.addEventListener('click',()=>setMapZoom(mapZoomLevel-.12));
document.querySelector('#mapReset')?.addEventListener('click',()=>setMapZoom(1));
document.querySelector('#closeMunicipalitySheet')?.addEventListener('click',()=>{document.querySelector('#municipalitySheet').hidden=true});
document.querySelector('#municipalitySheet')?.addEventListener('click',event=>{const action=event.target.closest('[data-sheet-action]')?.dataset.sheetAction;if(action==='search'){document.querySelector('#keyword').focus();document.querySelector('#keyword').scrollIntoView({behavior:'smooth',block:'center'})}if(action==='note')openNote()});
document.querySelector('#municipalityQuick')?.addEventListener('click',event=>{const button=event.target.closest('[data-municipality-query]');if(!button)return;const name=select.value;const query=`${name?name+' ':''}${button.dataset.municipalityQuery}`;document.querySelector('#keyword').value=query;performSearch(query)});
const mapCoach=document.querySelector('#mapCoach');if(mapCoach&&localStorage.getItem('iwate-navi-map-coach')==='done')mapCoach.hidden=true;
document.querySelector('#dismissMapCoach')?.addEventListener('click',()=>{localStorage.setItem('iwate-navi-map-coach','done');mapCoach.hidden=true});
updateTimeGreeting();

const revealTargets=document.querySelectorAll('.hero-copy,.map-card,.rapid-card,.topic-card,.recent-card,.scenario,.official-grid a,.how li');
revealTargets.forEach((element,index)=>{element.classList.add('reveal-item');element.style.setProperty('--reveal-delay',`${Math.min(index%8,7)*55}ms`)});
if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -24px'});revealTargets.forEach(element=>revealObserver.observe(element))}else revealTargets.forEach(element=>element.classList.add('is-visible'));
setTheme(localStorage.getItem('iwate-navi-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));updateNetworkStatus();renderRecent();setLargeText(localStorage.getItem('iwate-navi-large-text')==='yes');filterGuides(activeGuideFilter);chooseMunicipality(select.value,false);updateCount();loadMap();if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js?v=101',{updateViaCache:'none'});


// v0.4: show unfinished procedure progress and mobile navigation.
function renderContinueHub(){
  const hub=document.querySelector('#continueHub');
  const list=document.querySelector('#continueList');
  const summary=document.querySelector('#continueSummary');
  if(!hub||!list||!summary)return;
  const progress=Object.entries(guides).map(([key,guide])=>{
    const done=guide.items.filter((_,index)=>localStorage.getItem(`iwate-navi-${key}-${index}`)==='yes').length;
    return {key,guide,done,total:guide.items.length};
  }).filter(item=>item.done>0&&item.done<item.total).sort((a,b)=>(b.done/b.total)-(a.done/a.total)).slice(0,4);
  if(!progress.length){hub.hidden=true;list.innerHTML='';return;}
  hub.hidden=false;
  summary.textContent=`途中の案内が${progress.length}件あります。押すと続きから確認できます。`;
  list.innerHTML=progress.map(({key,guide,done,total})=>`<button class="continue-item" type="button" data-continue-guide="${key}"><span class="continue-item-icon" aria-hidden="true">${guide.icon}</span><span><strong>${guide.title}</strong><small>${done}/${total}項目を確認済み</small></span><span class="continue-item-progress">${Math.round(done/total*100)}%</span></button>`).join('');
}

document.addEventListener('click',event=>{
  const item=event.target.closest('[data-continue-guide]');
  if(item)openGuide(item.dataset.continueGuide);
});

document.querySelector('#dockMap')?.addEventListener('click',()=>document.querySelector('.map-card')?.scrollIntoView({behavior:'smooth',block:'start'}));
document.querySelector('#dockSearch')?.addEventListener('click',()=>{document.querySelector('#keyword')?.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>document.querySelector('#keyword')?.focus(),350)});
document.querySelector('#dockSaved')?.addEventListener('click',()=>document.querySelector('#showSaved')?.click());

document.addEventListener('change',event=>{if(event.target.matches('[data-item]'))setTimeout(renderContinueHub,0)});
renderContinueHub();


// v0.5: daily dashboard, richer progress controls, and active mobile navigation.
function getProcedureProgress(){
  return Object.entries(guides).map(([key,guide])=>{
    const done=guide.items.filter((_,index)=>localStorage.getItem(`iwate-navi-${key}-${index}`)==='yes').length;
    return {key,guide,done,total:guide.items.length,ratio:guide.items.length?done/guide.items.length:0};
  });
}
function renderTodayDashboard(){
  const hour=new Date().getHours();
  const greeting=hour<5?'こんばんは':hour<11?'おはようございます':hour<17?'こんにちは':'こんばんは';
  const greetingNode=document.querySelector('#todayGreeting');
  if(greetingNode)greetingNode.textContent=greeting;
  const unfinished=getProcedureProgress().filter(item=>item.done>0&&item.done<item.total).sort((a,b)=>b.ratio-a.ratio);
  const title=document.querySelector('#todayProgressTitle');
  const text=document.querySelector('#todayProgressText');
  const resume=document.querySelector('#resumeTopProcedure');
  if(unfinished.length){
    const top=unfinished[0];
    title.textContent=top.guide.title;
    text.textContent=`${top.done}/${top.total}項目を確認済み（${Math.round(top.ratio*100)}%）`;
    resume.disabled=false;
    resume.dataset.guide=top.key;
  }else{
    title.textContent='まだありません';
    text.textContent='手続きガイドを開いて確認すると、ここから続けられます。';
    resume.disabled=true;
    delete resume.dataset.guide;
  }
  const municipality=document.querySelector('#todayMunicipality');
  if(municipality)municipality.textContent=select.value||'未選択';
  const savedNode=document.querySelector('#todaySavedCount');
  if(savedNode)savedNode.textContent=String(saved.length);
}
function resetProcedureProgress(){
  const progressed=getProcedureProgress().filter(item=>item.done>0);
  if(!progressed.length){message('リセットする進捗はありません。');return}
  if(!window.confirm('この端末に保存した手続き進捗をすべてリセットしますか？'))return;
  progressed.forEach(({key,total})=>{for(let index=0;index<total;index++)localStorage.removeItem(`iwate-navi-${key}-${index}`)});
  renderContinueHub();renderTodayDashboard();message('手続き進捗をリセットしました。');
}
const originalRenderContinueHub=renderContinueHub;
renderContinueHub=function(){
  originalRenderContinueHub();
  const hub=document.querySelector('#continueHub');
  const list=document.querySelector('#continueList');
  if(!hub||hub.hidden||!list)return;
  [...list.querySelectorAll('.continue-item')].forEach(button=>{
    const key=button.dataset.continueGuide;
    const item=getProcedureProgress().find(entry=>entry.key===key);
    if(item)button.style.setProperty('--continue-progress',`${Math.round(item.ratio*100)}%`);
  });
  if(!hub.querySelector('.continue-reset')){
    const reset=document.createElement('button');reset.type='button';reset.className='continue-reset';reset.id='resetProcedureProgress';reset.textContent='すべての進捗をリセット';
    hub.querySelector('.continue-hub-copy')?.append(reset);
  }
};
function setActiveDock(name){document.querySelectorAll('[data-dock-target]').forEach(item=>item.classList.toggle('is-active',item.dataset.dockTarget===name))}
document.querySelector('#resumeTopProcedure')?.addEventListener('click',event=>{const key=event.currentTarget.dataset.guide;if(key)openGuide(key)});
document.querySelector('#todayChooseMunicipality')?.addEventListener('click',()=>{setActiveDock('map');document.querySelector('.map-card')?.scrollIntoView({behavior:'smooth',block:'start'})});
document.querySelector('#todayOpenSaved')?.addEventListener('click',()=>document.querySelector('#showSaved')?.click());
document.addEventListener('click',event=>{
  if(event.target.closest('#resetProcedureProgress'))resetProcedureProgress();
  const dock=event.target.closest('[data-dock-target]');if(dock)setActiveDock(dock.dataset.dockTarget);
});
document.addEventListener('change',event=>{if(event.target.matches('[data-item]'))setTimeout(()=>{renderContinueHub();renderTodayDashboard()},0)});
const originalChooseMunicipality=chooseMunicipality;
chooseMunicipality=function(...args){const result=originalChooseMunicipality(...args);setTimeout(renderTodayDashboard,0);return result};
const originalUpdateCount=updateCount;
updateCount=function(){const result=originalUpdateCount();renderTodayDashboard();return result};
if('IntersectionObserver' in window){
  const dockSections=[['home',document.querySelector('#top')],['map',document.querySelector('.map-card')],['search',document.querySelector('#searchResults')]];
  const dockObserver=new IntersectionObserver(entries=>{const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(!visible)return;const found=dockSections.find(([,node])=>node===visible.target);if(found)setActiveDock(found[0])},{threshold:[.25,.55]});
  dockSections.forEach(([,node])=>node&&dockObserver.observe(node));
}
renderContinueHub();renderTodayDashboard();setActiveDock('home');


// v0.6: recent municipalities, pinned home region, and clearer procedure next steps.
const RECENT_MUNICIPALITIES_KEY='iwate-navi-recent-municipalities';
const PINNED_MUNICIPALITY_KEY='iwate-navi-pinned-municipality';
function getRecentMunicipalities(){
  try{return JSON.parse(localStorage.getItem(RECENT_MUNICIPALITIES_KEY)||'[]').filter(Boolean).slice(0,5)}catch{return []}
}
function rememberMunicipality(name){
  if(!name)return;
  const recent=[name,...getRecentMunicipalities().filter(item=>item!==name)].slice(0,5);
  localStorage.setItem(RECENT_MUNICIPALITIES_KEY,JSON.stringify(recent));
  renderRecentMunicipalities();
}
function renderRecentMunicipalities(){
  const wrap=document.querySelector('#recentMunicipalities');const list=document.querySelector('#recentMunicipalityList');
  if(!wrap||!list)return;
  const recent=getRecentMunicipalities();wrap.hidden=!recent.length;
  list.innerHTML=recent.map(name=>`<button type="button" data-recent-municipality="${name}">${name}</button>`).join('');
  const pinned=localStorage.getItem(PINNED_MUNICIPALITY_KEY)||'';const pin=document.querySelector('#pinMunicipality');
  if(pin){const selected=select.value;const active=Boolean(selected&&selected===pinned);pin.setAttribute('aria-pressed',String(active));pin.textContent=active?'よく見る地域に設定済み':'よく見る地域に設定';pin.disabled=!selected}
}
const v06ChooseMunicipality=chooseMunicipality;
chooseMunicipality=function(name,announce=true){const result=v06ChooseMunicipality(name,announce);if(name)rememberMunicipality(name);renderRecentMunicipalities();return result};
document.addEventListener('click',event=>{
  const recent=event.target.closest('[data-recent-municipality]');if(recent)chooseMunicipality(recent.dataset.recentMunicipality);
  if(event.target.closest('#pinMunicipality')){
    const name=select.value;if(!name)return;
    const current=localStorage.getItem(PINNED_MUNICIPALITY_KEY)||'';
    if(current===name){localStorage.removeItem(PINNED_MUNICIPALITY_KEY);message(`${name}の固定を解除しました。`)}
    else{localStorage.setItem(PINNED_MUNICIPALITY_KEY,name);message(`${name}をよく見る地域に設定しました。`)}
    renderRecentMunicipalities();renderTodayDashboard();
  }
  if(event.target.closest('#focusNextItem')){
    const next=[...document.querySelectorAll('[data-item]')].find(box=>!box.checked);if(next){next.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>next.focus(),300)}
  }
  if(event.target.closest('#completeAllItems')){
    const boxes=[...document.querySelectorAll('[data-item]')];
    boxes.forEach(box=>{if(!box.checked){box.checked=true;localStorage.setItem(`iwate-navi-${active}-${box.dataset.item}`,'yes')}});
    refreshProgress();renderContinueHub();renderTodayDashboard();message('すべての項目を確認済みにしました。');
  }
});
const v06RenderTodayDashboard=renderTodayDashboard;
renderTodayDashboard=function(){
  v06RenderTodayDashboard();
  const pinned=localStorage.getItem(PINNED_MUNICIPALITY_KEY)||'';const node=document.querySelector('#todayMunicipality');
  if(node&&!select.value&&pinned)node.textContent=`${pinned}（よく見る地域）`;
};
const pinnedMunicipality=localStorage.getItem(PINNED_MUNICIPALITY_KEY)||'';
if(!select.value&&pinnedMunicipality&&municipalities.includes(pinnedMunicipality))chooseMunicipality(pinnedMunicipality,false);
renderRecentMunicipalities();renderTodayDashboard();
