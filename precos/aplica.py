import json,re,sys
W='';E='../app/';src=open(W+'match.py').read()
head=src[:src.index("O={};T=json")]
def ler(suf):
    s=head[:head.index("B=r'gel")].replace("json.load(open(W+s+'.json'))","json.load(open(W+s+SUF+'.json'))").replace("for s in 'cpal':","for s in 'pal':")
    g={'SUF':suf};exec(s,g);return {x['l']:x for x in g['A']}
V,N=ler(''),ler('_novo')
P=json.load(open(W+'prices_manha.json'));C=json.load(open(W+'catalogo_manha.json'))
mud=[];falta=[];est=[]
def novo(l,p,k,s,q):
    x=N.get(l)
    if not x:falta.append((s,k,l.split('/')[-1]));return None
    if x['oos']:est.append((s,k,x['n']));return None
    o=V.get(l)
    if o and (o['g'],o['k'],o['w'])!=(x['g'],x['k'],x['w']):print('EMBALAGEM',s,k,x['n'],o['g'],o['k'],'=>',x['g'],x['k']);return None
    if abs(x['p']-p)>.004:mud.append((s,k,x['n'],p,x['p'],bool(x['r'])))
    if not .5<=x['p']/p<=2:print('GRANDE',s,k,x['n'],p,x['p'],x['r']);return None
    return x
for e in P:
    if e['s'] not in('auch','pd','lidl'):continue
    x=novo(e['l'],e['p'],e['k'],e['s'],e['q'])
    if x:
        e['p']=x['p']
        for a in 're':
            if x[a]:e[a]=x[a]
            else:e.pop(a,None)
    for o in e.get('o',[]):
        y=novo(o[5],o[1],e['k'],e['s'],o[2])
        if y:o[1]=y['p'];o[6:]=[y['r'],y['e']] if y['e'] else []
print('RECEITAS mudaram',len(mud));[print(' ',*m) for m in mud];print('sem leitura',len(falta),falta[:12]);print('sem stock',len(est),est[:12])
H=dict(auch='https://www.auchan.pt/pt/',pd='https://www.pingodoce.pt/home/produtos/',lidl='https://www.lidl.pt/p/')
n={};up=[];ig=0
for r in C['p']:
    if r[0] not in H:continue
    l=H[r[0]]+r[6];x=N.get(l);o=V.get(l)
    if not x or x['oos'] or o and (o['g'],o['k'],o['w'])!=(x['g'],x['k'],x['w']):ig+=1;continue
    if abs(x['p']-r[2])>.004:
        if not .4<=x['p']/r[2]<=2.5:ig+=1;continue
        n[r[0]]=n.get(r[0],0)+1;up.append((x['p']/r[2]-1,r[0],r[1],r[2],x['p']))
    r[2]=x['p'];r[7:]=([x['r']]+([x['e']] if x['e'] else [])) if x['r'] else []
up.sort();print('CATÁLOGO mudaram',n,'ignorados',ig);[print('  %.0f%%'%(u[0]*100),*u[1:]) for u in up[:12]+up[-5:]]
P=[x for x in P if not(x['s']=='lidl' and 'p11507443' in x['l'])];C['p']=[r for r in C['p'] if not(r[0]=='lidl' and 'p11507443' in r[6])]
if len(sys.argv)>1:
    f=open(E+'prices.json','w');f.write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in P)+'\n]\n')
    open(E+'catalogo.json','w').write('{"d":"%s","p":[\n'%C['d']+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in C['p'])+'\n]}\n');print('gravado')
