import sys
src=open('crawl.py').read()
st0,urls=sys.argv[1],sys.argv[2:]
src=src.replace("st=sys.argv[1]","st='%s'"%st0).replace("print(st,len(L),flush=True)","L=urls").replace("if len(sys.argv)>2: print('\\n'.join(L));sys.exit()","").replace("P={}\n","P=json.load(open(W+st+'.json'));n0=len(P)\n")
exec(src);print('novos',len(P)-n0)
