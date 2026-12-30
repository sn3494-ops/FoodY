# relê as páginas de categoria já conhecidas; guarda à parte. Para se o site recusar (403/429).
import re,html,json,sys,time,subprocess,urllib.parse
W='web/';exec(open('tx.py').read())
st=sys.argv[1];old=json.load(open(W+st+'.json'));L=sorted({v['c'] for v in old.values()});P={};bad=[];ref=0;t0=time.time()
print(st,'páginas',len(L),flush=True)
if len(sys.argv)>2:sys.exit()
for u in L:
    r=subprocess.run(['curl','-sL','-m','25','--compressed','-A','Mozilla/5.0 (compatible; price-check/1.0)','-w','\n%{http_code}',u],capture_output=True).stdout.decode('utf8','replace');s,c=r.rsplit('\n',1)
    if c in('403','429'):
        ref+=1
        if ref>=3:print('RECUSADO',c,u);break
    if c!='200':bad.append((c,u));continue
    if st in'pa':
        m=[x.start() for x in re.finditer('class="product" data-pid',s)]+[len(s)]
        for i,j in zip(m,m[1:]):
            t=s[i:j];x=re.sub(r'[| ]{2,}','|',tx(t));h=re.findall(r'href="([^"]*\.html)"',t);pid=re.search(r'data-pid="(\w+)"',t)[1]
            if h:P[pid]=dict(n='',p=0,t=x[:400],l=urllib.parse.urljoin(u,h[0]),c=u)
    else:
        for x in re.findall(r'data-grid-data="([^"]+)"',s):
            d=json.loads(html.unescape(x));P[d['erpNumber']]=dict(n=d['fullTitle'],p=(d.get('price')or{}).get('price')or 0,t=json.dumps({'pk':(d.get('price')or{}).get('packaging'),'bp':(d.get('price')or{}).get('basePrice'),'a':d.get('storeStartDate'),'z':d.get('storeEndDate')},ensure_ascii=False),l='https://www.lidl.pt'+d['canonicalUrl'],c=u)
    time.sleep(.4)
json.dump(P,open(W+st+'_novo.json','w'),ensure_ascii=False,indent=0)
ch=[(k,old[k]['t'][:90],P[k]['t'][:90]) for k in P if k in old and (P[k]['t'],P[k]['p'])!=(old[k]['t'],old[k]['p'])]
print(st,'lidos',len(P),'antes',len(old),'novos',len(set(P)-set(old)),'em falta',len(set(old)-set(P)),'texto mudou',len(ch),'falhas',len(bad),bad[:3],round(time.time()-t0),'s')
