import re,html,json,sys,time,subprocess,os,urllib.parse
W='web/'
exec(open('tx.py').read())
rd=lambda f:open(W+f,errors='replace').read()
def get(u):
    r=subprocess.run(['curl','-sL','-m','25','--compressed','-A','Mozilla/5.0 (compatible; price-check/1.0)','-w','\n%{http_code}',u],capture_output=True);t=r.stdout.decode('utf8','replace');b,c=t.rsplit('\n',1);return b if c=='200' else ''
st=sys.argv[1]
K={'c':r'''chourico/$|fiambre-de-peru/|fiambre-de-porco/|queijo-flamengo/|queijo-ralado/|queijo-fresco/$|legumes/aromaticas/|frutas/banana|laranja-e|limao-e|frutas/maca|morango|frutas/pera|frutos-secos/nozes|legumes/batata/|cebola-e-alho|cenoura-e|legumes/cogumelos|couve-e|curgete|espinafres|feijao-verde|pepino|tomate-e-alface|aromas-e-naturais|leites/meio-gordo|natas-culinarias|natas-e-chantilly|ovos/ovos/|leite-de-coco|arroz/$|farinhas/|/massa/|/oleo/|/batatas-fritas/$|flocos-e|muesli|cremes-de-barrar/$|conservas/atum|azeitonas-e|feijao-e-grao|tomate-polpa|especiarias|pao-do-dia|pao-de-forma|bacalhau-seco/desfiado|peixe-fresco/pescada|peixe-fresco/salmao|talho/frango|novilho|talho/peru|carne-picada|congelados/frutas-e-legumes/legumes|peixe-marisco-e-carne/peixe|grab-go|tabuas|molhos-temperos-e-sal/molhos/''',
'p':r'''chourico-alheira|fiambre|queijo-fatiado|queijo-fresco|queijo-ralado|queijos/queijo-nacional|bananas|laranjas|morangos|alfaces|batatas-cebolas|cenouras|vegetais/cogumelos|outros-vegetais|saladas-e|tomates|ervas-aromaticas-frescas|iogurtes-naturais|/arroz$|/massa$|/oleo$|/batatas-fritas$|frutos-secos-e|cremes-de-barrar$|conservas/atum|azeitonas|feijao-grao|farinha-fermento-e-pao|muesli|cereais-linha|leite-condensado|especiarias|polpas|pao-familiar|pao-pequeno|peixe-congelado|bacalhau-congelado|vegetais-congelados|leite-uht|leite|natas|/ovos|talho|peixaria|pates-e-pastas'''}
if st in K:
    base={'c':'https://www.continente.pt','p':'https://www.pingodoce.pt'}[st]
    L=sorted(set(re.findall(r'href="(?:https://www.\w+.pt)?(/(?:supermercado|home/produtos)/[^"?#]+)"',rd(st+'.html'))))
    L=[base+x for x in L if not x.endswith('.html') and re.search(K[st],x.replace('%E2%80%8B','')) and not re.search('gelad|bebe|refeicoes|infant|achocolat|casa-|animais|proteic|biolog|sem-lactose|cabrito|pato|livraria|parafarm|higiene|suplementos|bolos|embutid',x)]
elif st=='a':
    L=sorted(set('https://www.'+x[:-1] for f in os.listdir(W) if f.endswith('category.xml') for x in re.findall(r'auchan.pt/pt/(?:alimentacao|produtos-frescos|congelados)[^<]*/<',rd(f)) if '.html' not in x))
    k=r'arroz-e-massa/(arroz|esparg|tagli|cotov)|batatas-palha|flocos-cer|granolas|conservas/(atum|azeit|cogum|vegetais)|cremes-de-barrar|farinha-trigo|farinha-para-pao|polpa-tomate|caril|oleo-gir|magros-e-nat|leite-uht|/natas/|ovos-galinhas|queijo-fatiado|queijo-fresco|queijo-ralado|tostas-e-pao-embalado/pao|cozinha-asiatica/(moinh|conserv|molhos|bebidas)|cozinha-indiana/$|produtos-frescos/(charcutaria|fruta|legumes|padaria|peixaria|talho)/|congelados/(legumes|vegetais|peixe)'
    L=[x for x in L if re.search(k,x) and not re.search('gelados/|sushi|pastel|bolo|caca|cabrito|borrego|biologic|pate|presunto|marisco|camarao|polvo|temperad|crocante|sumo|flores|cabaz|especialidades/$',x)]
else:
    L=['https://www.lidl.pt'+x for x in sorted(set(re.findall(r'href="(/[ch]/[^"?#]*(?:carne|congelad|frutas|laticinios|mercearia|padaria|peixe|queijos|ovos)[^"?#]*)"',rd('l.html'))))]
print(st,len(L),flush=True)
if len(sys.argv)>2: print('\n'.join(L));sys.exit()
P={}
def f(x):return float(x.replace('.','').replace(',','.')) if ',' in x else float(x)
t0=time.time()
for u in L:
    s=get(u)
    if not s: print('falhou',u);continue
    if st=='c':
        m=[x.start() for x in re.finditer('data-product-tile-impression',s)]+[len(s)]
        for i,j in zip(m,m[1:]):
            t=s[i:j];a=re.match(r"data-product-tile-impression='([^']+)'",t);h=re.findall(r'href="(https://[^"]*/produto/[^"]*)"',t)
            if not a or not h:continue
            d=json.loads(html.unescape(a[1]));x=re.sub(r'[| ]{2,}','|',tx(t[t.find('ct-tile-body'):]))[:400];P[d['id']]=dict(n=d['name'],p=d['price'],t=x,l=h[0],c=u)
    elif st in'pa':
        m=[x.start() for x in re.finditer('class="product" data-pid',s)]+[len(s)]
        for i,j in zip(m,m[1:]):
            t=s[i:j];x=re.sub(r'[| ]{2,}','|',tx(t));h=re.findall(r'href="([^"]*\.html)"',t);pid=re.search(r'data-pid="(\w+)"',t)[1]
            if h:P[pid]=dict(n='',p=0,t=x[:400],l=urllib.parse.urljoin(u,h[0]),c=u)
    else:
        for x in re.findall(r'data-grid-data="([^"]+)"',s):
            d=json.loads(html.unescape(x));P[d['erpNumber']]=dict(n=d['fullTitle'],p=(d.get('price')or{}).get('price')or 0,t=json.dumps({'pk':(d.get('price')or{}).get('packaging'),'bp':(d.get('price')or{}).get('basePrice'),'a':d.get('storeStartDate'),'z':d.get('storeEndDate')},ensure_ascii=False),l='https://www.lidl.pt'+d['canonicalUrl'],c=u)
    time.sleep(.4)
json.dump(P,open(W+st+'.json','w'),ensure_ascii=False,indent=0);print(st,'produtos',len(P),round(time.time()-t0),'s')
