import re
s=open('render-v6.mjs',encoding='utf8').read()
a=s.index('const slides = ['); b=s.index("const G = ")

def kick(t): return f'<div class="kicker"><i></i>{t}</div>'
def app(title, inner): return f'<div class="app"><div class="abar"><i></i><i></i><i></i><span>{title}</span><em>EXEMPLO</em></div><div class="ain">{inner}</div></div>'
def tb(head, rows, cls=''):
    h=''.join(f'<span>{x}</span>' for x in head)
    r=''.join('<div class="tr">'+''.join(f'<span class="{"best" if c.endswith("*") else "over" if c.endswith("!") else ""}">{c.rstrip("*!")}</span>' for c in row)+'</div>' for row in rows)
    return f'<div class="tb {cls}"><div class="th">{h}</div>{r}</div>'
def kpis(items): return '<div class="kp">'+''.join(f'<div><small>{a}</small><b>{b}</b></div>' for a,b in items)+'</div>'
def prog(items): return '<div class="pg">'+''.join(f'<div><div class="pt"><b>{a}</b><span>{c}%</span></div><small>{b}</small><div class="pb"><i style="width:{c}%"></i></div></div>' for a,b,c in items)+'</div>'
def chk(items): return '<div class="ck">'+''.join(f'<div><span>{a}</span><em class="{c}">{b}</em></div>' for a,b,c in items)+'</div>'

M={}
def mcard2(n,d,p,tag,on=False): return f'<div class="mc{" on" if on else ""}"><div><b>{n}</b><span>{d}</span></div><div class="r"><b>{p}</b><em>{tag}</em></div></div>'
M[1]=app('Cotação · Edital 014/2026 · Pavimentação', tb(['ITEM','FORN. A','FORN. B','FORN. C'],[
 ['Cimento CP II (saco)','38,90','36,50*','39,20'],['Areia média (m³)','120,00*','135,00','128,00'],
 ['Brita 1 (m³)','145,00','139,00*','150,00'],['Bloco de concreto','3,10','3,25','2,95*'],['Aço CA-50 10 mm','52,00*','54,90','53,40']],'q')
 +'<div class="afoot"><span><i class="dot"></i>Menor preço de cada item selecionado</span><b class="btn">MONTAR PROPOSTA</b></div>')
M[2]=app('Editais encontrados · 3 novos', mcard2('Pavimentação de vias','Município A · abertura em 18/12','R$ 1,2 mi','ABERTO',True)
 +'<div class="sum"><small>RESUMO DA IA</small><p>Pavimentação de 2,4 km de vias em 6 meses. Exige atestado de obra de pavimentação e registro no CREA.</p></div>'
 +mcard2('Reforma de escola','Município B · abertura em 22/12','R$ 380 mil','ABERTO')+mcard2('Drenagem pluvial','Município C · abertura em 09/01','R$ 640 mil','NOVO'))
M[3]=app('Orçamento · Casa térrea 98 m²', '<div class="file"><i>PDF</i><span>planta-baixa.pdf</span><em>LIDA PELA IA</em></div>'
 +tb(['QUANTITATIVO','QTD.'],[['Concreto','18 m³'],['Aço','1,2 t'],['Alvenaria','310 m²'],['Cobertura','120 m²']],'two')
 +'<div class="gantt"><div><span>Fundação</span><i style="margin-left:0;width:22%"></i></div><div><span>Estrutura</span><i style="margin-left:18%;width:30%"></i></div><div><span>Alvenaria</span><i style="margin-left:40%;width:30%"></i></div><div><span>Acabamento</span><i style="margin-left:64%;width:36%"></i></div></div>'
 +'<div class="afoot"><span>Custo estimado (ref. SINAPI)</span><b class="big">R$ 287 MIL</b></div>')
M[4]=app('Obra · Creche municipal', kpis([('PREVISTO','R$ 480 mil'),('REALIZADO','R$ 312 mil'),('EXECUTADO','61%')])
 +tb(['ETAPA','PREVISTO','REALIZADO'],[['Fundação','R$ 62 mil','R$ 58 mil*'],['Estrutura','R$ 140 mil','R$ 151 mil!'],['Alvenaria','R$ 96 mil','R$ 103 mil!']],'three')
 +'<div class="afoot"><span><i class="dot warn"></i>2 etapas acima do previsto</span><b class="btn">GERAR MEDIÇÃO</b></div>')
