import re,sys,os,urllib.parse
W='web/'
rd=lambda f:open(W+f,errors='replace').read()
st=sys.argv[1]
bad=r'livraria|papelaria|parafarm|lampad|velas|baloes|consumiveis|festa|campanh|eletro|brinq|auto|jardim|textil|vestu|promoc|destaq|marcas|maquilh|perfum|unhas|gin|whisk|licor|espirit|supermercado.sushi|grab'
good={'c':r'/(frutas|laticinios|mercearia|padaria|peixaria|talho|charcutaria|congelados|bebidas|limpeza|higiene|bebe|animais|bio|beleza)','p':r'/home/produtos/','a':r'/pt/(alimentacao|produtos-frescos|congelados|bebidas-e-garrafeira|limpeza|higiene|casa-e-limpeza|biologicos|bebe|animais|beleza)'}[st]
if st=='a': L={'https://www.'+x for f in os.listdir(W) if f.endswith('category.xml') for x in re.findall(r'auchan.pt/pt/[^<]*(?=/<)',rd(f))}
else: L={urllib.parse.urljoin({'c':'https://www.continente.pt','p':'https://www.pingodoce.pt'}[st],x).rstrip('/') for x in re.findall(r'href="([^"?#]+)"',rd(st+'.html')) if 'static' not in x}
L={x for x in L if '.html' not in x and re.search(good,x) and not re.search(bad,x.split('.pt/',1)[1])}
L=sorted(x+('/' if st!='p' else '') for x in L if not any(y.startswith(x+'/') for y in L))   # só folhas
if len(sys.argv)>2: print(st,len(L));print('\n'.join(x.split('.pt/')[1] for x in L));sys.exit()
sys.argv=['x',st]+L[:200]
exec(open('extra.py').read())
