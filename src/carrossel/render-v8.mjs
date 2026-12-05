// Carrossel 10 ideias (2 páginas por ideia, com exemplo de software), em 2 partes (preto premium + verde neon, 1080x1350) -> deliverables/carrossel-10-ideias-obras/
// Foto original em src/carrossel/foto.jpg (usada sem retoque: apenas enquadramento e degradê por cima).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');

const dir = path.dirname(fileURLToPath(import.meta.url));
const outBase = path.resolve(dir, '../../deliverables/carrossel-10-ideias-software-obras');
const b64 = f => fs.readFileSync(path.join(dir, f)).toString('base64');
const FOTO = `data:image/jpeg;base64,${b64('foto.jpg')}`;
const AVATAR = `data:image/png;base64,${b64('avatar.png')}`;
const NOME = 'Arthur7dev', ARROBA = '@arthur_miguel_c022';

const k = (n, t) => `<div class="kicker"><i></i>${String(n).padStart(2, '0')} — ${t}</div>`;
const PARTS = {
1: [
  { html: `<div class="bignum cover10">10</div><div class="grow"></div><div class="kicker"><i></i>PARTE 1 DE 2 · OBRAS E ENGENHARIA</div>
    <h1><em class="hero" style="font-size:250px;line-height:1">10 IDEIAS</em><span class="under" style="font-size:88px;line-height:1.05">DE SOFTWARE PARA EMPRESAS DE OBRAS E ENGENHARIA <em>NO INTERIOR.</em></span></h1>
    <p class="punch">Ideias 01 a 05. Nenhuma precisa de máquina ou equipamento: só software.</p>` },
  { html: `<div class="bignum">01</div><div class="kicker"><i></i>IDEIA 01 DE 10</div>
    <h1 style="font-size:92px">LICITAÇÕES DE OBRAS <em>COM INTELIGÊNCIA</em></h1>
    <p>Tem empresa de obras? Em vez de você rodar atrás de fornecedores, eles cadastram os preços e você escolhe o melhor.</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>Montar uma proposta exige cotar dezenas de itens. Quem cota mais rápido e mais barato chega na frente.</p></div><div><small>COMO COMEÇAR</small><p>Cadastre os fornecedores da região e teste com três construtoras.</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` },
  { cls: 'shot', html: `<div class="kicker"><i></i>IDEIA 01 · EXEMPLO DE SOFTWARE</div>
    <h1 style="font-size:84px">OS FORNECEDORES LANÇAM O PREÇO. <em>VOCÊ ESCOLHE O MELHOR.</em></h1>
    <div class="grow"></div><div class="app"><div class="abar"><i></i><i></i><i></i><span>Cotação · Edital 014/2026 · Pavimentação</span><em>EXEMPLO</em></div><div class="ain"><div class="tb q"><div class="th"><span>ITEM</span><span>FORN. A</span><span>FORN. B</span><span>FORN. C</span></div><div class="tr"><span class="">Cimento CP II (saco)</span><span class="">38,90</span><span class="best">36,50</span><span class="">39,20</span></div><div class="tr"><span class="">Areia média (m³)</span><span class="best">120,00</span><span class="">135,00</span><span class="">128,00</span></div><div class="tr"><span class="">Brita 1 (m³)</span><span class="">145,00</span><span class="best">139,00</span><span class="">150,00</span></div><div class="tr"><span class="">Bloco de concreto</span><span class="">3,10</span><span class="">3,25</span><span class="best">2,95</span></div><div class="tr"><span class="">Aço CA-50 10 mm</span><span class="best">52,00</span><span class="">54,90</span><span class="">53,40</span></div></div><div class="afoot"><span><i class="dot"></i>Menor preço de cada item selecionado</span><b class="btn">MONTAR PROPOSTA</b></div></div></div><div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` },
  { html: `<div class="bignum">02</div><div class="kicker"><i></i>IDEIA 02 DE 10</div>
    <h1 style="font-size:104px">RADAR DE <em>EDITAIS DE OBRAS</em></h1>
    <p>Encontra os editais de obras da região, e a IA resume o objeto, o prazo e as exigências de cada um.</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>Cada prefeitura publica em um lugar, e a pequena construtora perde edital por não ver a tempo.</p></div><div><small>COMO COMEÇAR</small><p>Monitore os portais das prefeituras vizinhas e envie alertas pelo WhatsApp.</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` },
  { cls: 'shot', html: `<div class="kicker"><i></i>IDEIA 02 · EXEMPLO DE SOFTWARE</div>
    <h1 style="font-size:84px">O EDITAL CHEGA. <em>A IA JÁ RESUMIU.</em></h1>
    <div class="grow"></div><div class="app"><div class="abar"><i></i><i></i><i></i><span>Editais encontrados · 3 novos</span><em>EXEMPLO</em></div><div class="ain"><div class="mc on"><div><b>Pavimentação de vias</b><span>Município A · abertura em 18/12</span></div><div class="r"><b>R$ 1,2 mi</b><em>ABERTO</em></div></div><div class="sum"><small>RESUMO DA IA</small><p>Pavimentação de 2,4 km de vias em 6 meses. Exige atestado de obra de pavimentação e registro no CREA.</p></div><div class="mc"><div><b>Reforma de escola</b><span>Município B · abertura em 22/12</span></div><div class="r"><b>R$ 380 mil</b><em>ABERTO</em></div></div><div class="mc"><div><b>Drenagem pluvial</b><span>Município C · abertura em 09/01</span></div><div class="r"><b>R$ 640 mil</b><em>NOVO</em></div></div></div></div><div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` },
  { html: `<div class="bignum">03</div><div class="kicker"><i></i>IDEIA 03 DE 10</div>
    <h1 style="font-size:104px">ORÇAMENTO DE OBRAS <em>COM IA</em></h1>
    <p>Transforma plantas e projetos em orçamento completo, com quantitativos e cronograma, em horas e não em semanas.</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>Pequenas construtoras e prefeituras raramente têm orçamentista próprio.</p></div><div><small>COMO COMEÇAR</small><p>Ofereça orçamentos avulsos para empreiteiros da região, usando tabelas de referência como o SINAPI.</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` },
  { cls: 'shot', html: `<div class="kicker"><i></i>IDEIA 03 · EXEMPLO DE SOFTWARE</div>
    <h1 style="font-size:84px">ENVIE A PLANTA. <em>RECEBA O ORÇAMENTO.</em></h1>
    <div class="grow"></div><div class="app"><div class="abar"><i></i><i></i><i></i><span>Orçamento · Casa térrea 98 m²</span><em>EXEMPLO</em></div><div class="ain"><div class="file"><i>PDF</i><span>planta-baixa.pdf</span><em>LIDA PELA IA</em></div><div class="tb two"><div class="th"><span>QUANTITATIVO</span><span>QTD.</span></div><div class="tr"><span class="">Concreto</span><span class="">18 m³</span></div><div class="tr"><span class="">Aço</span><span class="">1,2 t</span></div><div class="tr"><span class="">Alvenaria</span><span class="">310 m²</span></div><div class="tr"><span class="">Cobertura</span><span class="">120 m²</span></div></div><div class="gantt"><div><span>Fundação</span><i style="margin-left:0;width:22%"></i></div><div><span>Estrutura</span><i style="margin-left:18%;width:30%"></i></div><div><span>Alvenaria</span><i style="margin-left:40%;width:30%"></i></div><div><span>Acabamento</span><i style="margin-left:64%;width:36%"></i></div></div><div class="afoot"><span>Custo estimado (ref. SINAPI)</span><b class="big">R$ 287 MIL</b></div></div></div><div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` },
  { html: `<div class="bignum">04</div><div class="kicker"><i></i>IDEIA 04 DE 10</div>
    <h1 style="font-size:92px">MEDIÇÃO E <em>CONTROLE FINANCEIRO</em></h1>
    <p>Compara o previsto com o realizado em cada etapa e gera as medições da obra para o contratante.</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>Muita obra dá prejuízo, e a empresa só descobre no fim.</p></div><div><small>COMO COMEÇAR</small><p>Comece pela planilha de medição que a empresa já usa e automatize o que ela faz à mão.</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` },
  { cls: 'shot', html: `<div class="kicker"><i></i>IDEIA 04 · EXEMPLO DE SOFTWARE</div>
    <h1 style="font-size:84px">PREVISTO × REALIZADO, <em>TODO DIA.</em></h1>
    <div class="grow"></div><div class="app"><div class="abar"><i></i><i></i><i></i><span>Obra · Creche municipal</span><em>EXEMPLO</em></div><div class="ain"><div class="kp"><div><small>PREVISTO</small><b>R$ 480 mil</b></div><div><small>REALIZADO</small><b>R$ 312 mil</b></div><div><small>EXECUTADO</small><b>61%</b></div></div><div class="tb three"><div class="th"><span>ETAPA</span><span>PREVISTO</span><span>REALIZADO</span></div><div class="tr"><span class="">Fundação</span><span class="">R$ 62 mil</span><span class="best">R$ 58 mil</span></div><div class="tr"><span class="">Estrutura</span><span class="">R$ 140 mil</span><span class="over">R$ 151 mil</span></div><div class="tr"><span class="">Alvenaria</span><span class="">R$ 96 mil</span><span class="over">R$ 103 mil</span></div></div><div class="afoot"><span><i class="dot warn"></i>2 etapas acima do previsto</span><b class="btn">GERAR MEDIÇÃO</b></div></div></div><div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` },
  { html: `<div class="bignum">05</div><div class="kicker"><i></i>IDEIA 05 DE 10</div>
    <h1 style="font-size:104px">DIÁRIO DE OBRA <em>COM IA</em></h1>
    <p>O encarregado manda fotos e áudios pelo celular, e a IA monta o diário de obra e o relatório do dia.</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>O diário é cobrado em obra pública e quase sempre é preenchido no improviso.</p></div><div><small>COMO COMEÇAR</small><p>Um bot de WhatsApp que recebe fotos e áudios e devolve o relatório em PDF.</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` },
  { cls: 'shot', html: `<div class="kicker"><i></i>IDEIA 05 · EXEMPLO DE SOFTWARE</div>
    <h1 style="font-size:84px">FOTO E ÁUDIO ENTRAM. <em>O RELATÓRIO SAI PRONTO.</em></h1>
    <div class="grow"></div><div class="app"><div class="abar"><i></i><i></i><i></i><span>Diário de obra · Hoje, 14/12</span><em>EXEMPLO</em></div><div class="ain"><div class="tlx"><div><b>07:40</b><span>Equipe no local: 6 pessoas</span><em>PONTO</em></div><div><b>09:10</b><span>Clima: sol, sem chuva</span><em>CLIMA</em></div><div><b>10:15</b><span>Concretagem da laje do bloco B</span><em>3 FOTOS</em></div><div><b>15:30</b><span>"Faltou brita, entrega remarcada para amanhã"</span><em>ÁUDIO</em></div></div><div class="afoot"><span><i class="dot"></i>Relatório do dia montado pela IA</span><b class="btn">BAIXAR PDF</b></div></div></div><div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` },
  { cls: 'end share', html: `<div class="kicker"><i></i>COMPARTILHE</div>
    <h1 style="font-size:104px;margin-bottom:28px">CONHECE ALGUÉM QUE TEM <em>EMPRESA DE OBRAS?</em></h1>
    <div class="dm"><div class="dmh"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M22 3 9.5 13.5M22 3l-7 18-5.5-7.5L2 9.5z"/></svg><span>Enviar para</span></div>
      <div class="dmr on"><i>JC</i><div><b>João · Construtora</b><small>tem empresa de obras</small></div><em>ENVIADO</em></div>
      <div class="dmr"><i>PE</i><div><b>Paulo · Engenheiro</b><small>faz orçamento e medição</small></div><em>ENVIAR</em></div>
      <div class="bub">Olha a ideia 01: os fornecedores mandam o preço e a gente só escolhe o melhor 👀</div></div>
    <div class="grow"></div>
    <div class="how"><div><b>1</b>Toque no <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M22 3 9.5 13.5M22 3l-7 18-5.5-7.5L2 9.5z"/></svg></div><div><b>2</b>Envie para ele</div><div><b>3</b>Comente a ideia favorita</div></div>
    <p class="sm" style="margin-top:22px">As ideias 06 a 10 estão na parte 2.</p>` },
],
2: [
  { html: `<div class="bignum cover10">10</div><div class="grow"></div><div class="kicker"><i></i>PARTE 2 DE 2 · OBRAS E ENGENHARIA</div>
    <h1><em class="hero" style="font-size:250px;line-height:1">10 IDEIAS</em><span class="under" style="font-size:88px;line-height:1.05">DE SOFTWARE PARA EMPRESAS DE OBRAS E ENGENHARIA <em>NO INTERIOR.</em></span></h1>
    <p class="punch">Ideias 06 a 10. Nenhuma precisa de máquina ou equipamento: só software.</p>` },
  { html: `<div class="bignum">06</div><div class="kicker"><i></i>IDEIA 06 DE 10</div>
    <h1 style="font-size:104px">PORTAL DO CLIENTE <em>DA OBRA</em></h1>
    <p>O dono da obra acompanha etapas, fotos e pagamentos pelo celular, sem precisar ligar.</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>Cliente bem informado confia mais, paga em dia e indica a construtora.</p></div><div><small>COMO COMEÇAR</small><p>Ofereça o portal como diferencial nos orçamentos da sua própria empresa.</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` },
  { cls: 'shot', html: `<div class="kicker"><i></i>IDEIA 06 · EXEMPLO DE SOFTWARE</div>
    <h1 style="font-size:84px">O CLIENTE ACOMPANHA <em>SEM PRECISAR LIGAR.</em></h1>
    <div class="grow"></div><div class="app"><div class="abar"><i></i><i></i><i></i><span>Minha obra · Casa da família Souza</span><em>EXEMPLO</em></div><div class="ain"><div class="sp"><div class="ok"><i></i><b>Fundação</b><span>Concluída</span></div><div class="ok"><i></i><b>Estrutura</b><span>Concluída</span></div><div class="now"><i></i><b>Alvenaria</b><span>Em andamento</span></div><div class=""><i></i><b>Cobertura</b><span>Próxima</span></div><div class=""><i></i><b>Acabamento</b><span>Próxima</span></div></div><div class="kp"><div><small>PARCELAS PAGAS</small><b>3 de 6</b></div><div><small>PRÓXIMA</small><b>20/12</b></div><div><small>FOTOS NOVAS</small><b>12</b></div></div></div></div><div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` },
  { html: `<div class="bignum">07</div><div class="kicker"><i></i>IDEIA 07 DE 10</div>
    <h1 style="font-size:92px">GESTÃO DE EQUIPES <em>E DIÁRIAS</em></h1>
    <p>Ponto pelo celular, controle de diárias e pagamento de pedreiros, serventes e empreiteiros.</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>No interior quase tudo é diária anotada em caderno, e o erro aparece no pagamento.</p></div><div><small>COMO COMEÇAR</small><p>Comece com o ponto por foto e localização e o fechamento semanal.</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` },
  { cls: 'shot', html: `<div class="kicker"><i></i>IDEIA 07 · EXEMPLO DE SOFTWARE</div>
    <h1 style="font-size:84px">QUEM TRABALHOU, <em>QUANTO RECEBE.</em></h1>
    <div class="grow"></div><div class="app"><div class="abar"><i></i><i></i><i></i><span>Equipe · Semana 08 a 12/12</span><em>EXEMPLO</em></div><div class="ain"><div class="tb three"><div class="th"><span>NOME</span><span>DIAS</span><span>A RECEBER</span></div><div class="tr"><span class="">João · pedreiro</span><span class="">5</span><span class="">R$ 900</span></div><div class="tr"><span class="">Marcos · servente</span><span class="">5</span><span class="">R$ 600</span></div><div class="tr"><span class="">Pedro · servente</span><span class="">4</span><span class="">R$ 480</span></div><div class="tr"><span class="">Elétrica · empreita</span><span class="">—</span><span class="">R$ 2.300</span></div></div><div class="afoot"><span>Ponto por foto e localização</span><b class="big">R$ 4.280</b></div></div></div><div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` },
  { html: `<div class="bignum">08</div><div class="kicker"><i></i>IDEIA 08 DE 10</div>
    <h1 style="font-size:92px">MARKETPLACE DE <em>MÁQUINAS PARADAS</em></h1>
    <p>Plataforma que conecta quem tem máquina ociosa a quem precisa alugar. Você não precisa ter nenhuma máquina.</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>Máquinas ficam paradas por semanas, e quem precisa busca em outra cidade.</p></div><div><small>COMO COMEÇAR</small><p>Cadastre os donos de máquinas da região e cobre uma comissão por locação fechada.</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` },
  { cls: 'shot', html: `<div class="kicker"><i></i>IDEIA 08 · EXEMPLO DE SOFTWARE</div>
    <h1 style="font-size:84px">A MÁQUINA PARADA <em>VIRA RENDA.</em></h1>
    <div class="grow"></div><div class="app"><div class="abar"><i></i><i></i><i></i><span>Máquinas disponíveis perto de você</span><em>EXEMPLO</em></div><div class="ain"><div class="mc on"><div><b>Retroescavadeira 4x4</b><span>12 km · livre de 08 a 15/12</span></div><div class="r"><b>R$ 1.400/dia</b><em>RESERVAR</em></div></div><div class="mc"><div><b>Caminhão basculante 12 m³</b><span>25 km · livre esta semana</span></div><div class="r"><b>R$ 1.100/dia</b><em>VER</em></div></div><div class="mc"><div><b>Rolo compactador</b><span>31 km · livre a partir de 10/12</span></div><div class="r"><b>R$ 950/dia</b><em>VER</em></div></div><div class="mc"><div><b>Betoneira 400 L</b><span>6 km · livre hoje</span></div><div class="r"><b>R$ 90/dia</b><em>VER</em></div></div></div></div><div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` },
  { html: `<div class="bignum">09</div><div class="kicker"><i></i>IDEIA 09 DE 10</div>
    <h1 style="font-size:104px">MARKETPLACE DE <em>MÃO DE OBRA</em></h1>
    <p>Encontra pedreiros, eletricistas e encanadores da região, com avaliações de quem já contratou.</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>Achar profissional bom no interior depende de indicação, e a agenda deles vive cheia ou vazia.</p></div><div><small>COMO COMEÇAR</small><p>Cadastre os profissionais da cidade e cobre das empresas por contratação.</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` },
  { cls: 'shot', html: `<div class="kicker"><i></i>IDEIA 09 · EXEMPLO DE SOFTWARE</div>
    <h1 style="font-size:84px">O PROFISSIONAL CERTO, <em>AVALIADO POR QUEM CONTRATOU.</em></h1>
    <div class="grow"></div><div class="app"><div class="abar"><i></i><i></i><i></i><span>Profissionais perto de você</span><em>EXEMPLO</em></div><div class="ain"><div class="mc on"><div><b>José · eletricista</b><span>★ 4,9 · 32 obras avaliadas</span></div><div class="r"><b>R$ 250/dia</b><em>CHAMAR</em></div></div><div class="mc"><div><b>Antônio · pedreiro</b><span>★ 4,8 · 57 obras avaliadas</span></div><div class="r"><b>R$ 200/dia</b><em>VER</em></div></div><div class="mc"><div><b>Carlos · encanador</b><span>★ 4,7 · 21 obras avaliadas</span></div><div class="r"><b>R$ 220/dia</b><em>VER</em></div></div><div class="mc"><div><b>Rafael · pintor</b><span>★ 4,9 · 40 obras avaliadas</span></div><div class="r"><b>R$ 180/dia</b><em>VER</em></div></div></div></div><div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` },
  { html: `<div class="bignum">10</div><div class="kicker"><i></i>IDEIA 10 DE 10</div>
    <h1 style="font-size:92px">GESTÃO DE <em>REGULARIZAÇÃO DE IMÓVEIS</em></h1>
    <p>Organiza documentos, prazos e etapas de cada processo de aprovação, habite-se e regularização.</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>Muitos imóveis no interior têm alguma pendência, e o processo se perde entre prefeitura e cartório.</p></div><div><small>COMO COMEÇAR</small><p>Venda para escritórios de engenharia e arquitetura que já fazem esse serviço.</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` },
  { cls: 'shot', html: `<div class="kicker"><i></i>IDEIA 10 · EXEMPLO DE SOFTWARE</div>
    <h1 style="font-size:84px">O PROCESSO INTEIRO <em>EM UM SÓ LUGAR.</em></h1>
    <div class="grow"></div><div class="app"><div class="abar"><i></i><i></i><i></i><span>Processo · Rua São João, 88</span><em>EXEMPLO</em></div><div class="ain"><div class="sp"><div class="ok"><i></i><b>Levantamento no local</b><span>Concluído</span></div><div class="ok"><i></i><b>Projeto arquitetônico</b><span>Concluído</span></div><div class="now"><i></i><b>Aprovação na prefeitura</b><span>Em análise</span></div><div class=""><i></i><b>Habite-se</b><span>Aguardando</span></div><div class=""><i></i><b>Averbação no cartório</b><span>Aguardando</span></div></div><div class="afoot"><span><i class="dot warn"></i>2 documentos pendentes</span><b class="btn">VER PRAZOS</b></div></div></div><div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` },
  { cls: 'end share', html: `<div class="kicker"><i></i>COMPARTILHE</div>
    <h1 style="font-size:104px;margin-bottom:28px">CONHECE ALGUÉM QUE TEM <em>EMPRESA DE OBRAS?</em></h1>
    <div class="dm"><div class="dmh"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M22 3 9.5 13.5M22 3l-7 18-5.5-7.5L2 9.5z"/></svg><span>Enviar para</span></div>
      <div class="dmr on"><i>JC</i><div><b>João · Construtora</b><small>tem empresa de obras</small></div><em>ENVIADO</em></div>
      <div class="dmr"><i>PE</i><div><b>Paulo · Engenheiro</b><small>faz orçamento e medição</small></div><em>ENVIAR</em></div>
      <div class="bub">Olha a ideia 07: ponto pelo celular e as diárias fechadas no fim da semana 👀</div></div>
    <div class="grow"></div>
    <div class="how"><div><b>1</b>Toque no <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M22 3 9.5 13.5M22 3l-7 18-5.5-7.5L2 9.5z"/></svg></div><div><b>2</b>Envie para ele</div><div><b>3</b>Comente a ideia favorita</div></div>
    <p class="sm" style="margin-top:22px">As ideias 01 a 05 estão na parte 1.</p>` },
],
};
let N = 0;