M[5]=app('Diário de obra · Hoje, 14/12', '<div class="tlx">'
 +''.join(f'<div><b>{h}</b><span>{t}</span><em>{g}</em></div>' for h,t,g in [('07:40','Equipe no local: 6 pessoas','PONTO'),('09:10','Clima: sol, sem chuva','CLIMA'),('10:15','Concretagem da laje do bloco B','3 FOTOS'),('15:30','"Faltou brita, entrega remarcada para amanhã"','ÁUDIO')])
 +'</div><div class="afoot"><span><i class="dot"></i>Relatório do dia montado pela IA</span><b class="btn">BAIXAR PDF</b></div>')
def st(items): return '<div class="sp">'+''.join(f'<div class="{c}"><i></i><b>{a}</b><span>{b}</span></div>' for a,b,c in items)+'</div>'
M[6]=app('Minha obra · Casa da família Souza', st([('Fundação','Concluída','ok'),('Estrutura','Concluída','ok'),('Alvenaria','Em andamento','now'),('Cobertura','Próxima',''),('Acabamento','Próxima','')])
 +kpis([('PARCELAS PAGAS','3 de 6'),('PRÓXIMA','20/12'),('FOTOS NOVAS','12')]))
M[7]=app('Equipe · Semana 08 a 12/12', tb(['NOME','DIAS','A RECEBER'],[['João · pedreiro','5','R$ 900'],['Marcos · servente','5','R$ 600'],['Pedro · servente','4','R$ 480'],['Elétrica · empreita','—','R$ 2.300']],'three')
 +'<div class="afoot"><span>Ponto por foto e localização</span><b class="big">R$ 4.280</b></div>')
M[8]=app('Máquinas disponíveis perto de você', mcard2('Retroescavadeira 4x4','12 km · livre de 08 a 15/12','R$ 1.400/dia','RESERVAR',True)
 +mcard2('Caminhão basculante 12 m³','25 km · livre esta semana','R$ 1.100/dia','VER')+mcard2('Rolo compactador','31 km · livre a partir de 10/12','R$ 950/dia','VER')+mcard2('Betoneira 400 L','6 km · livre hoje','R$ 90/dia','VER'))
M[9]=app('Profissionais perto de você', mcard2('José · eletricista','★ 4,9 · 32 obras avaliadas','R$ 250/dia','CHAMAR',True)
 +mcard2('Antônio · pedreiro','★ 4,8 · 57 obras avaliadas','R$ 200/dia','VER')+mcard2('Carlos · encanador','★ 4,7 · 21 obras avaliadas','R$ 220/dia','VER')+mcard2('Rafael · pintor','★ 4,9 · 40 obras avaliadas','R$ 180/dia','VER'))
M[10]=app('Processo · Rua São João, 88', st([('Levantamento no local','Concluído','ok'),('Projeto arquitetônico','Concluído','ok'),('Aprovação na prefeitura','Em análise','now'),('Habite-se','Aguardando',''),('Averbação no cartório','Aguardando','')])
 +'<div class="afoot"><span><i class="dot warn"></i>2 documentos pendentes</span><b class="btn">VER PRAZOS</b></div>')

