# Cria docs/ (o site público, servido pelo GitHub Pages) a partir de app/. Correr depois de cada mudança: python3 site/fazer.py
import re,shutil,pathlib,json,hashlib
R=pathlib.Path(__file__).resolve().parent.parent;A,D,S=R/'app',R/'docs',R/'site'
D.mkdir(exist_ok=True)
# catalogo.json fica de fora: o site só usa os preços dos ingredientes das receitas
for f in ('app.js','mais.js','dados.js','dados2.js','nutri.js','prices.json'):shutil.copy(A/f,D/f)
for f in ('figtree.woff2','gabarito.woff2','OFL-figtree.txt','OFL-gabarito.txt','icone.png','icone-192.png'):shutil.copy(S/f,D/f)
for f in ('conta.js','config.js','nuvem.js'):shutil.copy(S/'conta'/f,D/f)
h=(A/'index.html').read_text()
def r(o,n):
    global h
    assert h.count(o)==1,(h.count(o),o[:80]);h=h.replace(o,n)
r('<html lang="pt-PT">','<html lang="pt-PT" data-site="1">')
h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
h,n=re.subn(r'<link rel="stylesheet" href="https://fonts\.googleapis[^>]*>\n','',h);assert n==1
r('</title>','''</title>
<meta name="description" content="Planeia as refeições da semana, controla as calorias e compara o preço das compras nos hipermercados portugueses.">
<meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com; object-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="theme-color" content="#ffd42e" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#174635" media="(prefers-color-scheme:dark)">
<meta name="apple-mobile-web-app-title" content="Ementa">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icone-192.png"><link rel="apple-touch-icon" href="icone.png">''')
r('<style>','''<style>
@font-face{font-family:Figtree;src:url(figtree.woff2) format("woff2");font-weight:300 900;font-display:swap}
@font-face{font-family:Gabarito;src:url(gabarito.woff2) format("woff2");font-weight:400 900;font-display:swap}''')
r('<div class="segs"><button data-a="seg" data-v="l">','<div class="segs" hidden><button data-a="seg" data-v="l">')
r('data-a="welcome">Começar</button>','data-a="welcome">Começar</button> <button class="alt" data-a="tut">Como funciona</button>')
h=h.replace('</style></head>','.segs[hidden]{display:none}#start:not([hidden]){display:flex;flex-wrap:wrap;gap:8px}#start p{flex:1 0 100%;margin:0 0 4px}#start button{margin:0}.cvt{display:grid;gap:10px;margin:16px 0 4px}.csg{margin:12px 0}.cerr{color:var(--red);font-weight:600;margin:10px 0 0}.cerr:empty{display:none}\n</style></head>')
r('<script src="mais.js"></script>','<script src="mais.js"></script>\n<script src="config.js"></script>\n<script src="conta.js"></script>')
(D/'index.html').write_text(h)
(D/'manifest.webmanifest').write_text(json.dumps(dict(name='Ementa da semana',short_name='Ementa',lang='pt-PT',start_url='./',scope='./',display='standalone',background_color='#ffd42e',theme_color='#ffd42e',icons=[dict(src='icone-192.png',sizes='192x192',type='image/png'),dict(src='icone.png',sizes='512x512',type='image/png',purpose='any maskable')]),ensure_ascii=False,indent=1)+'\n')
(D/'.nojekyll').write_text('')
# Cópia para abrir sem internet. A versão muda com o conteúdo dos ficheiros.
G=['index.html','app.js','mais.js','dados.js','dados2.js','nutri.js','prices.json','conta.js','config.js','nuvem.js','figtree.woff2','gabarito.woff2','icone.png','icone-192.png','manifest.webmanifest']
w=(S/'sw.js').read_text();x=hashlib.sha256(w.encode()+b''.join((D/g).read_bytes() for g in G)).hexdigest()[:12]
(D/'sw.js').write_text(w.replace('VERSAO_',x).replace('[/*FICHEIROS*/]',json.dumps(['./']+G[1:])))
print('docs/',sum(f.stat().st_size for f in D.iterdir())//1024,'KB')
