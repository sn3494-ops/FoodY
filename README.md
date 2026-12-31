# FoodY

Aplicação de refeições e compras para o dia a dia, em português de Portugal ("Ementa da semana"): saber o que comer controlando as calorias, comparar o preço em cada hipermercado e planear a semana.

## Pastas

- `app/`: a aplicação (HTML e JavaScript, sem dependências para instalar).
  - `app.js` e `mais.js`: ecrãs, planeador, compras e ferramentas.
  - `dados.js`, `dados2.js`, `nutri.js`: receitas e valores nutricionais. Fibra, sal, açúcar e gordura saturada são aproximados.
  - `prices.json` e `catalogo.json`: preços por loja, com data de leitura.
- `widget/`: widget "Ementa de hoje" para iPhone.
- `docs/`: o site público, servido pelo GitHub Pages. É gerado: não editar à mão.
- `site/`: o que gera `docs/`. Correr `python3 site/fazer.py` depois de cada mudança em `app/`.
- `ideias/`: página com 50 ideias para evoluir a aplicação.
- `precos/`: scripts de leitura e comparação de preços. Correm a partir desta pasta e guardam as páginas em `precos/web/`, que não vai para o repositório.
- `testes/`: testes com Playwright.

## Novidades

Cada função nova leva uma entrada no topo de `NOV`, em `app/mais.js`. É isso que faz aparecer o aviso e o número no sino. `testes/t_nov.js` falha se uma ferramenta nova do menu não tiver entrada.

## Ver no computador

```bash
cd app && python3 -m http.server 8123
```

Depois abre http://localhost:8123. Fora do Claude, os dados ficam só no navegador, e não funcionam as partes que usam o Claude (fotografias, perguntas, sincronização e calendário).

## Site público

https://planfoody.netlify.app/

O Netlify lê este repositório e atualiza o site a cada mudança em `main` (Publish directory: `docs`, sem Build command).

O GitHub Pages, se for usado, pode servir a raiz (`/`, que encaminha para `docs/`) ou a pasta `/docs`. Os dados de cada pessoa ficam só no seu dispositivo. O site não inclui o catálogo completo nem as partes que precisam do Claude. As letras Figtree e Gabarito têm licença OFL.

## Sem internet

`site/sw.js` guarda o site no telemóvel. `fazer.py` preenche a lista de ficheiros e uma versão que muda com o conteúdo. Um ficheiro novo de que a app precise tem de entrar na lista `G` de `fazer.py`.

## Opiniões

Ficam na coleção `opinioes` do Firestore. Só o email indicado em `firestore.rules`, depois de confirmado, as lê todas. Ao mudar as regras, é preciso publicá-las também na consola do Firebase.

## Contas do site

Em `site/conta/`: `conta.js` (ecrãs e sincronização), `nuvem.src.js` (ligação ao Firebase, compilada para `nuvem.js`), `firestore.rules` (cada pessoa só acede ao que é seu) e `config.js`. Enquanto `FB` for `null`, o site funciona sem contas. A configuração web do Firebase é pública por natureza; chaves de administração nunca entram aqui.

Testes com o emulador do Firebase (auth 9099, firestore 8085): `t_regras.mjs` e `t_conta.js`.

## Testes

Com o servidor ligado:

```bash
cd testes && node f2.js 0/3 && node f2.js 1/3 && node f2.js 2/3 && node t_vel.js && node t_nn.js
```

## Preços

- Só sites portugueses, respeitando o `robots.txt`. Se um site recusar, para-se.
- O Continente e o Mercadona bloqueiam a leitura automática: não contornar. Não usar os scripts com o Continente (`c`).
- Os preços são indicativos e podem ter mudado.

## Privacidade

O repositório é público. Nunca guardar aqui ementas reais, pesos, compras ou eventos do calendário. O `.gitignore` já exclui os dados do widget.

## Preços partilhados (só no site, com conta)

- Coleção `precos` no Firestore: um registo por pessoa, loja e produto. O nome do registo é `sha256(uid|loja|produto)`, por isso não mostra de quem é, e as regras confirmam-no.
- Só seguem preços de produtos que a app já conhece, e só de quem ligou a partilha. Esperam 9 segundos, para o "Anular" funcionar.
- Contam os últimos 30 dias. Um preço a mais do dobro ou menos de metade do habitual precisa de duas pessoas.
- Sem as regras de `site/conta/firestore.rules` publicadas na consola, a app continua a funcionar e guarda os preços em espera.

## Semana com orçamento

`orcP` em `app/mais.js` experimenta ementas com cada vez mais peso no preço e fica com a primeira que cabe no valor. Com `s:budget` definido, "Planear por mim" também o respeita.