ideas=[
("LICITAÇÕES DE OBRAS","COM INTELIGÊNCIA","Tem empresa de obras? Em vez de você rodar atrás de fornecedores, eles cadastram os preços e você escolhe o melhor.","Montar uma proposta exige cotar dezenas de itens. Quem cota mais rápido e mais barato chega na frente.","Cadastre os fornecedores com quem você já compra e mande a lista do próximo edital.","OS FORNECEDORES LANÇAM O PREÇO.","VOCÊ ESCOLHE O MELHOR."),
("RADAR DE","EDITAIS DE OBRAS","Encontra os editais de obras da região, e a IA resume o objeto, o prazo e as exigências de cada um.","Cada prefeitura publica em um lugar, e a pequena construtora perde edital por não ver a tempo.","Escolha as cidades onde sua empresa atua e receba os alertas pelo WhatsApp.","O EDITAL CHEGA.","A IA JÁ RESUMIU."),
("ORÇAMENTO DE OBRAS","COM IA","Transforma plantas e projetos em orçamento completo, com quantitativos e cronograma, em horas e não em semanas.","Pequenas construtoras e prefeituras raramente têm orçamentista próprio.","Na próxima obra, envie a planta e compare com o orçamento que sua empresa faria à mão.","ENVIE A PLANTA.","RECEBA O ORÇAMENTO."),
("MEDIÇÃO E","CONTROLE FINANCEIRO","Compara o previsto com o realizado em cada etapa e gera as medições da obra para o contratante.","Muita obra dá prejuízo, e a empresa só descobre no fim.","Comece pela planilha de medição que sua empresa já usa e automatize o que hoje é feito à mão.","PREVISTO × REALIZADO,","TODO DIA."),
("DIÁRIO DE OBRA","COM IA","O encarregado manda fotos e áudios pelo celular, e a IA monta o diário de obra e o relatório do dia.","O diário é cobrado em obra pública e quase sempre é preenchido no improviso.","Comece por uma obra: o encarregado manda fotos e áudios pelo WhatsApp.","FOTO E ÁUDIO ENTRAM.","O RELATÓRIO SAI PRONTO."),
("PORTAL DO CLIENTE","DA OBRA","O dono da obra acompanha etapas, fotos e pagamentos pelo celular, sem precisar ligar.","Cliente bem informado confia mais, paga em dia e indica a construtora.","Ofereça o portal como diferencial nos orçamentos da sua própria empresa.","O CLIENTE ACOMPANHA","SEM PRECISAR LIGAR."),
("GESTÃO DE EQUIPES","E DIÁRIAS","Ponto pelo celular, controle de diárias e pagamento de pedreiros, serventes e empreiteiros.","No interior quase tudo é diária anotada em caderno, e o erro aparece no pagamento.","Comece com o ponto por foto e localização e o fechamento semanal.","QUEM TRABALHOU,","QUANTO RECEBE."),
("MARKETPLACE DE","MÁQUINAS PARADAS","Plataforma que conecta quem tem máquina ociosa a quem precisa alugar. Você não precisa ter nenhuma máquina.","Máquinas ficam paradas por semanas, e quem precisa busca em outra cidade.","Cadastre os donos de máquinas da região e cobre uma comissão por locação fechada.","A MÁQUINA PARADA","VIRA RENDA."),
("MARKETPLACE DE","MÃO DE OBRA","Encontra pedreiros, eletricistas e encanadores da região, com avaliações de quem já contratou.","Achar profissional bom no interior depende de indicação, e a agenda deles vive cheia ou vazia.","Cadastre os profissionais da cidade e cobre das empresas por contratação.","O PROFISSIONAL CERTO,","AVALIADO POR QUEM CONTRATOU."),
("GESTÃO DE","REGULARIZAÇÃO DE IMÓVEIS","Organiza documentos, prazos e etapas de cada processo de aprovação, habite-se e regularização.","Muitos imóveis no interior têm alguma pendência, e o processo se perde entre prefeitura e cartório.","Venda para escritórios de engenharia e arquitetura que já fazem esse serviço.","O PROCESSO INTEIRO","EM UM SÓ LUGAR."),
]
def pair(n,t,em,oq,pq,cc,h2a,h2b):
    p1=f'''  {{ html: `<div class="bignum">{n:02d}</div>{kick(f"IDEIA {n:02d} DE 05")}
    <h1 style="font-size:{104 if len(t+em)<26 else 92}px">{t} <em>{em}</em></h1>
    <p>{oq}</p>
    <div class="grow"></div>
    <div class="facts2"><div><small>POR QUE FUNCIONA NO INTERIOR</small><p>{pq}</p></div><div><small>COMO COMEÇAR</small><p>{cc}</p></div></div>
    <div class="inv">PRECISA DE MÁQUINA OU EQUIPAMENTO? <b>NÃO</b></div>` }},
'''
    p2=f'''  {{ cls: 'shot', html: `{kick(f"IDEIA {n:02d} · EXEMPLO DE SOFTWARE")}
    <h1 style="font-size:84px">{h2a} <em>{h2b}</em></h1>
    <div class="grow"></div>{M[n]}<div class="grow"></div>
    <small class="note">Tela ilustrativa, com dados fictícios.</small>` }},
'''
    return p1+p2+page3(n)