const G = '#c6ff2e';
const css = `
@font-face{font-family:Anton;src:url(data:font/woff2;base64,${b64('anton.woff2')})}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;overflow:hidden;position:relative;color:#fff;background:#040404;font-family:Inter,sans-serif}
.glow{position:absolute;inset:0;background:radial-gradient(760px 620px at 108% -6%,#c6ff2e24 0,transparent 62%),radial-gradient(700px 600px at -12% 108%,#c6ff2e12 0,transparent 60%)}
.grain{position:absolute;inset:0;opacity:.07;mix-blend-mode:screen}
.edge{position:absolute;left:0;top:0;bottom:0;width:6px;background:${G}}
main{position:absolute;inset:0;padding:58px 72px 54px 78px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;font-size:22px;font-weight:800;letter-spacing:5px;margin-bottom:58px}
.top i{width:12px;height:12px;border-radius:50%;background:${G};margin-right:16px;box-shadow:0 0 18px ${G}}
.top span{margin-left:auto;font-family:Anton;font-weight:400;font-size:30px;letter-spacing:2px;color:#fff}.top span s{text-decoration:none;color:#6d7278}
.body{flex:1;min-height:0;display:flex;flex-direction:column}
.grow{flex:1}
.kicker{display:flex;align-items:center;gap:18px;font-size:24px;font-weight:800;letter-spacing:5px;color:${G};margin-bottom:30px}
.kicker i{width:56px;height:3px;background:${G}}
h1{font-family:Anton;font-weight:400;text-transform:uppercase;line-height:1.03;font-size:130px;margin-bottom:36px;text-wrap:balance}
h1 em{font-style:normal;color:${G}}
h1 .over,h1 .under{display:block;font-size:76px;line-height:1.1}h1 .under{margin-top:6px}
h1 .hero{display:block;font-size:218px;line-height:1.04;white-space:nowrap;text-shadow:0 0 70px #c6ff2e40}
p{font-size:39px;line-height:1.32;letter-spacing:-.5px;color:#a9aeb5;font-weight:450}
p b{color:#fff;font-weight:650}p.sm{font-size:35px}
small{display:block;font-size:20px;font-weight:800;letter-spacing:4px;color:#6d7278}
.note{margin-top:30px}
.trio{display:grid;grid-template-columns:repeat(3,1fr);border-top:2px solid #ffffff24}
.trio div{padding:26px 0 0 30px;border-left:2px solid #ffffff24}.trio div:first-child{padding-left:0;border:0}
.trio b{display:block;font-family:Anton;font-weight:400;font-size:140px;line-height:1;color:${G}}
.trio span{font-size:26px;font-weight:800;letter-spacing:4px}
.range{margin-bottom:44px}.rl{display:flex;justify-content:space-between;font-family:Anton;font-size:44px;margin-bottom:14px}
.rl span:last-child{color:${G}}
.rb{height:10px;border-radius:5px;background:#ffffff1f;margin-bottom:16px}.rb i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#c6ff2e33,${G});box-shadow:0 0 24px #c6ff2e66}
.flow{display:flex;align-items:stretch;gap:10px}.flow u{text-decoration:none;align-self:center;color:${G};font-size:30px;font-weight:800}
.flow div{flex:1;border:2px solid #ffffff2b;border-radius:18px;padding:22px 16px 24px 20px}
.flow b{display:block;font-size:22px;font-weight:800;letter-spacing:3px;color:${G};margin-bottom:38px}
.flow span{font-family:Anton;font-size:31px;letter-spacing:.5px}
.flow .on{background:${G};border-color:${G};color:#040404}.flow .on b{color:#040404}
.conv{display:flex;align-items:center;gap:26px}.conv u{text-decoration:none;color:${G};font-size:54px;font-weight:800}
.conv .in{flex:1}.conv .in span{display:block;font-family:Anton;font-size:44px;padding:20px 0;border-top:2px solid #ffffff24}
.conv .in span:last-child{border-bottom:2px solid #ffffff24}
.outb{font-family:Anton;font-size:76px;color:#040404;background:${G};padding:66px 34px;border-radius:20px;box-shadow:0 0 60px #c6ff2e40}
.tl{border-left:4px solid #ffffff2b;margin-left:16px;padding-left:56px;display:flex;flex-direction:column;gap:58px}
.tl div{position:relative}.tl div:before{content:'';position:absolute;left:-76px;top:20px;width:32px;height:32px;border-radius:50%;background:#040404;border:4px solid #fff}
.tl .on:before{background:${G};border-color:${G};box-shadow:0 0 0 12px #c6ff2e2e,0 0 40px ${G}}
.tl b{display:block;font-family:Anton;font-weight:400;font-size:88px;line-height:1.05}.tl .on b{color:${G}}
.tl span{font-size:37px;color:#a9aeb5;letter-spacing:-.4px}.tl .on span{color:#fff}
.cta{font-family:Anton;font-size:78px;line-height:1.1;text-wrap:balance;color:#040404;background:${G};padding:38px 44px 42px;border-radius:22px;box-shadow:0 0 70px #c6ff2e40}
.cta span{display:block;font-family:Inter;font-size:24px;font-weight:800;letter-spacing:5px;margin-bottom:12px}
.bot{display:flex;align-items:center;gap:18px;margin-top:44px}
.bot img{width:60px;height:60px;border-radius:50%;object-fit:cover;border:2px solid ${G}}
.bot .n{font-size:24px;font-weight:800}.bot .a{font-size:21px;color:#a9aeb5}
.dots{margin-left:auto;display:flex;gap:7px;align-items:center}.dots i{width:22px;height:5px;border-radius:3px;background:#ffffff2b}.dots i.on{background:${G};width:44px}
.next{font-size:20px;font-weight:800;letter-spacing:3px;margin-left:18px}
.cover .bg{position:absolute;inset:0;background-size:cover;background-position:center top}
.cover .shade{position:absolute;inset:0;background:linear-gradient(180deg,#040404d9 0,#04040400 15%,#04040400 34%,#040404b8 46%,#040404f5 55%,#040404 70%)}
.cover .glow{display:none}
.who .pic{position:relative;height:420px;flex:none;margin:-14px 0 40px}
.facts{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:28px}.facts span{font-size:21px;font-weight:800;letter-spacing:2.5px;color:${G};border:2px solid #c6ff2e80;border-radius:999px;padding:10px 20px}
.who .pic div{position:absolute;inset:0;border-radius:6px;background-size:cover;background-position:center 9%}
.who .pic:before,.who .pic:after{content:'';position:absolute;width:64px;height:64px;border:5px solid ${G};z-index:1}
.who .pic:before{left:-14px;top:-16px;border-right:0;border-bottom:0}.who .pic:after{right:-14px;bottom:-16px;border-left:0;border-top:0}

.dense p{font-size:32px;line-height:1.34}.dense p+p{margin-top:18px}.tight p{font-size:29px}
p.punch{color:#fff;font-weight:700;border-left:5px solid ${G};padding-left:24px;margin-top:28px!important}
.cover .bg{background-position:center -36px;background-size:100% auto;background-repeat:no-repeat}
.cover .shade{background:linear-gradient(180deg,#040404cc 0,#04040400 13%,#04040400 31%,#040404c7 40%,#040404f7 47%,#040404 60%)}
.place{display:flex;align-items:center;gap:20px;font-family:Anton;font-size:64px;margin-top:40px;padding-top:30px;border-top:2px solid #ffffff24;white-space:nowrap}
.place i{width:22px;height:22px;border-radius:50%;background:${G};box-shadow:0 0 0 10px #c6ff2e2e,0 0 30px ${G};margin:0 8px}
.place span{margin-left:auto;font-family:Inter;font-size:19px;font-weight:800;letter-spacing:3px;color:#6d7278}
.dense .flow{margin-bottom:6px}.dense .flow span{font-size:29px}.dense .flow b{margin-bottom:26px;font-size:19px}
.cards3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.cards3 div{border:2px solid #ffffff2b;border-radius:18px;padding:20px 20px 22px}
.cards3 b{display:block;font-family:Anton;font-weight:400;font-size:34px;color:${G};margin-bottom:8px;white-space:nowrap}
.cards3 span{font-size:25px;line-height:1.25;color:#cfd3d8;display:block}
.dia{display:flex;flex-direction:column;align-items:stretch}
.dia u{text-decoration:none;text-align:center;color:${G};font-size:28px;font-weight:800;line-height:32px}
.dia .box{border:2px solid #ffffff38;border-radius:16px;padding:14px 26px 16px;display:flex;align-items:baseline;gap:22px}
.dia .box b{font-family:Anton;font-weight:400;font-size:40px;white-space:nowrap}.dia .box span{font-size:23px;color:#cfd3d8;line-height:1.25}
.dia .on{border-color:${G};box-shadow:0 0 40px #c6ff2e33 inset}.dia .on b{color:${G}}
.dia .out{background:${G};border-color:${G}}.dia .out b,.dia .out span{color:#040404}.dia .out span{font-weight:650}
.row3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.row3 div{border:2px dashed #c6ff2e99;border-radius:16px;padding:14px 0;text-align:center;font-family:Anton;font-size:36px;color:${G}}
.pipe{display:flex;flex-wrap:wrap;gap:12px}
.pipe span{font-family:Anton;font-size:44px;border:2px solid #ffffff2b;border-radius:14px;padding:12px 22px 14px;display:flex;align-items:center;gap:14px}
.pipe b{font-family:Inter;font-size:19px;font-weight:800;letter-spacing:2px;color:${G}}
.pipe .on{background:${G};border-color:${G};color:#040404}.pipe .on b{color:#040404}
.agents{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.agents div{border:2px solid #ffffff2b;border-radius:18px;padding:20px 20px 22px;font-family:Anton;font-size:36px;white-space:nowrap}
.agents b{display:block;font-family:Inter;font-size:18px;font-weight:800;letter-spacing:3px;color:${G};margin-bottom:22px}
.human{margin-top:14px;border:2px solid ${G};border-radius:18px;padding:16px;text-align:center;font-size:22px;font-weight:800;letter-spacing:4px;color:${G}}
.who.tight .pic{height:400px;margin-bottom:36px}.who.tight .pic div{background-position:center 5%}.who.tight p{font-size:31px}
.cta.end{font-size:132px;line-height:1.05}.cta.end span{font-size:19px;letter-spacing:3px;margin-bottom:10px}
.cta.end small{font-family:Inter;font-size:30px;font-weight:800;letter-spacing:0;color:#040404;margin-top:8px}

p+p{margin-top:22px}p.punch{font-size:44px;line-height:1.22;letter-spacing:-.8px}
.dia .box{flex-direction:column;align-items:flex-start;gap:4px;padding:20px 28px 22px}.dia .box b{font-size:46px}.dia .box span{font-size:26px}
.dia u{line-height:44px}.row3 div{padding:20px 0;font-size:40px}
.steps7{display:flex;flex-direction:column}.steps7 span{font-family:Anton;font-size:54px;line-height:1.28;color:#fff;padding-left:26px;border-left:4px solid #ffffff2b}
.steps7 .on{color:${G};border-color:${G}}
.agents div{padding:34px 22px;font-size:38px;text-align:left}
.who .pic{height:470px}.who .pic div{background-position:center 8%}
.cta.end{font-size:126px}

.logo{display:flex;align-items:center;gap:20px;margin-bottom:34px;color:#fff}
.logo>b{font-family:Inter;font-weight:900;font-size:92px;letter-spacing:-6px;font-style:italic;line-height:1;padding-right:6px}
.logo span{display:block;font-size:56px;font-weight:500;letter-spacing:-1px;line-height:1}
.logo small{display:flex;align-items:center;gap:12px;font-size:16px;font-weight:800;letter-spacing:6px;color:#cfd3d8;margin-top:8px}
.logo small:before,.logo small:after{content:'';flex:1;height:2px;background:#cfd3d8}
.ticks{list-style:none;padding:0;margin-top:26px}.ticks li{font-size:34px;line-height:1.25;padding:14px 0 14px 46px;position:relative;color:#fff;border-top:1px solid #ffffff1f}
.ticks li:before{content:'';position:absolute;left:4px;top:27px;width:16px;height:8px;border-left:4px solid ${G};border-bottom:4px solid ${G};transform:rotate(-45deg)}
.eco{display:grid;grid-template-columns:1fr 1.25fr;gap:16px}
.eco>div{border-radius:20px;padding:24px 26px 26px;border:2px solid #ffffff2b}
.eco small,.roi small{display:block;font-size:17px;font-weight:800;letter-spacing:2.5px;color:#a9aeb5;margin-bottom:10px;line-height:1.3}
.eco .l b{display:block;font-family:Anton;font-weight:400;font-size:76px;line-height:1.05}
.eco span{display:block;font-size:24px;color:#cfd3d8;margin-top:6px}.eco strong{color:${G}}
.eco .r{border-color:${G};background:#c6ff2e12}.eco .r small{color:${G}}
.eco .r b{display:block;font-family:Anton;font-weight:400;font-size:104px;line-height:1.02;color:${G};white-space:nowrap;text-shadow:0 0 50px #c6ff2e40}
.note{margin-top:18px;font-size:20px;letter-spacing:.3px;font-weight:600;line-height:1.4;color:#8a8f96}
.gains{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.gains div{border:2px solid #ffffff2b;border-radius:20px;padding:20px 26px;font-family:Anton;font-size:46px;display:flex;align-items:center;gap:18px}
.gains b{font-family:Anton;font-weight:400;font-size:64px;color:${G};width:34px}
.gains .on{background:${G};border-color:${G};color:#040404}.gains .on b{color:#040404}
.tab div{display:flex;justify-content:space-between;align-items:baseline;padding:11px 0;border-top:1px solid #ffffff24;font-size:32px}
.tab div:last-child{border-bottom:1px solid #ffffff24}.tab b{font-family:Anton;font-weight:400;font-size:44px;color:${G}}
.roi{display:flex;flex-direction:column;gap:6px}.roi u{text-decoration:none;color:${G};font-size:40px;font-weight:800;text-align:center;line-height:1.1}
.roi div{border:2px solid #ffffff2b;border-radius:20px;padding:22px 28px;display:flex;justify-content:space-between;align-items:center;gap:20px}
.roi div small{margin:0}.roi b{font-family:Anton;font-weight:400;font-size:74px;line-height:1.05;white-space:nowrap}
.roi .on{background:${G};border-color:${G}}.roi .on small,.roi .on b{color:#040404}
.end .cta{font-size:72px;padding:30px 40px 34px}.end .cta small{display:block;font-family:Inter;font-size:28px;letter-spacing:0;line-height:1.3;font-weight:700;color:#040404;margin-top:10px}

.body{position:relative}
.bignum{position:absolute;right:-6px;top:-66px;font-family:Anton;font-size:400px;line-height:1;color:transparent;-webkit-text-stroke:3px #c6ff2e24;z-index:0;pointer-events:none}
.bignum.cover10{font-size:900px;top:-150px;right:-40px;-webkit-text-stroke:4px #c6ff2e30}
.body>*{position:relative;z-index:1}.body>.bignum{position:absolute;z-index:0}
.facts2{display:flex;flex-direction:column;gap:14px}
.facts2 div{border:2px solid #ffffff2b;border-radius:20px;padding:22px 28px 24px;background:#04040499}
.facts2 div:last-child{border-color:${G};background:#0d1203}
.facts2 small{display:block;font-size:20px;font-weight:800;letter-spacing:3px;color:${G};margin-bottom:8px}
.facts2 p{font-size:35px;line-height:1.3;color:#fff;font-weight:550}
.inv{margin-top:16px;display:flex;align-items:center;justify-content:space-between;font-size:18px;font-weight:800;letter-spacing:3px;color:#8a8f96}
.inv b{font-family:Anton;font-weight:400;font-size:34px;letter-spacing:1px;color:#040404;background:${G};border-radius:999px;padding:6px 24px 8px}

.app{border:2px solid #ffffff26;border-radius:24px;background:#0b0d10;overflow:hidden;box-shadow:0 30px 80px #000a,0 0 0 1px #c6ff2e14}
.abar{display:flex;align-items:center;gap:10px;padding:18px 24px;border-bottom:1px solid #ffffff1a;background:#111418}
.abar i{width:13px;height:13px;border-radius:50%;background:#ffffff26}.abar i:first-child{background:#c6ff2e}
.abar span{margin-left:10px;font-size:24px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.abar em{margin-left:auto;font-style:normal;font-size:15px;font-weight:800;letter-spacing:2.5px;color:#040404;background:#c6ff2e;border-radius:999px;padding:5px 12px}
.ain{padding:22px 24px 24px;display:flex;flex-direction:column;gap:18px}
.tb{font-size:24px}.tb .th,.tb .tr{display:grid;grid-template-columns:1.9fr 1fr 1fr 1fr;align-items:center;gap:8px}
.tb.two .th,.tb.two .tr{grid-template-columns:1.6fr 1fr}
.tb .th{font-size:15px;font-weight:800;letter-spacing:2px;color:#8a8f96;padding:0 12px 10px}
.tb .tr{padding:13px 12px;border-top:1px solid #ffffff14;color:#cfd3d8}
.tb .tr span:not(:first-child){text-align:right;font-variant-numeric:tabular-nums}.tb .th span:not(:first-child){text-align:right}
.tb .tr span:first-child{color:#fff;font-weight:600}
.tb .best{color:#040404!important;background:#c6ff2e;border-radius:8px;padding:4px 8px;font-weight:800;justify-self:end}
.afoot{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:16px;border-top:1px solid #ffffff1a;font-size:22px;color:#cfd3d8}
.afoot .dot{display:inline-block;width:12px;height:12px;border-radius:50%;background:#c6ff2e;margin-right:10px}
.btn{font-family:Anton;font-weight:400;font-size:26px;color:#040404;background:#c6ff2e;border-radius:12px;padding:10px 20px;white-space:nowrap}
.afoot .big{font-family:Anton;font-weight:400;font-size:52px;color:#c6ff2e;white-space:nowrap}
.file{display:flex;align-items:center;gap:16px;border:2px dashed #c6ff2e66;border-radius:14px;padding:14px 18px;font-size:24px}
.file i{font-style:normal;font-size:16px;font-weight:800;color:#040404;background:#fff;border-radius:6px;padding:6px 8px}
.file em{margin-left:auto;font-style:normal;font-size:15px;font-weight:800;letter-spacing:2px;color:#c6ff2e}
.gantt{display:flex;flex-direction:column;gap:9px}.gantt div{display:grid;grid-template-columns:170px 1fr;align-items:center;font-size:20px;color:#a9aeb5}
.gantt i{display:block;height:16px;border-radius:8px;background:linear-gradient(90deg,#c6ff2e88,#c6ff2e)}
.mc{display:flex;justify-content:space-between;align-items:center;gap:16px;border:1px solid #ffffff1f;border-radius:16px;padding:18px 20px}
.mc b{display:block;font-size:27px;color:#fff}.mc span{font-size:20px;color:#8a8f96}
.mc .r{text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:8px}.mc .r b{font-family:Anton;font-weight:400;font-size:32px;color:#c6ff2e;white-space:nowrap}
.mc .r em{font-style:normal;font-size:15px;font-weight:800;letter-spacing:2px;border:2px solid #ffffff38;border-radius:999px;padding:4px 14px;color:#cfd3d8}
.mc.on{border-color:#c6ff2e}.mc.on .r em{background:#c6ff2e;border-color:#c6ff2e;color:#040404}
.map{width:100%;height:auto;border-radius:14px;display:block}
.kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:12px}
.kp div{border:1px solid #ffffff1f;border-radius:14px;padding:16px 18px}
.kp small{display:block;font-size:15px;font-weight:800;letter-spacing:2px;color:#8a8f96;margin-bottom:6px}
.kp b{font-family:Anton;font-weight:400;font-size:44px;color:#fff;white-space:nowrap}
.plan{display:grid;grid-template-areas:"a b c" "d d e";grid-template-columns:1fr 1fr 1fr;grid-template-rows:150px 150px;gap:10px}
.plan div{border:2px solid #ffffff38;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:Anton;font-size:28px;color:#cfd3d8;background:#ffffff08}
.plan .on{border-color:#c6ff2e;color:#c6ff2e;background:#c6ff2e12}.plan .add{border-style:dashed;color:#8a8f96}
.ck div{display:flex;justify-content:space-between;align-items:center;padding:15px 6px;border-top:1px solid #ffffff14;font-size:26px;color:#fff}
.ck div:first-child{border-top:0}
.ck em{font-style:normal;font-size:16px;font-weight:800;letter-spacing:2px;border-radius:999px;padding:6px 14px}
.ck .ok{background:#c6ff2e;color:#040404}.ck .a{background:#ffb02e;color:#040404}.ck .w{border:2px solid #ffffff4d;color:#cfd3d8}
.pg{display:flex;flex-direction:column;gap:22px}.pt{display:flex;justify-content:space-between;align-items:baseline}
.pt b{font-size:28px;color:#fff}.pt span{font-family:Anton;font-size:40px;color:#c6ff2e}
.pg small{display:block;font-size:21px;font-weight:500;letter-spacing:0;color:#8a8f96;margin:2px 0 10px}
.pb{height:14px;border-radius:7px;background:#ffffff1a}.pb i{display:block;height:100%;border-radius:7px;background:#c6ff2e}
.sp{display:flex;flex-direction:column}
.sp div{display:grid;grid-template-columns:44px 1fr auto;align-items:center;padding:16px 4px;border-top:1px solid #ffffff14;font-size:26px}
.sp div:first-child{border-top:0}
.sp i{width:24px;height:24px;border-radius:50%;border:3px solid #ffffff4d}
.sp b{color:#cfd3d8;font-weight:600}.sp span{font-size:18px;font-weight:800;letter-spacing:1.5px;color:#8a8f96;text-transform:uppercase}
.sp .ok i{background:#c6ff2e;border-color:#c6ff2e}.sp .ok b{color:#fff}
.sp .now i{border-color:#ffb02e;box-shadow:0 0 0 6px #ffb02e33}.sp .now span{color:#ffb02e}.sp .now b{color:#fff}
.shot .note{text-align:center}
.sum{border:2px solid #c6ff2e;border-radius:16px;padding:16px 20px;background:#c6ff2e10}
.sum small{display:block;font-size:15px;font-weight:800;letter-spacing:2.5px;color:#c6ff2e;margin-bottom:6px}
.sum p{font-size:24px;line-height:1.35;color:#fff}
.tb.three .th,.tb.three .tr{grid-template-columns:1.5fr 1fr 1fr}
.tb .over{color:#ffb02e!important;font-weight:800}
.afoot .dot.warn{background:#ffb02e}
.tlx div{display:grid;grid-template-columns:90px 1fr auto;gap:14px;align-items:center;padding:16px 4px;border-top:1px solid #ffffff14;font-size:24px}
.tlx div:first-child{border-top:0}.tlx b{font-family:Anton;font-weight:400;font-size:28px;color:#c6ff2e}.tlx span{color:#fff}
.share .dm{border:2px solid #ffffff26;border-radius:24px;background:#0b0d10;padding:22px 24px 26px;display:flex;flex-direction:column;gap:14px}
.dmh{display:flex;align-items:center;gap:14px;color:#c6ff2e;font-size:24px;font-weight:800;letter-spacing:2px;text-transform:uppercase;padding-bottom:6px}
.dmr{display:flex;align-items:center;gap:18px;padding:12px 4px;border-top:1px solid #ffffff14}
.dmr i{font-style:normal;width:62px;height:62px;border-radius:50%;background:#1d2228;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;color:#cfd3d8;flex:none}
.dmr b{display:block;font-size:28px;color:#fff}.dmr small{display:block;font-size:21px;font-weight:500;letter-spacing:0;color:#8a8f96}
.dmr em{margin-left:auto;font-style:normal;font-family:Anton;font-size:24px;border:2px solid #ffffff38;border-radius:12px;padding:8px 18px;color:#cfd3d8}
.dmr.on i{background:#c6ff2e;color:#040404}.dmr.on em{background:#c6ff2e;border-color:#c6ff2e;color:#040404}
.bub{align-self:flex-end;max-width:84%;background:#c6ff2e;color:#040404;font-size:27px;font-weight:650;line-height:1.3;border-radius:24px 24px 6px 24px;padding:18px 24px;margin-top:6px}
.how{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.how div{display:flex;align-items:center;gap:12px;border:2px solid #ffffff2b;border-radius:18px;padding:18px 16px;font-family:Anton;font-size:30px;line-height:1.1;color:#fff}
.how div:last-child{background:#c6ff2e;border-color:#c6ff2e;color:#040404}
.how b{font-family:Inter;font-size:18px;font-weight:800;width:34px;height:34px;border-radius:50%;border:2px solid currentColor;display:flex;align-items:center;justify-content:center;flex:none}
.how svg{width:30px;height:30px;vertical-align:middle}
.tlx em{font-style:normal;font-size:15px;font-weight:800;letter-spacing:2px;color:#cfd3d8;border:2px solid #ffffff38;border-radius:999px;padding:4px 12px;white-space:nowrap}
`;
const grain = `<svg class="grain" width="1080" height="1350"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;

const page_html = (s, i) => `<!doctype html><meta charset="utf-8"><style>${css}</style><body class="${s.cls || ''}">
${s.pre || ''}<div class="glow"></div>${grain}<div class="edge"></div><main>
<div class="top"><i></i>V4 FÁBRICAGOV<span>${String(i + 1).padStart(2, '0')}<s> / ${String(N).padStart(2, '0')}</s></span></div>
<div class="body">${s.html}</div>
<div class="bot"><img src="${AVATAR}"><div><div class="n">${NOME}</div><div class="a">${ARROBA}</div></div>
${i < N - 1 ? '<span class="next" style="margin-left:auto">ARRASTE →</span>' : ''}</div></main>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
for (const [no, slides] of Object.entries(PARTS)) {
  const out = path.join(outBase, `parte-${no}`);
  fs.mkdirSync(out, { recursive: true });
  N = slides.length;
  for (const [i, s] of slides.entries()) {
    await page.setContent(page_html(s, i));
    await page.evaluate(() => document.fonts.ready);
    const over = await page.evaluate(() => { const b = document.querySelector('.body'); return [b.scrollHeight - b.clientHeight, b.scrollWidth - b.clientWidth]; });
    if (over[0] > 1) console.warn('overflow parte', no, 'slide', i + 1, over);
    await page.screenshot({ path: path.join(out, `${String(i + 1).padStart(2, '0')}.png`) });
  }
}
await browser.close();
