import json,re,unicodedata,sys
W='web/'
pl=lambda s:unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()
num=lambda x:float(x.replace('.','').replace(',','.') if ',' in x else x)
U={'kg':1000,'g':1,'gr':1,'lt':1000,'l':1000,'ml':1,'cl':10}
def size(t):  # (gramas/ml, nº de unidades)
    t=pl(t);t=re.sub(r'\d+\s*\((\d+)\)\s*g',r'\1g',t);m=re.search(r'(\d+)\s*(?:un\s*)?x\s*(\d+(?:[.,]\d+)?)\s*(kg|gr|g|cl|ml|lt|l)\b',t)
    if m:return int(m[1])*num(m[2])*U[m[3]],int(m[1])
    m=re.search(r'(\d+(?:[.,]\d+)?)\s*(kg|gr|g|cl|ml|lt|l)\b',t);n=re.search(r'(\d+)\s*(?:un\b|ovos)',t)
    return (num(m[1])*U[m[2]] if m else 0),(int(n[1]) if n else 6 if 'meia duzia' in t else 12 if 'duzia' in t else 0)
A=[]
for s in 'cpal':
    for v in json.load(open(W+s+'.json')).values():
        t=re.sub(r'^[^|]*\|','',v['t']).split('|<div')[0];f=t.split('|');n=v['n'];p=v['p'];w=False;g=k=0;ref=0;oos='tile-out-of-stock' in v['t'];end=''
        m=re.search(r'Promoção até (\d\d)/(\d\d)|de \d\d/\d\d/\d{4} a (\d\d)/(\d\d)/(20\d\d)',t)
        if m:end=f"{2026 if m[2]=='12' else 2027}-{m[2]}-{m[1]}" if m[1] else f'{m[5]}-{m[4]}-{m[3]}'
        if s=='c':
            m=re.search(r'PVPR\|(\d+,\d\d)€',t);ref=num(m[1]) if m else 0;pk=f[1] if len(f)>1 else '';g,k=size(re.sub(r'\(.*','',pk));e=re.search(r'escorrido (\d+)',pk)
            r=''.join(f[2:]);w=bool(re.search(r'€/kg',r)) and bool(re.search(r'€/un',r) or 'Quant' in pk) and not re.search(r'€\|',t.split('€/kg')[0]+'|' if 0 else 'x')
            # vendido ao quilo: o preço principal é o próprio €/kg
            a=re.search(r'\|(\d+)\|,(\d\d)€(/kg)?',t);w=bool(re.findall(r'\|(\d+)\|,(\d\d)€/kg',t))
        elif s=='p':
            m=re.search(r'Price reduced from\|([\d.,]+) €(?:/\w+)?\|to\|',t)
            if m:ref=num(m[1]);t=t.replace(m[0],'');f=t.split('|')
            n=f[0];pk=f[2] if len(f)>2 else '';m=re.match(r'0\.(\d+) Un$',pk);pk='%g g'%(float(pk[:-3])*1000) if m else pk;g,k=size(pk);x=re.findall(r'(\d+(?:\.\d+)*,\d+|\d+) €(/Kg|/L|/Un)?',t);un=[a for a,b in x if b];pp=[a for a,b in x if not b]
            if re.search(r'\|1\|Un\|',t) and un:p=num(un[-1]);w=True
            elif pp:p=num(pp[-1])
            m=re.search(r'(?:pack|(\d+) ?x)\D{0,4}(\d+)?',pl(n));
            if m and not k:k=int(m[1] or m[2] or 0)
        elif s=='a':
            t=re.sub(r'\+[\d,]+ € Dep[^|]*','',t);t=re.sub(r'^\|?-\d+%\|','',t);f=t.split('|');oos='Indispon' in t;m=re.search(r'PVPR: ([\d.,]+) €|reduced from\|([\d.,]+) €',t);ref=num(m[1] or m[2]) if m else 0;n=f[0];x=re.findall(r'(\d+,\d\d) €',t);
            if not x:continue
            p=num(x[-1]);w='/Kg' in f;g,k=size(re.sub(r'classe \S+','',n))
        else:
            d=json.loads(v['t']);pk=(d['pk']or{}).get('text','');g,k=size(pk);w='ao kg' in pk
            if d['a']>1798588800:continue   # só começa depois de hoje
        lq=bool(re.search(r'€/(l|lt)\b',t.lower())) or bool(re.search(r'\d\s*(ml|cl|lt?)\b',pl(n)) and s=='a' and '/Lt' in t)
        br=f[1] if s=='p' and len(f)>1 else ''
        if p>0:A.append(dict(s=s,n=n,N=pl(n),p=p,g=1000 if w else g,k=k,w=w,l=v['l'],c=pl(v['c']),q=lq,b=br,r=ref if ref>p else 0,e=end if ref>p else '',oos=oos))