STEPS={
1:("DO EDITAL À PROPOSTA","EM 4 PASSOS.",["Você cadastra o edital e a lista de materiais.","Os fornecedores da região recebem e lançam os preços.","O sistema marca o menor preço de cada item.","Você monta a proposta e envia."],"Proposta montada mais rápido, com o menor preço de cada item."),
2:("VOCÊ NÃO PROCURA MAIS.","O EDITAL TE ACHA.",["Você escolhe as cidades e o tipo de obra.","O sistema vigia os portais das prefeituras todo dia.","A IA lê o edital e resume prazos e exigências.","O alerta chega no seu WhatsApp."],"Nenhum edital da região passa sem você ver."),
3:("DA PLANTA AO ORÇAMENTO","EM 4 PASSOS.",["Você envia a planta em PDF.","A IA levanta os quantitativos.","O sistema aplica os preços do SINAPI.","Você revisa e entrega com cronograma."],"Orçamento em horas, sem depender de orçamentista."),
4:("O PREJUÍZO APARECE","ANTES DO FIM DA OBRA.",["Você cadastra o orçamento previsto da obra.","Lança as compras e os serviços executados.","O sistema mostra o que passou do previsto.","A medição sai pronta para o contratante."],"Você vê o prejuízo enquanto ainda dá para corrigir."),
5:("O ENCARREGADO FALA.","O DIÁRIO SE ESCREVE.",["O encarregado manda fotos e áudios no WhatsApp.","A IA transcreve e organiza por etapa.","O diário do dia é montado sozinho.","O PDF vai para o cliente ou para o fiscal."],"Diário em dia, sem ninguém preencher nada à mão."),
}
def page3(n):
    a,b,steps,bill=STEPS[n]
    li=''.join(f'<div><b>{i:02d}</b><span>{t}</span></div>' for i,t in enumerate(steps,1))
    return f"""  {{ html: `{kick(f"IDEIA {n:02d} · COMO FUNCIONA")}
    <h1 style="font-size:{96 if len(a+b)<36 else 84}px">{a} <em>{b}</em></h1>
    <div class="grow"></div>
    <div class="stp">{li}</div>
    <div class="grow"></div>
    <div class="bill"><small>O QUE SUA EMPRESA GANHA</small><p>{bill}</p></div>` }},
"""
def part(no, rng, end):
    body=''.join(pair(i+1,*ideas[i]) for i in rng)
    cover=f'''  {{ html: `<div class="bignum cover10">10</div><div class="grow"></div>{kick(f"PARTE {no} DE 2 · OBRAS E ENGENHARIA")}
    <h1><em class="hero" style="font-size:250px;line-height:1">10 IDEIAS</em><span class="under" style="font-size:88px;line-height:1.05">DE SOFTWARE PARA EMPRESAS DE OBRAS E ENGENHARIA <em>NO INTERIOR.</em></span></h1>
    <p class="punch">{"Ideias 01 a 05. Nenhuma precisa de máquina ou equipamento: só software." if no==1 else "Ideias 06 a 10. Nenhuma precisa de máquina ou equipamento: só software."}</p>` }},
'''
    return f'{no}: [\n{cover}{body}{end}],\n'
def single(end):
    body=''.join(pair(i+1,*ideas[i]) for i in range(5))
    cover=f"""  {{ html: `<div class="bignum cover10">5</div><div class="grow"></div>{kick("OBRAS E ENGENHARIA")}
    <h1><em class="hero" style="font-size:250px;line-height:1">5 IDEIAS</em><span class="under" style="font-size:88px;line-height:1.05">DE SOFTWARE PARA EMPRESAS DE OBRAS E ENGENHARIA <em>NO INTERIOR.</em></span></h1>
    <p class="punch">Para a sua empresa usar no dia a dia. Cada uma em 3 páginas: a ideia, a tela e como funciona.</p>` }},
"""
    return f"unico: [\n{cover}{body}{end}],\n"

