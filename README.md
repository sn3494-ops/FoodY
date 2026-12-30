# FoodY

Aplicação de refeições e compras para o dia a dia, em português de Portugal ("Ementa da semana"): saber o que comer controlando as calorias, comparar o preço em cada hipermercado e planear a semana.

## Pastas

- `app/`: a aplicação (HTML e JavaScript, sem dependências para instalar).
  - `app.js` e `mais.js`: ecrãs, planeador, compras e ferramentas.
  - `dados.js`, `dados2.js`, `nutri.js`: receitas e valores nutricionais. Fibra, sal, açúcar e gordura saturada são aproximados.
  - `prices.json` e `catalogo.json`: preços por loja, com data de leitura.
- `widget/`: widget "Ementa de hoje" para iPhone.
- `ideias/`: página com 50 ideias para evoluir a aplicação.
- `precos/`: scripts de leitura e comparação de preços. Correm a partir desta pasta e guardam as páginas em `precos/web/`, que não vai para o repositório.
- `testes/`: testes com Playwright.

## Ver no computador

```bash
cd app && python3 -m http.server 8123
```

Depois abre http://localhost:8123. Fora do Claude, os dados ficam só no navegador, e não funcionam as partes que usam o Claude (fotografias, perguntas, sincronização e calendário).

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
