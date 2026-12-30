// Dados da aplicação. Valores médios aproximados por 100 g, em cru e tal como se compra.
// Alimentos: nome|kcal|gramas por unidade|proteína|hidratos|gordura
const DADOS_ALIMENTOS=`bacalhau desfiado|105||24|0|1
bacalhau|105||24|0|1
batata palha|540||6|50|35
ovos|150|55|12.5|0.7|10.5
cebolas|40|110|1.1|9|0.1
alho|140|4|6|30|0.5
dentes de alho|140|4|6|30|0.5
azeitonas|160|4|1|3|16
azeite|884||0|0|100
óleo|884||0|0|100
molho de salsa|36|50|3|6|0.8
salsa|36||3|6|0.8
molho de coentros|23|50|2|3.7|0.5
lombos de salmão|200|130|20|0|13.5
salmão|200||20|0|13.5
batatas|77|150|2|17|0.1
limão|29|100|1.1|9|0.3
arroz|355||7|79|0.6
latas de atum|190|85|27|0|9
atum|190||27|0|9
tomates|18|120|0.9|3.9|0.2
pimento|26|160|1|6|0.3
postas de pescada|75|150|17|0|0.8
pescada|75||17|0|0.8
cenouras|38|80|0.9|9|0.2
feijão-verde|31||1.8|7|0.2
pernas de frango|140|250|14|0|9.3
peito de frango|110|150|23|0|1.8
frango|140||19|0|7
pimentão-doce|282||14|54|13
bifes de peru|110|150|24|0|1.2
peru|110||24|0|1.2
cogumelos|22|15|3|3.3|0.3
natas|195||2.7|4|19
carne picada|215||18.5|0|15.5
esparguete|355||12|72|1.5
massa|355||12|72|1.5
placas de lasanha|355||12|72|1.5
polpa de tomate|32||1.6|7|0.2
pão ralado|370||12|73|3
carne de vaca|150||21|0|7
bife de vaca|130|150|22|0|4.5
lombo de porco|145||21.5|0|6.3
costeletas de porco|210|150|18|0|15
ervilhas|75||5.4|14|0.4
milho|85||3|17|1.2
queijo ralado|390||25|2|31
queijo flamengo|320|25|25|0.5|24
queijo fresco|170|80|11|3|12.5
requeijão|145||10|4|10
queijo|350|25|24|1|28
curgete|17|250|1.2|3.1|0.3
tomate-cereja|20|12|0.9|3.9|0.2
chouriço|380|180|22|2|31
farinha|350||10|75|1
alface|14|300|1.3|2.5|0.2
pão|265|60|9|52|2
pães|265|60|9|52|2
tostas|390|8|11|73|5
tortilhas|300|40|8|50|7
couve-galega|35||3|5|0.6
broa de milho|220|500|5|45|2
broa|220|500|5|45|2
latas de grão-de-bico|120|250|7|18|2
grão-de-bico|360||20|60|6
espinafres|23||2.9|3.6|0.4
leite de coco|180||1.7|3|18
caril em pó|325||14|56|14
latas de feijão|105|250|7|18|0.5
feijão|330||21|60|1.5
couve lombarda|27||2|6|0.1
couve-flor|25|600|1.9|5|0.3
couve|27||2|6|0.1
brócolos|34|300|2.8|6.6|0.4
batata-doce|86|200|1.6|20|0.1
flocos de aveia|370||13|60|7
aveia|370||13|60|7
leite|47||3.3|4.8|1.6
banana|90|110|1.1|22.5|0.3
nozes|670|5|15|14|65
amêndoas|600|1.2|21|20|50
cajus|570|1.6|18|30|44
amendoins|590|1|26|16|49
iogurte natural|60|125|4|5|2.8
iogurte grego|120|125|5.5|4|9.5
iogurte|75|125|4|11|1.6
skyr|62|150|11|4|0.2
granola|450||10|64|17
cereais|380||8|80|3
morangos|32|15|0.7|7.7|0.3
laranja|47|160|0.9|11.8|0.1
tangerina|53|80|0.8|13|0.3
maçã|52|160|0.3|13.8|0.2
pera|57|160|0.4|15|0.1
kiwi|61|75|1.1|14.7|0.5
uvas|69|5|0.7|18|0.2
melão|30||0.8|7.5|0.2
melancia|30||0.6|7.6|0.2
abacaxi|50||0.5|13|0.1
manga|60|250|0.8|15|0.4
pêssego|39|140|0.9|9.5|0.3
abacate|160|150|2|8.5|14.7
manteiga de amendoim|600||25|18|50
manteiga|740||0.7|0.6|82
húmus|240||7|14|17
fiambre|110|20|18|1.5|3.5
presunto|240|15|28|0.5|14
sal|0||0|0|0
água|0||0|0|0
mel|320||0.3|82|0
açúcar|400||0|100|0
compota|250||0.4|62|0.1
bolachas maria|435|6|7|75|11
bolachas|460|8|6|68|18
café|2|40|0.1|0|0
chá|1|200|0|0.2|0
cerveja|43|330|0.5|3.6|0
vinho|83|150|0.1|2.6|0
sumo de laranja|45|200|0.7|10.4|0.2
refrigerante|42|330|0|10.6|0
chocolate|540||7|57|31
sardinhas|170|60|20|0|10
dourada|60|300|11.5|0|1.5
camarão|80||18|0|0.8
lulas|85||16|1.5|1.4
lentilhas|340||24|58|1.5
quinoa|365||14|64|6
tofu|125||13|2|7.5
pepino|15|200|0.7|3.6|0.1
abóbora|26||1|6.5|0.1
alho-francês|40|150|1.5|9|0.3
pastel de nata|300|60|5|37|14.5
croissant|400|60|8|46|20
bola de berlim|350|110|7|45|16
pizza|265|350|11|33|10
batatas fritas|310||3.5|41|15
hambúrguer|250|200|13|25|11
gelado|200|60|3.5|24|10
sopa de legumes|35|300|1.2|5|1.1
francesinha|210|600|13|14|11
bacon|400||15|1|37
salsichas|260|40|12|3|22
bacalhau à brás|170|350|10|11|10
arroz de pato|190|350|11|20|7.5
arroz de marisco|110|400|7|15|2.5
feijoada|130|400|8|11|6
cozido à portuguesa|140|450|10|8|7.5
caldo verde|50|300|1.8|6|2
canja|45|300|4|4.5|1.2
sopa de peixe|50|300|4|5|1.5
creme de legumes|40|300|1|6|1.5
frango assado|215|200|25|0|12.5
bitoque|180|500|11|13|9
bifana|250|170|14|26|9.5
prego no pão|245|180|15|26|9
tosta mista|290|130|14|29|13
sandes de queijo|290|110|13|33|12
sandes de atum|230|150|12|25|9
cachorro-quente|260|170|9|26|13.5
kebab|215|350|11|21|9.5
sushi|145|30|6|24|2.5
lasanha|140|350|8|12|6.5
salada russa|140|250|3|12|9
salada mista|25|150|1|4|0.7
puré de batata|95|200|2|14|3.8
arroz cozido|130|150|2.6|28|0.3
massa cozida|150|180|5|30|0.9
batata cozida|77|150|2|17|0.1
grão cozido|120||7|18|2
feijão cozido|105||7|18|0.5
rissol|270|50|8|28|14
croquete|240|40|11|20|13
pastel de bacalhau|230|45|12|16|13
empada|300|70|9|30|16
rissol de camarão|260|50|8|28|13
chamuça|290|60|9|28|16
quiche|270|150|9|18|18
panado de frango|240|120|18|14|12
nuggets|250|18|14|17|14
douradinhos|210|30|12|19|9.5
alheira|290|200|13|20|18
morcela|330|60|14|12|26
farinheira|400|60|7|28|29
linguiça|360|50|20|1|31
mortadela|290|20|14|2|25
salame|430|8|22|2|37
paio|300|10|28|1|20
queijo mozzarella|260|125|18|2|20
queijo da serra|390|30|24|1|32
queijo feta|265||14|4|21
queijo creme|250|30|6|4|24
queijo cottage|95||12|3|4
queijo triângulo|230|17|10|7|17
leite magro|34||3.4|5|0.1
leite gordo|62||3.2|4.7|3.5
bebida de soja|40||3.3|2.5|1.8
bebida de aveia|45||0.8|7.5|1.3
bebida de amêndoa|25||0.6|2.6|1.2
iogurte líquido|70|160|3|12|1.3
pudim|140|120|4|22|4
gelatina|60|120|1.4|13|0
mousse de chocolate|250|100|5|27|14
arroz doce|150|130|3.5|27|2.3
leite-creme|150|130|4|22|4
bolo de arroz|400|80|6|52|18
bolo de chocolate|390|80|6|48|20
pão de ló|320|60|8|52|9
queijada|330|50|7|48|12
queque|400|60|6|50|19
donut|420|60|6|46|28
panqueca|230|50|6|30|9.5
waffle|310|75|7|38|14
barra de cereais|400|25|6|68|11
bolachas de água e sal|430|7|10|72|12
bolachas digestivas|480|15|7|66|21
gressinos|400|6|12|72|7
pão integral|240|60|10|43|2.5
pão de forma|265|28|8|49|3.5
pão de centeio|235|50|8|46|1.5
carcaça|275|50|9|56|1.3
pão de leite|350|35|8|50|13
bagel|270|90|10|53|1.6
bolo do caco|275|130|8|55|2
couscous|360||12|73|1.5
bulgur|345||12|69|1.5
polenta|350||8|75|1.5
gnocchi|155||4|33|0.3
noodles|440|80|9|62|17
arroz integral|355||7.5|74|2.8
massa integral|340||13|65|2.5
farinha de aveia|375||13|61|7
amido de milho|355||0.3|88|0.1
favas|75||6|10|0.6
tremoços|120||12|10|3
edamame|120||11|9|5
beterraba|44||1.6|9.6|0.2
beringela|25|250|1|5.9|0.2
nabo|28|150|0.9|6.4|0.1
rabanete|16|10|0.7|3.4|0.1
agrião|15||2.3|1.3|0.1
rúcula|25||2.6|3.7|0.7
aipo|16|40|0.7|3|0.2
espargos|20|15|2.2|3.9|0.1
gengibre|80||1.8|18|0.8
rebentos de soja|30||3|6|0.2
couve-roxa|31||1.4|7.4|0.2
couve-de-bruxelas|43|20|3.4|9|0.3
ananás|50||0.5|13|0.1
ameixa|46|60|0.7|11.4|0.3
cereja|60|8|1|16|0.2
figo|74|50|0.8|19|0.3
damasco|48|35|1.4|11|0.4
romã|83|180|1.7|19|1.2
papaia|43||0.5|11|0.3
dióspiro|70|170|0.6|18|0.2
mirtilos|57||0.7|14.5|0.3
framboesas|52||1.2|12|0.7
maracujá|97|20|2.2|23|0.7
toranja|42|250|0.8|10.7|0.1
castanhas|210|10|2.4|45|2
passas|300||3|79|0.5
tâmaras|280|8|2.5|75|0.4
avelãs|630|1.2|15|17|61
pistácios|560|0.7|20|28|45
pinhões|670||14|13|68
sementes de chia|485||17|42|31
sementes de linhaça|535||18|29|42
sementes de abóbora|560||30|11|49
frutos secos|600||18|22|50
azeite virgem|884||0|0|100
maionese|700||1|2|76
ketchup|110||1.2|26|0.1
mostarda|70||4|6|4
molho de soja|55||8|5|0.1
vinagre|20||0|0.6|0
pesto|460||5|6|46
natas de soja|170||3|2|16
óleo de coco|890||0|0|99
margarina|600||0.2|0.5|66
creme de cacau e avelã|540||6|57|31
marmelada|260||0.3|64|0.1
leite condensado|325||8|55|8
proteína em pó|385|30|78|7|6
bife de frango|110|130|23|0|1.8
coelho|135||21|0|5.5
pato|240||18|0|18.5
borrego|230||18|0|17
entrecosto|280||17|0|23
febras|140|100|21.5|0|6
fígado|130||20|4|3.6
hambúrguer de vaca|230|100|17|1|17
almôndegas|215|25|17|5|14
robalo|60|300|11.5|0|1.5
sardinhas em lata|210|85|24|0|13
cavala|205||19|0|14
carapau|75|90|11|0|3.2
truta|130||20|0|5.5
polvo|75||15|2|1
mexilhão|85||12|3.7|2.2
amêijoas|75||12.5|3|1
delícias do mar|100|17|8|14|1
salmão fumado|180||22|0|10
seitan|130||24|5|1.5
soja granulada|340||50|30|1.5
hambúrguer vegetariano|180|90|13|13|8.5
galão|45|200|2.8|4.3|1.6
meia de leite|40|200|2.6|3.8|1.5
cappuccino|45|180|2.5|4.5|1.8
sumo de fruta|46|200|0.4|11|0.1
sumo natural de laranja|45|250|0.7|10.4|0.2
batido de fruta|65|250|2.2|12|1
água das pedras|0|250|0|0|0
refrigerante zero|0|330|0|0|0
sidra|50|330|0|5|0
sangria|85|200|0.1|10|0
vinho do porto|155|60|0.2|13|0
cerveja sem álcool|22|330|0.4|4.8|0
whisky|230|40|0|0|0
batatas fritas de pacote|535|30|6.5|52|34
pipocas|400||11|70|7
azeitonas pretas|180|4|1.2|3|18
piripíri|40||2|9|0.4`;
// Receitas: nome|tipo|minutos|pessoas|ingredientes ;|passos /  (acrescentar sempre no fim: a posição é o identificador)
const DADOS_RECEITAS=`Bacalhau à Brás|peixe|35|4|500 g bacalhau desfiado;200 g batata palha;6 ovos;2 cebolas;2 dentes de alho;50 g azeitonas pretas;4 colheres de sopa de azeite;1 molho de salsa|Refoga a cebola e o alho no azeite./Junta o bacalhau e deixa cozinhar 8 minutos./Envolve a batata palha e os ovos batidos em lume brando, até ficarem cremosos./Termina com salsa e azeitonas.
Salmão no forno com batatas|peixe|45|4|4 lombos de salmão;1 kg batatas;1 limão;2 dentes de alho;3 colheres de sopa de azeite|Assa as batatas às rodelas a 200 °C durante 25 minutos, com azeite e alho./Põe o salmão por cima, com limão, e assa mais 15 minutos.
Arroz de atum|arroz|25|4|320 g arroz;3 latas de atum;1 cebola;2 tomates;1 pimento;2 colheres de sopa de azeite|Refoga a cebola, o tomate e o pimento./Junta o arroz e o dobro do volume em água./Coze 12 minutos e envolve o atum no fim.
Pescada cozida com legumes|peixe|30|4|4 postas de pescada;800 g batatas;4 cenouras;400 g feijão-verde;4 ovos;4 colheres de sopa de azeite|Coze as batatas, as cenouras e os ovos durante 15 minutos./Junta o feijão-verde e a pescada e coze mais 10 minutos./Serve com azeite.
Frango assado com limão|carne|70|4|1,2 kg pernas de frango;800 g batatas;1 limão;4 dentes de alho;2 colheres de sopa de azeite;1 colher de sopa de pimentão-doce|Tempera o frango com alho, limão, pimentão-doce e azeite./Junta as batatas e assa a 200 °C durante 1 hora, virando a meio.
Bifes de peru com cogumelos|carne|25|4|600 g bifes de peru;300 g cogumelos;200 ml natas;2 dentes de alho;320 g arroz;2 colheres de sopa de azeite|Coze o arroz./Aloura os bifes no azeite, bem passados, e reserva./Salteia os cogumelos com alho, junta as natas e devolve os bifes ao molho.
Almôndegas com esparguete|carne|40|4|500 g carne picada;1 ovo;400 g esparguete;500 g polpa de tomate;1 cebola;2 dentes de alho;50 g pão ralado|Mistura a carne, o ovo e o pão ralado e molda bolas./Aloura-as e junta a cebola, o alho e a polpa./Cozinha 20 minutos e serve com o esparguete.
Jardineira de vaca|carne|75|4|600 g carne de vaca para guisar;600 g batatas;3 cenouras;200 g ervilhas congeladas;1 cebola;2 tomates;2 colheres de sopa de azeite|Refoga a cebola, o tomate e a carne./Cobre com água e guisa 45 minutos./Junta batatas, cenouras e ervilhas e coze mais 20 minutos.
Massa à bolonhesa|massa|35|4|400 g esparguete;500 g carne picada;500 g polpa de tomate;1 cebola;2 cenouras;2 dentes de alho;50 g queijo ralado|Refoga a cebola, a cenoura e o alho picados./Junta a carne e aloura bem./Adiciona a polpa, cozinha 20 minutos e serve com a massa e o queijo.
Massa com atum e tomate|massa|20|4|400 g massa penne;3 latas de atum;500 g polpa de tomate;1 cebola;2 dentes de alho;50 g azeitonas pretas|Coze a massa./Faz um refogado com cebola, alho e polpa./Envolve tudo com o atum e as azeitonas.
Massa com legumes salteados|massa|25|4|400 g massa penne;1 curgete;1 pimento;250 g tomate-cereja;2 dentes de alho;3 colheres de sopa de azeite;50 g queijo ralado|Coze a massa e guarda um pouco da água./Salteia os legumes em lume forte./Junta a massa, um pouco da água e o queijo.
Arroz de frango|arroz|45|4|600 g peito de frango;320 g arroz;1 cebola;2 cenouras;1 chouriço;2 dentes de alho;2 colheres de sopa de azeite|Aloura o frango em cubos com a cebola, o alho e o chouriço./Junta a cenoura, o arroz e o dobro do volume em água./Coze 15 minutos, até o frango estar bem passado.
Arroz de tomate com pataniscas|arroz|45|4|300 g bacalhau desfiado;320 g arroz;4 tomates;2 cebolas;3 ovos;150 g farinha;1 molho de salsa;80 ml óleo|Mistura o bacalhau, uma cebola, os ovos, a farinha e a salsa./Frita às colheradas até alourar./Refoga a outra cebola com o tomate, junta o arroz e água e coze 15 minutos.
Omelete de queijo e salada|ovos|15|4|8 ovos;150 g queijo flamengo;1 alface;2 tomates;2 colheres de sopa de azeite;200 g pão|Bate os ovos e faz as omeletes em lume médio./Recheia com queijo e dobra./Serve com a salada e o pão.
Ovos com ervilhas|ovos|30|4|8 ovos;600 g ervilhas congeladas;1 chouriço;1 cebola;2 tomates;2 colheres de sopa de azeite|Refoga a cebola, o tomate e o chouriço./Junta as ervilhas e um copo de água e coze 12 minutos./Abre os ovos por cima, tapa e deixa cozer.
Caldo verde|sopa|35|4|600 g batatas;300 g couve-galega;1 cebola;2 dentes de alho;1 chouriço;3 colheres de sopa de azeite;200 g broa de milho|Coze as batatas, a cebola e o alho e tritura./Junta a couve e ferve 5 minutos./Serve com chouriço, azeite e broa.
Sopa de grão com espinafres|sopa|30|4|2 latas de grão-de-bico;300 g espinafres;2 cenouras;1 cebola;2 dentes de alho;3 colheres de sopa de azeite|Coze a cebola, o alho, a cenoura e metade do grão e tritura./Junta o resto do grão e os espinafres./Ferve 5 minutos.
Caril de grão|vegetais|30|4|2 latas de grão-de-bico;400 ml leite de coco;1 cebola;2 dentes de alho;2 tomates;200 g espinafres;320 g arroz;1 colher de sopa de caril em pó|Refoga a cebola, o alho e o caril./Junta o tomate, o grão e o leite de coco e cozinha 15 minutos./Envolve os espinafres e serve com arroz.
Feijoada de legumes|vegetais|35|4|2 latas de feijão;2 cenouras;1 curgete;300 g couve lombarda;1 cebola;2 tomates;320 g arroz;2 colheres de sopa de azeite|Refoga a cebola e o tomate./Junta os legumes e um copo de água e coze 15 minutos./Adiciona o feijão, apura 5 minutos e serve com arroz.
Legumes no forno com ovo|vegetais|45|4|600 g batata-doce;1 curgete;2 pimentos;2 cebolas;4 ovos;3 colheres de sopa de azeite|Assa os legumes em cubos a 200 °C durante 30 minutos./Abre espaço para os ovos e assa mais 8 minutos.
Papas de aveia com banana|manha|10|1|50 g flocos de aveia;200 ml leite;1 banana;10 g nozes|Coze a aveia no leite em lume brando durante 5 minutos./Junta a banana às rodelas e as nozes.
Iogurte com granola e morangos|manha|5|1|1 iogurte natural;40 g granola;100 g morangos|Junta tudo numa taça.
Torradas com queijo e laranja|manha|10|1|80 g pão;40 g queijo flamengo;1 laranja|Torra o pão com o queijo./Serve com a laranja.
Ovos mexidos com pão|manha|10|1|2 ovos;60 g pão;1 tomate;1 colher de chá de azeite|Mexe os ovos em lume brando com o azeite./Serve com pão e tomate.
Panquecas de banana e aveia|manha|15|1|1 banana;2 ovos;30 g flocos de aveia|Esmaga a banana e mistura com os ovos e a aveia./Cozinha às colheradas dos dois lados.
Pão com manteiga de amendoim|manha|5|1|60 g pão;20 g manteiga de amendoim;1 banana|Barra o pão e junta a banana às rodelas.
Maçã com nozes|lanche|2|1|1 maçã;15 g nozes|Corta a maçã e junta as nozes.
Iogurte com banana|lanche|2|1|1 iogurte natural;1 banana|Junta a banana às rodelas ao iogurte.
Pera com queijo fresco|lanche|5|1|1 pera;80 g queijo fresco|Corta a pera e serve com o queijo.
Cenoura com húmus|lanche|5|1|100 g cenouras;60 g húmus|Corta a cenoura em palitos e serve com o húmus.
Pão com fiambre|lanche|5|1|50 g pão;30 g fiambre|Recheia o pão com o fiambre.
Frango grelhado com arroz e brócolos|carne|30|4|600 g peito de frango;320 g arroz;800 g brócolos;2 dentes de alho;3 colheres de sopa de azeite;1 limão|Tempera o frango com alho e limão./Coze o arroz e, à parte, os brócolos durante 6 minutos./Grelha o frango até ficar bem passado e serve com azeite.
Lombo de porco assado com batata-doce|carne|75|4|700 g lombo de porco;1 kg batata-doce;2 cebolas;3 dentes de alho;3 colheres de sopa de azeite;1 laranja|Tempera o lombo com alho, sumo de laranja e azeite./Põe no tabuleiro com a batata-doce e a cebola./Assa 1 hora a 180 °C, virando a meio.
Bifinhos de porco com couve-flor|carne|30|4|600 g lombo de porco;1 kg couve-flor;300 g cogumelos;2 dentes de alho;3 colheres de sopa de azeite|Coze a couve-flor e esmaga com metade do azeite./Aloura os bifinhos bem passados e reserva./Salteia os cogumelos com alho e junta tudo.
Hambúrgueres caseiros no prato|carne|30|4|500 g carne picada;1 ovo;30 g pão ralado;800 g batatas;1 alface;2 tomates;2 colheres de sopa de azeite|Assa as batatas em gomos a 200 °C durante 30 minutos./Mistura a carne, o ovo e o pão ralado e molda 4 hambúrgueres./Grelha-os até ficarem bem passados e serve com salada.
Chili de carne com arroz|carne|40|4|400 g carne picada;2 latas de feijão;500 g polpa de tomate;1 cebola;1 pimento;200 g milho;320 g arroz;2 dentes de alho|Aloura a carne com a cebola, o alho e o pimento./Junta a polpa e deixa apurar 15 minutos./Adiciona o feijão e o milho, aquece e serve com arroz.
Wraps de frango|carne|20|4|500 g peito de frango;8 tortilhas;1 alface;2 tomates;1 pimento;250 g iogurte grego;2 colheres de sopa de azeite|Salteia o frango em tiras com o pimento até ficar bem passado./Tempera o iogurte com sal e limão./Recheia as tortilhas com tudo.
Dourada no forno com legumes|peixe|45|4|4 douradas;800 g batatas;2 curgetes;2 tomates;1 cebola;4 colheres de sopa de azeite;1 limão|Assa as batatas e os legumes a 200 °C durante 20 minutos./Põe as douradas por cima, com limão e azeite./Assa mais 20 a 25 minutos.
Bacalhau com grão|peixe|25|4|500 g bacalhau desfiado;2 latas de grão-de-bico;4 ovos;1 cebola;2 dentes de alho;4 colheres de sopa de azeite;1 molho de salsa|Coze os ovos durante 10 minutos./Coze o bacalhau em lume brando 5 minutos e escorre./Envolve com o grão, a cebola, o alho, a salsa e o azeite.
Camarão salteado com massa|massa|20|4|400 g miolo de camarão;400 g esparguete;250 g tomate-cereja;3 dentes de alho;3 colheres de sopa de azeite;1 molho de salsa|Coze a massa./Salteia o alho e o tomate, junta o camarão e cozinha 4 minutos./Envolve a massa e a salsa.
Salada de atum e feijão-frade|peixe|15|4|3 latas de atum;2 latas de feijão;1 cebola;2 tomates;4 ovos;3 colheres de sopa de azeite;1 molho de salsa|Coze os ovos durante 10 minutos./Mistura o feijão, o atum, a cebola e o tomate./Tempera e junta os ovos aos quartos.
Pescada no forno com broa|peixe|35|4|4 postas de pescada;150 g broa de milho;800 g batatas;300 g espinafres;3 dentes de alho;4 colheres de sopa de azeite|Coze as batatas durante 15 minutos./Cobre a pescada com broa esfarelada, alho e azeite e assa 20 minutos a 200 °C./Salteia os espinafres e serve.
Lasanha de legumes rápida|vegetais|50|4|250 g placas de lasanha;2 curgetes;300 g cogumelos;300 g espinafres;500 g polpa de tomate;250 g requeijão;100 g queijo ralado|Salteia os legumes e junta a polpa./Alterna massa, legumes e requeijão num tabuleiro./Cobre com queijo e assa 30 minutos a 190 °C.
Lentilhas estufadas com legumes|vegetais|35|4|300 g lentilhas;2 cenouras;1 cebola;2 tomates;1 pimento;2 dentes de alho;3 colheres de sopa de azeite;200 g arroz|Refoga a cebola, o alho e o pimento./Junta a cenoura, o tomate, as lentilhas e 1 litro de água e coze 25 minutos./Serve com arroz.
Tofu salteado com brócolos|vegetais|20|4|500 g tofu;800 g brócolos;2 cenouras;320 g arroz;2 dentes de alho;3 colheres de sopa de azeite|Coze o arroz./Aloura o tofu em cubos e reserva./Salteia os legumes com alho, junta o tofu e serve com arroz.
Salada de quinoa e grão|vegetais|25|4|250 g quinoa;2 latas de grão-de-bico;1 pepino;250 g tomate-cereja;200 g queijo fresco;3 colheres de sopa de azeite;1 limão|Coze a quinoa durante 15 minutos e deixa arrefecer./Junta o grão, o pepino, o tomate e o queijo em cubos./Tempera com limão e azeite.
Sopa de legumes com feijão|sopa|35|4|500 g abóbora;2 cenouras;1 curgete;1 alho-francês;2 latas de feijão;300 g couve lombarda;3 colheres de sopa de azeite|Coze a abóbora, a cenoura, a curgete e o alho-francês e tritura./Junta a couve e o feijão./Ferve 10 minutos e tempera com azeite.
Sopa de peixe com massa|sopa|35|4|500 g postas de pescada;150 g massa penne;3 tomates;1 cebola;1 pimento;2 dentes de alho;3 colheres de sopa de azeite|Coze o peixe em água e reserva o caldo./Refoga a cebola, o alho, o pimento e o tomate./Junta o caldo e a massa, coze 10 minutos e envolve o peixe em lascas.
Canja de frango|sopa|45|4|500 g peito de frango;150 g massa penne;2 cenouras;1 cebola;2 ovos;1 limão|Coze o frango com a cebola e a cenoura durante 25 minutos./Desfia o frango, junta a massa ao caldo e coze 10 minutos./Junta o frango, os ovos cozidos picados e umas gotas de limão.
Arroz de legumes com ovo|arroz|30|4|320 g arroz;4 ovos;200 g ervilhas congeladas;2 cenouras;1 pimento;1 cebola;2 colheres de sopa de azeite|Refoga a cebola, a cenoura e o pimento./Junta o arroz, as ervilhas e o dobro do volume em água e coze 12 minutos./Serve com um ovo estrelado ou cozido.
Tortilha de batata e curgete|ovos|35|4|8 ovos;600 g batatas;1 curgete;1 cebola;4 colheres de sopa de azeite;1 alface|Cozinha a batata, a curgete e a cebola às rodelas em lume brando, com azeite./Envolve nos ovos batidos./Cozinha na frigideira dos dois lados e serve com salada.
Ovos escalfados em tomate|ovos|25|4|8 ovos;800 g polpa de tomate;1 cebola;1 pimento;2 dentes de alho;2 colheres de sopa de azeite;250 g pão|Refoga a cebola, o alho e o pimento./Junta a polpa e apura 10 minutos./Abre os ovos por cima, tapa e coze 6 minutos. Serve com pão.
Iogurte grego com maçã e aveia|manha|5|1|200 g iogurte grego;1 maçã;30 g flocos de aveia|Corta a maçã./Junta tudo numa taça.
Tosta de abacate e ovo|manha|10|1|60 g pão;80 g abacate;1 ovo|Torra o pão e barra com o abacate esmagado./Põe por cima o ovo cozido ou escalfado.
Batido de banana e aveia|manha|5|1|1 banana;250 ml leite;40 g flocos de aveia|Tritura tudo até ficar cremoso.
Pão com queijo fresco e tomate|manha|5|1|80 g pão;80 g queijo fresco;1 tomate|Recheia o pão com o queijo e o tomate às rodelas.
Ovo cozido e fruta|lanche|10|1|1 ovo;1 pera|Coze o ovo durante 10 minutos e serve com a pera.
Requeijão com mel e nozes|lanche|3|1|80 g requeijão;1 colher de chá de mel;10 g nozes|Junta o mel e as nozes ao requeijão.
Tostas com atum|lanche|5|1|1 lata de atum;30 g tostas;1 tomate|Esmaga o atum com o tomate e barra as tostas.
Iogurte grego com kiwi|lanche|3|1|125 g iogurte grego;2 kiwis|Corta os kiwis e junta ao iogurte.
Banana com manteiga de amendoim|lanche|2|1|1 banana;15 g manteiga de amendoim|Corta a banana e barra com a manteiga de amendoim.
Omelete de tomate com fruta|manha|10|1|2 ovos;1 tomate;1 colher de chá de azeite;1 banana|Bate os ovos e junta o tomate picado./Cozinha em lume brando com o azeite./Serve com a banana.
Iogurte grego com banana e nozes|manha|5|1|200 g iogurte grego;1 banana;10 g nozes|Junta tudo numa taça.
Requeijão com pera e mel|manha|5|1|120 g requeijão;1 pera;1 colher de chá de mel|Corta a pera e junta ao requeijão com o mel.
Batata e ovo na frigideira|manha|20|1|200 g batatas;2 ovos;1 colher de chá de azeite|Coze a batata aos cubos e salta no azeite./Junta os ovos e mexe até ficarem no ponto.
Abacate com ovo e tomate|manha|10|1|80 g abacate;2 ovos;1 tomate|Coze os ovos durante 9 minutos./Serve com o abacate e o tomate às fatias.
Batata-doce com feijão e abacate|vegetais|45|4|1200 g batata-doce;2 latas de feijão;300 g abacate;3 tomates;2 colheres de sopa de azeite;1 limão|Assa a batata-doce ao meio a 200 graus durante 35 minutos./Aquece o feijão com o tomate picado e o azeite./Recheia a batata e junta o abacate com limão.
Feijão guisado com batata e ovo|vegetais|35|4|2 latas de feijão;800 g batatas;4 ovos;1 cebola;2 cenouras;200 g polpa de tomate;3 colheres de sopa de azeite|Refoga a cebola e a cenoura no azeite./Junta o tomate, a batata aos cubos e água e coze 20 minutos./Acrescenta o feijão e serve com o ovo cozido.
Arroz de pato|carne|70|4|800 g pato;300 g arroz;1 chouriço;1 cebola;2 dentes de alho;1 laranja|Coze o pato em água com a cebola durante 45 minutos e guarda o caldo./Desfia a carne e coze o arroz no caldo./Põe camadas de arroz e pato num tabuleiro, com o chouriço por cima./Leva ao forno a 200 graus durante 15 minutos.
Bifanas no prato com arroz|carne|30|4|600 g febras;300 g arroz;4 dentes de alho;1 limão;1 alface;3 colheres de sopa de azeite|Tempera as febras com alho e limão./Frita-as no azeite, 3 minutos de cada lado./Serve com arroz e salada.
Frango estufado com ervilhas|carne|45|4|800 g pernas de frango;400 g ervilhas congeladas;2 cenouras;1 cebola;200 g polpa de tomate;2 colheres de sopa de azeite;600 g batatas|Aloura o frango no azeite com a cebola./Junta o tomate, a cenoura, a batata e um copo de água./Tapa e coze 30 minutos./Acrescenta as ervilhas nos últimos 10 minutos.
Frango com caril e arroz|carne|35|4|600 g peito de frango;300 g arroz;200 ml leite de coco;1 cebola;2 colheres de chá de caril em pó;2 colheres de sopa de azeite;200 g espinafres|Aloura o frango aos cubos no azeite com a cebola./Junta o caril e o leite de coco e coze 15 minutos./Envolve os espinafres e serve com arroz.
Peru estufado com cogumelos e puré|carne|45|4|600 g bifes de peru;300 g cogumelos;1000 g batatas;200 ml leite;1 cebola;2 colheres de sopa de azeite|Aloura o peru às tiras no azeite com a cebola./Junta os cogumelos e coze 15 minutos./Coze as batatas e esmaga-as com o leite.
Empadão de carne|carne|60|4|500 g carne picada;1200 g batatas;200 ml leite;1 cebola;150 g polpa de tomate;1 ovo;2 colheres de sopa de azeite|Refoga a cebola e a carne no azeite e junta o tomate./Coze as batatas e esmaga-as com o leite./Põe a carne entre duas camadas de puré e pincela com ovo./Leva ao forno a 200 graus durante 20 minutos.
Carne estufada com massa|carne|70|4|600 g carne de vaca;320 g massa;2 cenouras;1 cebola;200 g polpa de tomate;2 colheres de sopa de azeite|Aloura a carne aos cubos no azeite com a cebola./Junta o tomate, a cenoura e água e coze 50 minutos./Acrescenta a massa e coze mais 10 minutos.
Costeletas de porco com feijão-verde|carne|30|4|4 costeletas de porco;500 g feijão-verde;600 g batatas;2 dentes de alho;1 colher de sopa de azeite|Coze as batatas e o feijão-verde./Tempera as costeletas com alho e grelha 5 minutos de cada lado./Rega os legumes com o azeite.
Salada de frango com massa|massa|25|4|500 g peito de frango;300 g massa;1 alface;200 g tomate-cereja;1 pepino;3 colheres de sopa de azeite;1 limão|Coze a massa e deixa arrefecer./Grelha o frango e corta-o às tiras./Mistura tudo e tempera com azeite e limão.
Couscous com frango e legumes|carne|25|4|500 g peito de frango;300 g couscous;1 curgete;1 pimento;2 cenouras;3 colheres de sopa de azeite|Salteia os legumes aos cubos no azeite./Junta o frango e cozinha 10 minutos./Hidrata o couscous em água a ferver durante 5 minutos e envolve.
Arroz de bacalhau|peixe|35|4|400 g bacalhau desfiado;300 g arroz;1 cebola;1 pimento;200 g polpa de tomate;3 colheres de sopa de azeite;1 molho de coentros|Refoga a cebola e o pimento no azeite./Junta o tomate e o arroz com três partes de água./A meio da cozedura acrescenta o bacalhau./Termina com coentros.
Bacalhau com natas leve|peixe|50|4|400 g bacalhau desfiado;800 g batatas;200 ml natas;300 ml leite;2 cebolas;2 colheres de sopa de azeite;40 g farinha|Coze as batatas aos cubos./Refoga a cebola no azeite, junta a farinha e o leite e mexe até engrossar./Envolve o bacalhau, a batata e as natas./Leva ao forno a 200 graus durante 20 minutos.
Salmão com couscous e curgete|peixe|25|4|4 lombos de salmão;280 g couscous;2 curgetes;1 limão;1 colher de sopa de azeite|Grelha o salmão 4 minutos de cada lado./Salteia a curgete no azeite./Hidrata o couscous e serve com limão.
Lulas estufadas com batata|peixe|45|4|800 g lulas;800 g batatas;1 cebola;1 pimento;200 g polpa de tomate;3 colheres de sopa de azeite|Refoga a cebola e o pimento no azeite./Junta as lulas e o tomate e coze 20 minutos./Acrescenta as batatas aos cubos e coze até ficarem macias.
Robalo grelhado com batata e brócolos|peixe|35|4|4 robalos;800 g batatas;600 g brócolos;3 colheres de sopa de azeite;1 limão|Coze as batatas e os brócolos./Grelha os robalos 6 minutos de cada lado./Rega com azeite e limão.
Esparguete com camarão e alho|massa|20|4|400 g camarão;360 g esparguete;5 dentes de alho;4 colheres de sopa de azeite;1 molho de salsa;200 g tomate-cereja|Coze o esparguete./Salteia o alho e o camarão no azeite durante 4 minutos./Junta o tomate e a massa e termina com salsa.
Salada de grão com atum|peixe|10|4|2 latas de grão-de-bico;3 latas de atum;1 cebola;2 tomates;4 ovos;3 colheres de sopa de azeite;1 molho de salsa|Coze os ovos./Mistura o grão, o atum, a cebola picada e o tomate./Tempera com azeite e salsa e junta os ovos.
Massa com pesto e frango|massa|20|4|400 g peito de frango;340 g massa;100 g pesto;200 g tomate-cereja|Coze a massa./Grelha o frango às tiras./Envolve tudo com o pesto e o tomate.
Massa com espinafres e requeijão|massa|20|4|360 g massa;300 g espinafres;250 g requeijão;2 dentes de alho;2 colheres de sopa de azeite;30 g nozes|Coze a massa e guarda um pouco da água./Salteia os espinafres com o alho no azeite./Envolve tudo com o requeijão, um pouco da água e as nozes.
Massada de peixe|massa|40|4|600 g pescada;280 g massa;1 pimento;1 cebola;200 g polpa de tomate;3 colheres de sopa de azeite;1 molho de coentros|Refoga a cebola e o pimento no azeite./Junta o tomate e um litro de água e deixa ferver./Coze a massa e junta o peixe nos últimos 8 minutos./Termina com coentros.
Arroz de feijão com ovo estrelado|arroz|30|4|300 g arroz;2 latas de feijão;4 ovos;1 cebola;150 g polpa de tomate;4 colheres de sopa de azeite|Refoga a cebola em metade do azeite e junta o tomate./Acrescenta o arroz, o feijão e três partes de água e coze 15 minutos./Estrela os ovos no resto do azeite.
Risoto de cogumelos|arroz|35|4|320 g arroz;400 g cogumelos;1 cebola;80 g queijo ralado;2 colheres de sopa de azeite;20 g manteiga|Salteia os cogumelos e a cebola no azeite./Junta o arroz e vai acrescentando água quente aos poucos, sem parar de mexer./Desliga e envolve a manteiga e o queijo.
Frittata de legumes|ovos|30|4|8 ovos;1 curgete;1 pimento;200 g espinafres;400 g batatas;60 g queijo ralado;2 colheres de sopa de azeite|Coze as batatas às rodelas./Salteia os legumes no azeite./Junta os ovos batidos e o queijo e leva ao forno a 180 graus durante 15 minutos.
Ovos com espargos e batata|ovos|25|4|8 ovos;400 g espargos;800 g batatas;3 colheres de sopa de azeite;2 dentes de alho|Coze as batatas./Salteia os espargos com o alho no azeite./Mexe os ovos com os espargos e serve com a batata.
Creme de abóbora com grão|sopa|35|4|800 g abóbora;1 lata de grão-de-bico;1 alho-francês;300 g batatas;3 colheres de sopa de azeite;200 g pão|Coze a abóbora, a batata e o alho-francês./Tritura com o azeite./Junta o grão e serve com o pão torrado.
Sopa da pedra simples|sopa|50|4|2 latas de feijão;600 g batatas;1 chouriço;300 g couve lombarda;2 cenouras;1 cebola;1 colher de sopa de azeite|Coze o chouriço com a cebola e a cenoura./Junta a batata aos cubos e a couve e coze 20 minutos./Acrescenta o feijão e o azeite.
Beringela recheada com lentilhas|vegetais|50|4|4 beringelas;250 g lentilhas;1 cebola;200 g polpa de tomate;100 g queijo ralado;3 colheres de sopa de azeite;200 g arroz|Assa as beringelas ao meio a 200 graus durante 25 minutos./Coze as lentilhas e refoga-as com a cebola, o tomate e a polpa da beringela./Recheia, cobre com queijo e gratina 10 minutos./Serve com arroz.
Couscous com grão e legumes assados|vegetais|35|4|300 g couscous;2 latas de grão-de-bico;1 beringela;2 curgetes;1 pimento;4 colheres de sopa de azeite;1 limão|Assa os legumes aos cubos com o azeite a 200 graus durante 25 minutos./Hidrata o couscous./Mistura com o grão e tempera com limão.
Hambúrguer de feijão com salada|vegetais|30|4|2 latas de feijão;80 g flocos de aveia;1 ovo;1 cebola;4 carcaças;1 alface;2 tomates;2 colheres de sopa de azeite|Esmaga o feijão e mistura com a aveia, o ovo e a cebola picada./Molda quatro hambúrgueres e cozinha no azeite, 4 minutos de cada lado./Serve no pão com salada.
Tofu à Brás|vegetais|25|4|500 g tofu;200 g batata palha;5 ovos;2 cebolas;1 alho-francês;3 colheres de sopa de azeite;1 molho de salsa|Refoga a cebola e o alho-francês no azeite./Junta o tofu esfarelado e cozinha 5 minutos./Envolve a batata palha e os ovos em lume brando./Termina com salsa.
Tosta mista com fruta|manha|10|1|60 g pão;30 g queijo flamengo;20 g fiambre;1 maçã|Recheia o pão com o queijo e o fiambre e tosta./Serve com a maçã.
Skyr com frutos vermelhos e granola|manha|5|1|200 g skyr;100 g morangos;40 g granola|Junta tudo numa taça.
Skyr com banana|lanche|2|1|150 g skyr;1 banana|Junta a banana às rodelas ao skyr.
Tremoços e laranja|lanche|2|1|80 g tremoços;1 laranja|Passa os tremoços por água e serve com a laranja.
Feijoada à portuguesa|carne|60|6|800 g feijão cozido;400 g febras;150 g chouriço;400 g couve lombarda;3 cenouras;1 cebola;3 dentes de alho;300 g polpa de tomate;2 colheres de sopa de azeite|Aloura a carne e o chouriço no azeite, com a cebola e o alho./Junta a polpa e as cenouras e estufa 25 minutos./Junta a couve e o feijão e cozinha mais 20 minutos.
Frango à caçadora|carne|50|4|800 g peito de frango;250 g cogumelos;400 g tomates;1 pimento;2 cebolas;3 dentes de alho;3 colheres de sopa de azeite|Aloura o frango no azeite e reserva./Refoga a cebola, o alho e o pimento./Junta o tomate, os cogumelos e o frango e estufa 30 minutos.
Bolonhesa de lentilhas com esparguete|vegetais|40|4|300 g lentilhas;500 g polpa de tomate;2 cenouras;1 cebola;2 dentes de alho;320 g esparguete;2 colheres de sopa de azeite|Refoga a cebola, o alho e a cenoura picada no azeite./Junta as lentilhas, a polpa e 600 ml de água e coze 25 minutos./Coze o esparguete e serve com o molho.
Caril de lentilhas com arroz|vegetais|35|4|300 g lentilhas;200 ml leite de coco;400 g tomates;1 cebola;2 dentes de alho;150 g espinafres;240 g arroz;1 colher de sopa de caril em pó|Refoga a cebola e o alho com o caril./Junta as lentilhas, o tomate e água a cobrir e coze 25 minutos./Junta o leite de coco e os espinafres e serve com arroz.
Sopa de lentilhas e cenoura|sopa|35|6|250 g lentilhas;600 g cenouras;1 cebola;2 dentes de alho;1 alho-francês;3 colheres de sopa de azeite|Refoga a cebola, o alho e o alho-francês no azeite./Junta as cenouras, as lentilhas e 1,5 litros de água./Coze 25 minutos e tritura.
Creme de curgete e espinafres|sopa|30|6|1 kg curgetes;200 g espinafres;2 cebolas;2 dentes de alho;400 g grão cozido;3 colheres de sopa de azeite|Refoga a cebola e o alho no azeite./Junta a curgete, o grão e 1 litro de água e coze 20 minutos./Junta os espinafres, coze 3 minutos e tritura.
Sopa de feijão com couve|sopa|40|6|600 g feijão cozido;400 g couve lombarda;3 cenouras;1 cebola;2 dentes de alho;100 g chouriço;2 colheres de sopa de azeite|Coze metade do feijão, a cebola, o alho e uma cenoura em 1,5 litros de água, 20 minutos, e tritura./Junta a couve e as cenouras às rodelas e coze 12 minutos./Junta o resto do feijão e o chouriço e ferve 5 minutos.
Carne guisada com ervilhas e arroz|carne|75|4|600 g carne de vaca para guisar;400 g ervilhas congeladas;2 cenouras;1 cebola;2 dentes de alho;300 g polpa de tomate;240 g arroz;2 colheres de sopa de azeite|Aloura a carne no azeite./Junta a cebola, o alho e a polpa, cobre com água e estufa 50 minutos./Junta as cenouras e as ervilhas, cozinha 15 minutos e serve com arroz.
Almôndegas em molho de tomate com couscous|carne|40|4|500 g carne picada;50 g pão ralado;500 g polpa de tomate;1 cebola;2 dentes de alho;1 curgete;240 g couscous;2 colheres de sopa de azeite|Mistura a carne com o pão ralado e molda bolas./Aloura-as no azeite e junta a cebola, o alho, a curgete e a polpa./Cozinha 20 minutos e serve com couscous.
Ratatouille com grão|vegetais|45|4|2 curgetes;1 beringela;1 pimento;500 g tomates;1 cebola;2 dentes de alho;600 g grão cozido;4 colheres de sopa de azeite|Corta tudo em cubos./Refoga a cebola e o alho no azeite e junta a beringela, o pimento e a curgete./Junta o tomate, estufa 25 minutos e envolve o grão no fim.
Lombo de porco estufado com feijão e cenoura|carne|60|4|600 g lombo de porco;600 g feijão cozido;4 cenouras;1 cebola;2 dentes de alho;200 g polpa de tomate;2 colheres de sopa de azeite|Corta o lombo em cubos e aloura no azeite./Junta a cebola, o alho, as cenouras e a polpa, com 300 ml de água, e estufa 35 minutos./Junta o feijão e cozinha mais 10 minutos.
Peru com grão e espinafres|carne|35|4|500 g bifes de peru;600 g grão cozido;300 g espinafres;400 g tomates;1 cebola;2 dentes de alho;3 colheres de sopa de azeite|Corta o peru em tiras e aloura no azeite./Junta a cebola, o alho e o tomate e cozinha 15 minutos./Junta o grão e os espinafres e cozinha 5 minutos.`;