MAQ=[
("CONTROLE DE HORAS","E USO","O operador registra pelo celular quando liga e desliga a máquina, em qual obra está e tira foto do horímetro.",
 ["O operador abre o app e escolhe a máquina e a obra.","Tira foto do horímetro no início e no fim do dia.","O sistema soma as horas de cada máquina, por obra."],
 "Você sabe quanto cada máquina trabalhou e em qual obra, sem caderno."),
("MANUTENÇÃO PREVENTIVA","NO PRAZO CERTO","Avisa a hora de trocar óleo, filtros e fazer revisão, de acordo com as horas que cada máquina já trabalhou.",
 ["Você cadastra o plano de manutenção de cada máquina.","As horas do dia atualizam o contador automaticamente.","O alerta chega antes da revisão vencer."],
 "Menos máquina quebrada no meio da obra e menos conserto caro."),
("CONTROLE DE","COMBUSTÍVEL","Cada abastecimento é registrado com foto da bomba e dos litros, e o sistema compara com as horas trabalhadas.",
 ["O operador registra o abastecimento com foto.","O sistema calcula os litros por hora de cada máquina.","Consumo fora do normal gera alerta para você."],
 "Você descobre desperdício e desvio de combustível."),
("AGENDA E DISTRIBUIÇÃO","DAS MÁQUINAS","Mostra onde está cada máquina, em qual obra, até quando, e quem pediu a próxima.",
 ["Cada obra pede a máquina pelo sistema.","Você vê a agenda de todas as máquinas em uma tela.","O operador confirma a chegada pela localização do celular."],
 "Nenhuma máquina parada em um lugar enquanto falta em outro."),
("CUSTO REAL","POR MÁQUINA","Junta horas, combustível, manutenção e operador para mostrar quanto cada máquina custa por hora.",
 ["O sistema reúne todos os gastos de cada máquina.","Divide pelas horas trabalhadas no mês.","Compara as máquinas entre si e com o aluguel."],
 "Você decide com números se vale manter, vender ou alugar."),
]
def maq_page(n,t,em,oq,steps,gain):
    li=''.join(f'<div><b>{i:02d}</b><span>{x}</span></div>' for i,x in enumerate(steps,1))
    return f"""  {{ html: `<div class="bignum">{n:02d}</div>{kick(f"IDEIA {n:02d} DE 05")}
    <h1 style="font-size:{100 if len(t+em)<28 else 88}px">{t} <em>{em}</em></h1>
    <p>{oq}</p>
    <div class="grow"></div>
    <small class="lbl">COMO FUNCIONA</small>
    <div class="stp sm">{li}</div>
    <div class="bill"><small>O QUE VOCÊ GANHA</small><p>{gain}</p></div>` }},
"""
def machines(end):
    body=''.join(maq_page(i+1,*MAQ[i]) for i in range(5))
    cover=f"""  {{ html: `<div class="bignum cover10">5</div><div class="grow"></div>{kick("MÁQUINAS E EQUIPAMENTOS")}
    <h1><em class="hero" style="font-size:250px;line-height:1">5 IDEIAS</em><span class="under" style="font-size:88px;line-height:1.05">DE SOFTWARE PARA VOCÊ QUE <em>ADMINISTRA MÁQUINAS.</em></span></h1>
    <p class="punch">Retroescavadeiras, caminhões, motoniveladoras. Tudo pelo celular, sem rastreador nem equipamento extra.</p>` }},
"""
    return f"unico: [\n{cover}{body}{end}],\n"