B=r'gel (de )?(banho|duche)|champo|sabonete|locao|amaciador|papa de|papinha|\bcao\b|\bgatos?\b|racao|desperdicio|produto local|halal|pre.?coz|biolog|\bbio\b|sem gluten|snack|bebe|baby|paté|pate\b|temperad|marinad|desidrat|gourmet'
# nome: (inclui, exclui, min g, max g, contar unidades?)
R={'bacalhau desfiado':(r'bacalhau.*(desfiad|migas)|(desfiad|migas).*bacalhau','bras|natas|pastel|espiritual',200,1100),
'batata palha':(r'batatas? .*palha|palha',  '',100,600),'ovos':(r'^ovos','codorniz|cozid|clara|massa|kinder|chocol',0,0,1),
'cebolas':(r'^cebolas?','roxa|frita|po\b|molho|nova|picad|congel|palito|doce|grelh|rodela|cubos|caramel|branca|chalota|pickle|ramo|coco',500,2100),
'dentes de alho':(r'^alhos?\b','frances|po\b|granul|picad|negro|creme|pasta|descasc|roxo|laminad|molho|tempero|louro',90,1100),
'azeitonas pretas':(r'azeitonas?.*preta','rechead|pasta|rodela',100,500),'molho de salsa':(r'^salsa','seca|frisada|molho|mexican|frasco|chipotle|tomate|vaso|em |corn|picad|pesto|po\b|dip',0,250,1),
'lombos de salmão':(r'(lombos?|postas?|filetes?).*salmao|salmao.*(lombo|posta|filete)','fumad|molho|panad|douradinh|crosta|pele crocante',200,1100),
'batatas':(r'^batatas? (branca|vermelha|para|nova|nacional|consumo|conserva|cozer|fritar|assar|coz)|^batata','doce|palha|frita|palito|pre|congel|noisette|gomos|puree|pure|lisa|ondul|vermelha emb.*5|chip|sabor|crinkle|corte|rustic|cubos|dauph|desc|mini|lavada|cascas|presunto|sour|ketchup|sal|onda|airfry|air|tradicional|pala|ruffles|lay|caseira|ovo|microond',900,3100),
'limão':(r'^limao|^limoes','sumo|gelo|lima\b|cha\b|concentr|erva',300,1100),'arroz':(r'^arroz.*(agulha|carolino|longo)','basmati|integral|vapor|leite|aromat|microond|prepar|selvag|tufa|tomate|risotto',900,1100),
'latas de atum':(r'^atum.*(oleo|posta|natural|vegetal)','azeite|salada|fresco|pate|grelha|picante|tomate|ventresca|congel|barriga|steak|bife|cebola|limao|molho|pasta|mista',60,1000,1),
'tomates':(r'^tomate','cherry|cereja|pelad|seco|polpa|concentr|chucha.*mini|triturad|pedac|passat|molho|ketchup|cubos|frito|kumato|coracao|rosa|cocktail|ramo mini|chocolate|baby|aromatic|mini|inteiro|sortid|ameixa|extra|datterin|recheio|oregao|manjer|salada tomate|pesto|cacho|temper|guiso|refog',300,1100),
'pimentos':(r'^pimentos? (verde|vermelh|encarn|amarel|trico|mist|sortid|doce)','assad|padron|congel|conserva|frasco|tira|lata|picante|grelha|po\b|mini|snack|moid|rechead',150,1100),
'postas de pescada':(r'(postas?|medalh|lombos?).*pescada|pescada.*(posta|medalh|lombo)|^pescada (pequena|rede|negra|da am)','panad|douradinh|crosta',300,1300),
'cenouras':(r'^cenouras?','ralad|baby|palito|congel|rama|sumo|cozid|rodela|mini|roxa|juliana|cubos|ervilha|bolo|snack|humm|corta',400,2100),
'feijão-verde':(r'^feijao.?verde','cozid|conserva|lata|frasco|tempura',250,1100),
'pernas de frango':(r'(perna|coxa).*frango|frango.*(perna|coxa)','panad|assad|desoss|sem osso|churras|fumad|recheada|fiambre|bife|kebab|picante|alho|limao|campo|do dia',400,3000),
'pimentão-doce':(r'(pimentao|colorau|paprika).*','fumad|picante|calda|massa de|louro|pasta|batata|hot|molho|refog|polpa',20,250),
'bifes de peru':(r'(bife|peito).*peru|peru.*bife','fiambre|panad|fumad|forno|fatia|assad|rechea|fatiad|mortad|sandwich|salsich|rolo|finas|braseado|balcao',300,1500),
'cogumelos':(r'^cogumelos?.*(branc|inteir|lamin|fresc|paris|marron)|^cogumelos? ','lata|frasco|conserv|seco|shiit|pleuro|portob|escorr|mistura|exotic|congel|sopa|rechead|shimeji|enoki|eryng|ostra|shimej|creme|risotto|guloso|panad|pe de|pe e|hongo|boletus|salteado|lamas',150,600),
'natas':(r'^natas','bater|acid|spray|soja|vegetal|chantilly|lactose|congel|pastel|aveia|frescas.*35|cogumelo|queijo|coco|gelado',190,1100),
'carne picada':(r'(carne|bovino|novilho|vaca|mistura|picado).*picad|picado.*(bovino|novilho|porco|mist)|carne picada','almond|hambur|soja|veget|frango|peru|temper|empad|vegan|bolonh|porco|suino|temper|alheira|beyond|croquet',300,1300),
'esparguete':(r'esparguete','integral|bolonh|carbon|fresco|ovo|espelta|legume|milho|lentilh|arroz|grao|n\.?1\b|molho|prepar|noodle|tinta|quinoa|konjac|pro',450,1100),
'polpa de tomate':(r'polpa.*tomate|tomate.*(polpa|triturad)|passata','alho|manjer|oregao|cebola|piment|ervas|picante|refog|concentr|azeite|lout|louro',400,1100),
'pão ralado':(r'pao ralado|panko','alho|salsa|panko',200,1100),
'carne de vaca para guisar':(r'estufar.*bovino|jardineira.*bovino|(novilho|bovino|vaca|vitela|vitelao).*(guisar|estufar|cozer|cubos|jardineira)|jardineira.*novilho','angus|porco|peru|frango|borrego|osso|javali|batata|legume|sopa|castanha|costel|aba |rabo|chispe|farinh|arroz|grao|feij|macar|chouri|enchid|morcel|galinha|galo|massa|lingua|cabra',200,2000),
'ervilhas congeladas':(r'ervilhas?','lata|frasco|cenoura|cozid|conserva|torta|macedon|snack|secas|wasabi|proteina|bebida|partid|guisad|sopa|torrad|quebra',300,1300),
'queijo ralado':(r'queijo.*ralado|ralado.*queijo','parmes|grana|pecor|vegan|lactose|veget|cabra|mozz',100,1100),
'massa penne':(r'(massa.*)?(penne|macarr|esparg.*penne)|massa (espiral|cotovel|laco|fusilli)','integral|fresca|ovo|legume|lentilh|milho|grao|quinoa|vegetais|tricol|espinaf|arroz|ervilh|queijo|bolonh|espelta|prepar|rechead|pro|pack|noodle',450,1100),
'curgete':(r'^co?urgett?es?','congel|espiral|esparg|palito|grelha|mini|flor|cubos|noodle|rodela|quiche|creme',200,1100),
'tomate-cereja':(r'tomate.*(cherry|cereja)','lata|frasco|pelad|sortid|seco|molho|rama.*bio|ramo|conserva|passat|triturad',200,600),
'peito de frango':(r'(peito|bife).*frango|frango.*(peito|bife)','fiambre|panad|fumad|fatia|assad|rechea|mortad|grelh|tiras|cordon|braseado|forno|campo|espetad|enchid|picante|cozid|desfiad|balcao|finas|inteiro com',300,3000),
'chouriço':(r'^chourico.*(carne|corrente|tradic|extra|colorau)|chourico','sangue|vinho|mouro|fatia|peru|frango|aves|vegan|veget|pizza|cubos|soja|assar.*mini|mini|bolota|preto|iberic|arroz|pao com|chips|picante|chouricao|javali|tofu|feijao|massa|caldo|batata|croq|cebola|abobora|veado|farinh|moura|seitan|seleta|salpic',140,600),
'farinha':(r'^farinha.*trigo.*55|^farinha.*t.?55|^farinha.*(usos culin|super fina|trigo)','com fermento|integral|65|pao|pizza|mandio|sem gl|sarrac|80|45|espelta|bolos|autolev|autole|rija|triga|pack|semente|centeio|150|110',900,1100),
'óleo':(r'^oleo.*(alimentar|girassol|vegetal|soja)','amend|sesam|spray|coco|abacate|milho|grainha|colza|fritos.*5',750,1100),
'queijo flamengo':(r'flamengo|queijo.*fatia.*(flamen|bola)','light|magro|lactose|snack|vegan|cabra|bola|cubos|ralado|barrar|mini|palito|proteina|fiambre|pao|sandes|croiss|tosta|limiano|terra n',180,1100),
'alface':(r'^alface','mistura|canon|baby|mini|frisada emb|rucula|romana|vitacress|cortad|juliana|salada|coracao|agriao|vaso|hidrop|viva|mar|folha|wakame|cogum|lavada|molho',0,1100,1),
'pão':(r'^pao (de )?(mistura|trigo|alentej|rustic|casei|mafra|agua|campones|da avo|tradic|saloio|centeio|familiar)|^(carcaca|bola\b|papo)','ralado|forma|alho|queijo|hamb|cachorro|tosta|chouric|leite|deus|mini|pre|congel|recheio|chocol|passas|sementes.*mini|berlim|carne|figo|noz|sem |fermento|farinha|flamengo|prata|gelo|torrada|lo\b|azeiton|torresmo|bola de|integral|espelta|pita|wrap',100,1100),
'couve-galega':(r'couve.*(galega|caldo verde)|caldo verde','sopa|chouri|congel|instant|pre|creme|knorr|maggi|cubos|refei|brocol|kale',150,1100),
'broa de milho':(r'broa.*milho|^broa','castelar|mel|mel|mini|chouri|passa|natal|farinha|batata|noz|abobora|espec|ralad|tosta|amend|coco',200,1300),
'latas de grão-de-bico':(r'^grao.*bico|^grao','seco|humm|farinha|torrad|snack|bacalhau|espinafr|demolh|congel|atum|salada|sopa|massa|refei|cafe|moid|caril|bebida|mostarda|farin',350,900,1),
'espinafres':(r'^espinafres?','natas|creme|esparregado|sopa|ricot|queijo|congel|cubos|picad|baby|picados|salte|folhas ult',100,1100),
'leite de coco':(r'leite.*coco|coco.*leite','bebida|condens|bolacha|po\b|barra|corp|light|iogurt|choco|magro|gelad',160,1100),
'caril em pó':(r'^(po de )?caril|caril.*po','natas|bio|tandoori|molho|pasta|frango|arroz|noodle|gambas|camarao|legume|batata|sopa|maionese|verde|vermelh|refei|leite|kit|grao|massa',15,250),
'latas de feijão':(r'^feijao.*(vermelh|branc|mantei|encarn|frade|cozid|catarino|preto)','seco|verde|chouri|arroz|pasta|feijoad|sopa|chili|congel|salada|dobrad|farinha|molho|mungo|azuki|tomate|atum|demolh|refei|bacalhau|guisad|esparg|soja',350,900,1),
'couve lombarda':(r'couve.*(lombard|coracao|repolho|penca|portug)|repolho|lombarda','flor|brux|congel|cortad|roxa|sopa|juliana|chucr|mistura|pre',300,1100),
'batata-doce':(r'^batatas?.?doce','frita|palito|congel|chips|puree|pre|snack|pure|rodel|cubos|roxa|gomos|air|corte|desc|mini|assada|biju|farinha',400,2100),
'flocos de aveia':(r'(flocos|aveia).*(aveia|flocos)','choco|mel|barra|bebida|farinha|instant|farelo|cacau|crocant|granola|crunch|trigo|muesli|macas|banana|canela|proteic|papa|pepitas|lactea|bolacha|nestum|cooki|fruta|coco|fibra',400,1100),
'leite':(r'^leite.*meio.?gordo','lactose|choco|po\b|calcio|proteina|infan|cabra|magnes|aromat|barista|fresco|dia|condens|evapor|crescim|digest|a2|omega|vitamin|200|pasto|pastagem|pack.*200|33',900,1100),
'banana':(r'^bananas?','chip|desid|madeira|pao|fritar|iogurt|bolacha|seca|doce|choco|puree|smooth|baby|importada bio|macho|biolog|congel|bolo|roxa|premium|chiquita|rosa|canari',150,1100),
'nozes':(r'(miolo.*noz(es)?|noz(es)?.*miolo)|^nozes','pecan|macad|moscad|casca|caramel|mix|mel|figo|brasil|caju|po\b|tamara|gelad|bolo|pao|queijo|barra|passas|mistura|iogurt|molho',90,600),
'iogurte natural':(r'iogurte.*natural','grego|liquido|morango|soja|acucarad|kefir|proteina|coco|cremoso|skyr|cabra|lactose|ovelha|bifid|barra|veget|aveia|magro|aroma|activia|mel|bebida|0%|acucar de|baunil|limao|estilo|cereais|granola',400,1100,1),
'granola':(r'^granola|muesli.*crocante','barra|proteina|proteic|keto|iogurt|kids|mini|bites',250,1100),
'morangos':(r'^morangos?','congel|doce|compota|iogurt|gelat|seco|calda|liofil|gomas|leite|bolacha|polpa|barra|puree|sumo|choco|xarop|silvest|framb|mix|topping',200,1100),
'laranja':(r'^laranjas?','sumo|nectar|doce|marmel|refrig|casca|tang|aroma|bolo|choco|compota|cha|sanguin|cenoura|bebida|esfrega|concentr|algarve|baby',300,2100),
'manteiga de amendoim':(r'manteiga.*amendoim|amendoim.*(manteiga|creme|pasta)|creme.*amendoim','choco|cacau|barra|po\b|bolacha|caju|protein|caram|gelad|snack|mel\b|cookie|copo|reese',200,1100),
'maçã':(r'^macas?\b.*(golden|gala|royal|fuji|starking|alcobaca|vermelh|reineta|granny)|^macas?$','sumo|desid|chip|puree|cortad|snack|polpa|cha|congel|bolo|compot|assad|baby|cozid|canela|sidra|vinag|gomo|fatia|pinga|story|pink|jazz|kanzi|envy|cosmic|fatias',400,2100),
'pera':(r'^peras?\b','abacate|sumo|desid|puree|calda|nectar|congel|cha|polpa|seca|compot|bolo|gelad|baby|nashi|asiat|sidra|cozid|doce|vinho|forelle|snack',400,2100),
'queijo fresco':(r'^queijo.*fresco','cabra|barrar|light|magro|lactose|alho|ervas|vegan|creme|requeij|mozz|burgos|batid|quark|proteic|iogurt|ovelha|cubos|philad|kids|cottage|salada|0%',60,1100),
'húmus':(r'^humm?us|humm?us','caril|beterr|piment|abacate|palit|snack|chips|farinha|po\b|azeiton|jalap|tomat|abobora|grissin|tremoc|manjer|pesto|trufa|tahin.*po|caramel',100,600),
'fiambre':(r'^fiambre.*(perna|pa\b|peru|frango|porco|extra)','cubos|bebe|vegan|sandes|croquet|queijo|patos|mini|balcao|pizza|rissol|croiss|lanche|tosta|terrina|massa|sticks|lata|figura|fumado cub',90,600)}
R.update({'azeite':(r'^azeite.*(virgem|suave|intenso)?','spray|trufa|alho|piri|limao|manjer|bio|dop|aromat|mini|vinagr|pack|condim|lata',700,1100),
'brócolos':(r'brocol','congel|couve-flor|mistura|sopa|creme|bimi|flor|salte|quiche|esparg|hambur|floret',300,1100),
'couve-flor':(r'couve.?flor','congel|arroz|mistura|sopa|brocol|pizza|gratin|creme|salte|base',300,1100),
'lombo de porco':(r'lombo.*porco|porco.*lombo|lombinho','frango|peru|bacalhau|pescada|salmao|assad|fatia|fumad|rechea|cinta|tikka|iberic|preto|molho|fiambre|pao|salam|enchid|panad|alentej|paio|temper',300,3000),
'latas de milho':(r'^milho','pipoca|farinha|congel|macaroca|frito|tost|baby|snack|doce em grao congel|tiras|bolacha',100,700,1),
'milho':(r'^milho','pipoca|farinha|congel|macaroca|frito|tost|baby|snack|tiras|bolacha|espiga|mistura|sopa',100,700),
'tortilhas':(r'tortilhas?|wraps?','creme|manteiga|chips|batata|nacho|espinafr|frango|kit|salada|cesar|mini|milho|snack|ovo|cebola|atum|salmao|integral|tomate|pico|tikka|frita|sem|cereais|protein|vegetais|falafel|cogum',240,800),
'iogurte grego':(r'(iogurte.*greg|greg.*iogurte|^grego).*natural','liquido|acucarad|morango|coco|protein|stracc|mel|bebida|pedac|sobre|choco|baunil|frutos|0%|ligeiro|light',400,1100),
'dourada':(r'^dourada','filete|fumad|congel|sushi|grelha|recheada|posta',300,1100),
'miolo de camarão':(r'miolo.*camarao|camarao.*(miolo|descasc)','alho|molho|panad|temper|pil|sopa',200,1100),
'requeijão':(r'^requeijao','cabra|abobora|doce|light|magro|ovelha|bufal|lactose|barrar|ervas',150,500),
'placas de lasanha':(r'(massa|placa|folha).*lasanha|^lasanha.*(massa|placa|folha|ovo|seca)','bolonh|legumes|carne|vegetar|salmao|atum|espinaf|fresca|sem|integral|bacalhau',200,600),
'lentilhas':(r'^lentilhas?','cozid|sopa|lata|frasco|salada|snack|massa|chips|refei|chouri|vegeta|caril|dahl',400,1100),
'tofu':(r'\btofu\b','fumad|molho|salsich|hambur|almond|pate|azeiton|temper|massa|noodle|espet|pizz|bolon|tomat|seda|silken|curry|marin|ervas|algas|caril|mexid|snack',200,600),
'quinoa':(r'^quinoa','cozid|pre|salada|mistura|barra|tufad|vermelha|preta|tricolor|refei|legume|bulg|pipoca|snack|copo|vegetais|lentil|arroz',200,1100),
'pepino':(r'^pepinos?','pickle|conserva|vinagre|frasco|snack|mini|baby|cornich|aneto|agua|creme|francês',200,1100),
'abóbora':(r'^abobora','congel|doce|sopa|creme|cubos|sement|pevide|mini|esparg|hallow|decor|ravi|cabaca chila|puree|cortad|menina doce|frita|chila|palit|noodle|compot',200,4000),
'alho-francês':(r'(alho.?frances|alhos?.?francês)','congel|sopa|creme|cortad|quiche|rodela|juliana|tarte|laminad',200,1100),
'abacate':(r'^abacates?|^pera abacate','guaca|molho|oleo|azeite|creme|gelad|congel|cubos|champ|sumo',150,1100),
'kiwi':(r'^kiwis?','sumo|gelad|doce|gelat|gold|amarel|congel|kiwiberry|smooth|mini|bebida|cortad|puree|sun',400,1100),
'tostas':(r'^(mini )?tostas?|^tostas','queijo|presunt|mista|pate|chouri|recheio|fiambre|atum|alho|sesam|marisco|sem|integral|crispy|azeit|torresm|figo|passas|arando|noz|milho|arroz|centeio|cereais|fibra|canap|croutons|ovo|frango|bacon|salmao|caviar|pequenos|chia|mel',150,500),
'mel':(r'^mel\b','melao|melan|melo|mostard|bolo|cereais|noz|amend|balsam|limao|gengi|propol|cresta|lavand|bio|rosman',250,1100)})
R['leite']=(R['leite'][0],R['leite'][1],900,6100)
SN='molho|temper|panad|refei|recheio|pate|enlatad|sopa|pizza|arroz|massa|cao\b|gato|racao|comida|biscoit|humida'
R.update({'febras':(r'febra|bifana.*porco|porco.*bifana|bifes?.*porco',SN+'|pao|marin|fiambre|vinha|iberic|preto|leitao',300,3000),
'costeletas de porco':(r'costeleta.*porco|porco.*costeleta',SN+'|iberic|preto|vinha|borrego',300,3000),
'pato':(r'^(perna|peito|pato|coxa).*pato|^pato\b',SN+'|confit|mousse|foie|fumad|presunt|laranja|desfiad',300,3500),
'carne de vaca':(r'(vaca|novilho|bovino|vitela).*(guisar|estufar|cozer|jardineira|acem|cachaco|chambao)|(acem|cachaco|chambao|guisar|estufar|jardineira).*(vaca|novilho|bovino|vitela)|^carne.*(guisar|estufar)',SN+'|hambur|picad|porco|borrego|peru|osso ',300,3000),
'lulas':(r'^lulas?|^lula|pota.*limpa|tubos? de (lula|pota)',SN+'|recheada|frit|romana|aneis|tinta|sushi|lata|calamar|conserva',300,1100),
'robalo':(r'^robalo',SN+'|filete|fumad|posta|sushi',300,1100),
'camarão':(r'^camarao|^camaroes','miolo|'+SN+'|empan|tempura|crocant|espet|sushi|alho|croquet|rissol|seco|coco|gigante|tigre',300,1100),
'beringela':(r'^beringela',SN+'|pasta|assad|recheada|parmig|frasco|creme|antipast|conserva|lasanha|grelha|mini',200,1100),
'skyr':(r'skyr.*natural|natural.*skyr','bebida|liquid|morango|mirtil|baunil|manga|limao|coco|frutos|maca|pessego|framb|beber',140,1100),
'pesto':(r'pesto','rosso|vermelh|tomate|pizza|massa|frango|calabre|pistac|sem alho|ravi|tortel|queijo pesto|gnoc|humus|batata|grissin|bruschet|rucula|snack|trufa|salmao|barr',100,300),
'espargos':(r'^espargos?.*verde|^espargos?$|^espargos?','branc|frasco|lata|conserva|'+SN+'|creme|risot|grelhad|mistura',150,1100),
'couscous':(r'^cous.?cous|^couscous','legum|vegeta|frango|salada|marroq|quinoa|integral|temper|tabou|'+'refei|especia|frut|gigante|perola|israel|grao|lentilh|sem|espelta|milho',300,1100),
'tremoços':(r'^tremoc','picant|snack|alho|humus|farinha|piri|descasc|oreg|hambur|barra|bebida|café|cafe',150,2100),
'carcaças':(r'^carcaca|^papo.?seco|^pao carcaca|^pao.*(carcaca|papo.?seco)','frango|coelho|integral|cereais|congel|mini',30,600,1),
'molho de coentros':(r'^coentros?','congel|secos?|moid|sement|pesto|molho de|frasco|grao|picad|pasta|azeit|hummus|em po|folhas|especia|vaso',20,300,1),
'cavala':(r'^cavala','lata|filete|conserva|azeite|oleo|tomate|fumad|'+SN,300,1100)})
O={};T=json.loads('{"c":"cont","p":"pd","a":"auch","l":"lidl"}')
for nm,r in R.items():
    inc,exc,lo,hi=r[:4];cnt=len(r)>4
    for s in 'cpal':
        C=[]
        for x in A:
            if x['s']!=s or x['oos'] or not re.search(inc,x['N']) or(exc and re.search(exc+'|'+(B.replace('biolog|','') if nm=='tofu' else B),x['N'])):continue
            if nm=='ervilhas congeladas' and not re.search('congel|legumes',x['c']):continue
            if 'congel' in x['c'] and nm not in('ervilhas congeladas','bacalhau desfiado','lombos de salmão','postas de pescada','feijão-verde','espargos','lulas','camarão','pato','robalo'):continue
            if not x['w'] and x['g'] and not lo<=x['g']<=hi and not(cnt and lo==0):continue
            if cnt and not x['w']:
                q=x['k'] or 1
                if nm=='ovos' and not 0<x['k']<13 or nm=='iogurte natural' and (x['k']<2 and x['g']<900 or 'acucarad' in x['N']):continue
                if nm=='iogurte natural' and x['k']<2:q=round(x['g']/125)
                if nm=='carcaças' and x['p']/q<.1:q=1
                C.append((x['p']/q,x,q,''))
            elif x['g'] and not(cnt and nm not in('alface','molho de coentros')):C.append((x['p']/x['g'],x,x['g'],'ml' if nm in('leite','natas','leite de coco','óleo') else 'g'))
        if C:
            C.sort(key=lambda c:(c[0],c[1]['p']));_,x,q,u=C[0];alt=[];m=0 if x['w'] else x['p']
            for c in C[1:]:
                e=0 if c[1]['w'] else c[1]['p']
                if e<m-.004 and c[0]<C[0][0]*3:alt.append([c[1]['n'],c[1]['p'],round(c[2]),c[3],int(c[1]['w']),c[1]['l']]+([c[1]['r'],c[1]['e']] if c[1]['e'] else []));m=e
            O.setdefault(T[s],{})[nm]=dict(n=x['n'],p=x['p'],q=round(q),u=u,w=x['w'],l=x['l'],d='2026-12-29',**({'o':alt} if alt else {}),**({'r':x['r']} if x['r'] else {}),**({'e':x['e']} if x['e'] else {}),**({'z':'2027-01-02'} if s=='l' else {}))

