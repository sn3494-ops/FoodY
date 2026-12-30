import re,sys,os,urllib.parse
W='web/'
rd=lambda f:open(W+f,errors='replace').read()
st=sys.argv[1]
bad=r'suplement|livraria|papelaria|parafarm|animais|lampad|velas|baloes|consumiveis|festa|refeicoes-praticas|infant|bebe|cristaliz|kosher|halal|sabores-do-mundo|biolog|campanh|casa-e|eletro|brinq|auto|jardim|textil|vestu|vinho|garraf|espirit|gin|whisk|licor|champanh|capsul|sem-lactose|proteic|bolos|gomas|pastilha|rebucad|bombons|sushi|grab|promoc|destaq|marcas|beleza|maquilh|perfum|cabelo|solar|cosmet|unhas'
good={'c':r'/supermercado/(frutas|laticinios|mercearia|padaria|peixaria|talho|charcutaria|congelados|bebidas|limpeza|higiene)','p':r'/home/produtos/(frutas|mercearia|padaria|peixaria|talho|charcutaria|congelados|ovos|leite|manteiga|iogurtes|aguas|bolachas|limpeza|higiene|papel)','a':r'/pt/(alimentacao|produtos-frescos|congelados|bebidas-e-garrafeira/(agua|sumo|refrig|cerv)|limpeza|higiene|casa-e-limpeza)'}[st]
if st=='a': L={'https://www.'+x for f in os.listdir(W) if f.endswith('category.xml') for x in re.findall(r'auchan.pt/pt/[^<]*(?=/<)',rd(f))}
else: L={urllib.parse.urljoin({'c':'https://www.continente.pt','p':'https://www.pingodoce.pt'}[st],x).rstrip('/') for x in re.findall(r'href="([^"?#]+)"',rd(st+'.html')) if 'static' not in x}
L={x for x in L if '.html' not in x and re.search(good,x) and not re.search(bad,x.split('.pt/',1)[1])}
L=sorted(x+('/' if st!='p' else '') for x in L if not any(y.startswith(x+'/') for y in L))   # só folhas
if len(sys.argv)>2: print(st,len(L));print('\n'.join(x.split('.pt/')[1] for x in L));sys.exit()
sys.argv=['x',st]+L[200:]
exec(open('extra.py').read())