def story(end):
    K=kick
    sl=[]
    sl.append("""  { cls: 'cover', pre: `<div class="bg" style="background-image:url(${FOTO})"></div><div class="shade"></div>`,
    html: `<div class="grow"></div>"""+K("A MINHA HISTÓRIA")+"""
    <h1 style="font-size:112px;margin-bottom:26px">MEU NOME É <em>ARTHUR MIGUEL.</em></h1>
    <p class="punch">Do interior de Minas para contratos públicos pelo Brasil. Essa é a minha história.</p>` },
""")
    sl.append("""  { html: `<div class="bignum cover10" style="font-size:520px;top:-60px">2012</div>"""+K("ONDE TUDO COMEÇOU")+"""
    <h1 style="font-size:128px">NASCI EM DIAMANTINA, <em>EM 2012.</em></h1>
    <div class="grow"></div>
    <p>No interior de Minas Gerais, longe dos grandes centros de tecnologia.</p>
    <p class="punch">Mas foi daqui que tudo começou.</p>` },
""")
    code = """<div class="app"><div class="abar"><i></i><i></i><i></i><span>Primeiro.java</span></div><div class="ain"><pre class="code"><b>public class</b> <u>Arthur</u> {
  <b>public static void</b> <u>main</u>(String[] args) {
    <i>// pandemia: o mundo parou</i>
    System.out.println(<s>"Vou aprender a programar."</s>);
  }
}</pre></div></div>"""
    sl.append("""  { html: `"""+K("A PANDEMIA")+"""
    <h1 style="font-size:116px">ENQUANTO O MUNDO PARAVA, <em>EU APRENDIA A PROGRAMAR.</em></h1>
    <div class="grow"></div>"""+code+"""<div class="grow"></div>
    <p>Durante a pandemia, aprendi a programar sites em Java.</p>` },
""")
    sl.append("""  { html: `"""+K("O CAMINHO")+"""
    <h1 style="font-size:134px">MUITOS ME CHAMARAM DE <em>DOIDO.</em></h1>
    <div class="grow"></div>
    <p>Um menino do interior querendo construir tecnologia? Pouca gente acreditou.</p>
    <p class="punch">Mas com a minha família, Deus e Nossa Senhora, eu ignorei e fui em frente.</p>` },
""")
    sl.append("""  { cls: 'who', html: `<div class="pic"><div style="background-image:url(${FOTO})"></div></div>"""+K("QUEM EU SOU HOJE")+"""
    <h1 style="font-size:84px;margin-bottom:24px">UM DOS EMPREENDEDORES DE TECNOLOGIA <em>MAIS JOVENS DO INTERIOR.</em></h1>
    <p class="sm">Gerente de tecnologia do Grupo Digitalgov. Na <b>V4 fábricagov</b>, desenvolvemos software para o setor público.</p>` },
""")
    sl.append("""  { html: `"""+K("O ENCONTRO")+"""
    <h1 style="font-size:134px">AÍ EU CONHECI <em>O JERLIAN.</em></h1>
    <div class="grow"></div>
    <p>Empreendedor jovem do Amapá, que leva startups ao topo e as coloca entre as melhores.</p>
    <p class="punch">Juntos, levamos o modelo de negócio da V4 fábricagov para dentro da Digitalgov.</p>` },
""")
    sl.append("""  { html: `"""+K("O RESULTADO")+"""
    <h1><em class="hero" style="font-size:330px;line-height:.95">12</em><span class="under" style="font-size:96px">CONTRATOS PÚBLICOS <em>PELO BRASIL.</em></span></h1>
    <div class="grow"></div>
    <div class="res2"><div><b>7</b><span>PREFEITURAS</span></div><div><b>5</b><span>SECRETARIAS ESTADUAIS</span></div></div>
    <p class="sm" style="margin-top:26px">Com o modelo de negócio da V4 fábricagov dentro da Digitalgov. 🇧🇷</p>` },
""")
    sl.append("""  { cls: 'end', html: `<div class="grow"></div>"""+K("E AGORA")+"""
    <h1 style="font-size:150px">E ISSO É <em>SÓ O COMEÇO.</em></h1>
    <p>Do interior de Minas para o Brasil.</p>
    <div class="grow"></div>
    <div class="cta">ME SEGUE<small>@arthur_miguel_c022 · e acompanha os próximos capítulos dessa história.</small></div>` },
""")
    return "unico: [\n"+''.join(sl)+"],\n"