if __name__=='__main__':
    for nm in list(R)[-16:]:
        print(nm+':',' ; '.join(f"{t[0]} {v['n'][:40]} {v['p']}/{v['q']}{v['u']}{'*' if v['w'] else ''}" if (v:=O.get(t,{}).get(nm)) else t[0]+' —' for t in('cont','pd','auch','lidl')))
    print({k:len(v) for k,v in O.items()},len(R),len(A))
    D='../app/'
    open(D+'prices.json','w').write('[\n'+',\n'.join(json.dumps(dict(s=a,k=k,**v),ensure_ascii=False) for a,m in O.items() for k,v in m.items())+'\n]\n')
    H=dict(c='https://www.continente.pt/produto/',a='https://www.auchan.pt/pt/',p='https://www.pingodoce.pt/home/produtos/',l='https://www.lidl.pt/p/');C={};skip=0
    for x in A:
        if not x['l'].startswith(H[x['s']]) or x['p']>150 or 'desperd' in x['N']:skip+=1;continue
        n=re.sub(r'\s+',' ',x['n']).strip();n=n+' '+x['b'] if x['b'] and pl(x['b']) not in x['N'] else n
        if x['w']:q,u=1000,'g'
        elif x['g']:q,u=round(x['g']),'ml' if x['q'] else 'g'
        else:q,u=x['k'] or 1,''
        if x['N'].startswith('ovos') and x['k']:q,u=x['k'],''
        if q<=0:q,u=1,''
        C[x['l']]=[T[x['s']],n,x['p'],q,u,int(x['w'])+2*bool(re.search(r'limpeza|higiene|beleza|animais|bebe|infantil|garrafeira|vinho|cerveja|espirit|sidra|papel|casa|cao|gato|roupa|loica|cabelo|corpo|rosto|oral|saude|suplement|desport',x['c'].split('.pt/')[-1])),x['l'][len(H[x['s']]):]]+([x['r']]+([x['e']] if x['e'] else []) if x['r'] else [])
    P=sorted(C.values(),key=lambda r:(r[0],r[1]));open(D+'catalogo.json','w').write('{"d":"2026-12-29","p":[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in P)+'\n]}\n')
    import collections,os;print(len(P),'fora',skip,collections.Counter(r[0] for r in P),os.path.getsize(D+'catalogo.json'))
    import random;random.seed(1)
    for r in random.sample(P,14):print(r)