PLANE='<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M22 3 9.5 13.5M22 3l-7 18-5.5-7.5L2 9.5z"/></svg>'
def share(no, ideia, msg, extra):
    return f"""  {{ cls: 'end share', html: `{kick("COMPARTILHE")}
    <h1 style="font-size:104px;margin-bottom:28px">CONHECE ALGUÉM QUE <em>CUIDA DE MÁQUINAS?</em></h1>
    <div class="dm"><div class="dmh">{PLANE}<span>Enviar para</span></div>
      <div class="dmr on"><i>JC</i><div><b>João · Frota</b><small>administra as máquinas</small></div><em>ENVIADO</em></div>
      <div class="dmr"><i>PE</i><div><b>Paulo · Encarregado</b><small>cuida das máquinas da obra</small></div><em>ENVIAR</em></div>
      <div class="bub">{msg}</div></div>
    <div class="grow"></div>
    <div class="how"><div><b>1</b>Toque no {PLANE}</div><div><b>2</b>Envie para ele</div><div><b>3</b>Comente a ideia {ideia}</div></div>
    {extra}` }},
"""
end1=share(1,'favorita','Olha a ideia 01: os fornecedores mandam o preço e a gente só escolhe o melhor 👀','<p class="sm" style="margin-top:22px">As ideias 06 a 10 estão na parte 2.</p>')
end2=share(2,'favorita','Olha a ideia 07: ponto pelo celular e as diárias fechadas no fim da semana 👀','<p class="sm" style="margin-top:22px">As ideias 01 a 05 estão na parte 1.</p>')
endu=share(1,'favorita','Olha a ideia 03: o combustível conferido com as horas de cada máquina 👀','')
parts='const PARTS = {\n'+story(None)+'};\nlet N = 0;\n\n'
s=s[:a]+parts+s[b:]
s=s.replace("const out = path.resolve(dir, '../../deliverables/carrossel-10-ideias-obras');","const outBase = path.resolve(dir, '../../deliverables/carrossel-minha-historia');")
s=s.replace('// Carrossel 10 ideias de negócio para obras e engenharia no interior','// Carrossel 10 ideias (2 páginas por ideia, com exemplo de software), em 2 partes')
loop_old=s[s.index('fs.mkdirSync(out'):]
loop_new='''const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
for (const [no, slides] of Object.entries(PARTS)) {
  const out = outBase;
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
'''
s=s.replace(loop_old,loop_new)
extra=r'''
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
.stp{display:flex;flex-direction:column;position:relative}
.stp div{display:grid;grid-template-columns:110px 1fr;align-items:center;gap:10px;padding:20px 0;border-top:1px solid #ffffff1f;position:relative}
.stp div:last-child{border-bottom:1px solid #ffffff1f}
.stp b{font-family:Anton;font-weight:400;font-size:72px;line-height:1;color:#c6ff2e}
.stp span{font-size:38px;line-height:1.25;color:#fff;font-weight:600;letter-spacing:-.5px}
.bill{border:2px solid #c6ff2e;border-radius:20px;padding:22px 28px 24px;background:#0d1203}
.bill small{display:block;font-size:20px;font-weight:800;letter-spacing:3px;color:#c6ff2e;margin-bottom:8px}
.bill p{font-size:35px;line-height:1.3;color:#fff;font-weight:600}
.lbl{display:block;font-size:20px;font-weight:800;letter-spacing:3px;color:#8a8f96;margin-bottom:6px}
.stp.sm div{grid-template-columns:96px 1fr;padding:18px 0}.stp.sm b{font-size:60px}.stp.sm span{font-size:33px}
.stp.sm+.bill{margin-top:22px}
.code{margin:0;font-family:'JetBrains Mono',monospace;font-size:25px;line-height:1.65;color:#cfd3d8;white-space:pre}
.code b{color:#c6ff2e;font-weight:600}.code u{text-decoration:none;color:#fff;font-weight:700}.code i{color:#6d7278}.code s{text-decoration:none;color:#ffd27a}
.res2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.res2 div{border:2px solid #ffffff2b;border-radius:22px;padding:24px 28px 28px}
.res2 div:first-child{border-color:#c6ff2e;background:#0d1203}
.res2 b{display:block;font-family:Anton;font-weight:400;font-size:150px;line-height:1;color:#c6ff2e}
.res2 span{font-size:24px;font-weight:800;letter-spacing:3px;color:#fff}
.tlx em{font-style:normal;font-size:15px;font-weight:800;letter-spacing:2px;color:#cfd3d8;border:2px solid #ffffff38;border-radius:999px;padding:4px 12px;white-space:nowrap}
'''
i=s.index("`;\nconst grain"); s=s[:i]+extra.rstrip()+'\n'+s[i:]
open('render-v11.mjs','w',encoding='utf8').write(s)
