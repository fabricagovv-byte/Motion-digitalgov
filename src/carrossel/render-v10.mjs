// Carrossel 10 ideias (2 páginas por ideia, com exemplo de software), em 2 partes (preto premium + verde neon, 1080x1350) -> deliverables/carrossel-10-ideias-obras/
// Foto original em src/carrossel/foto.jpg (usada sem retoque: apenas enquadramento e degradê por cima).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');

const dir = path.dirname(fileURLToPath(import.meta.url));
const outBase = path.resolve(dir, '../../deliverables/carrossel-5-ideias-maquinas');
const b64 = f => fs.readFileSync(path.join(dir, f)).toString('base64');
const FOTO = `data:image/jpeg;base64,${b64('foto.jpg')}`;
const AVATAR = `data:image/png;base64,${b64('avatar.png')}`;
const NOME = 'Arthur7dev', ARROBA = '@arthur_miguel_c022';

const k = (n, t) => `<div class="kicker"><i></i>${String(n).padStart(2, '0')} — ${t}</div>`;
const PARTS = {
unico: [
  { html: `<div class="bignum cover10">5</div><div class="grow"></div><div class="kicker"><i></i>MÁQUINAS E EQUIPAMENTOS</div>
    <h1><em class="hero" style="font-size:250px;line-height:1">5 IDEIAS</em><span class="under" style="font-size:88px;line-height:1.05">DE SOFTWARE PARA VOCÊ QUE <em>ADMINISTRA MÁQUINAS.</em></span></h1>
    <p class="punch">Retroescavadeiras, caminhões, motoniveladoras. Tudo pelo celular, sem rastreador nem equipamento extra.</p>` },
  { html: `<div class="bignum">01</div><div class="kicker"><i></i>IDEIA 01 DE 05</div>
    <h1 style="font-size:100px">CONTROLE DE HORAS <em>E USO</em></h1>
    <p>O operador registra pelo celular quando liga e desliga a máquina, em qual obra está e tira foto do horímetro.</p>
    <div class="grow"></div>
    <small class="lbl">COMO FUNCIONA</small>
    <div class="stp sm"><div><b>01</b><span>O operador abre o app e escolhe a máquina e a obra.</span></div><div><b>02</b><span>Tira foto do horímetro no início e no fim do dia.</span></div><div><b>03</b><span>O sistema soma as horas de cada máquina, por obra.</span></div></div>
    <div class="bill"><small>O QUE VOCÊ GANHA</small><p>Você sabe quanto cada máquina trabalhou e em qual obra, sem caderno.</p></div>` },
  { html: `<div class="bignum">02</div><div class="kicker"><i></i>IDEIA 02 DE 05</div>
    <h1 style="font-size:88px">MANUTENÇÃO PREVENTIVA <em>NO PRAZO CERTO</em></h1>
    <p>Avisa a hora de trocar óleo, filtros e fazer revisão, de acordo com as horas que cada máquina já trabalhou.</p>
    <div class="grow"></div>
    <small class="lbl">COMO FUNCIONA</small>
    <div class="stp sm"><div><b>01</b><span>Você cadastra o plano de manutenção de cada máquina.</span></div><div><b>02</b><span>As horas do dia atualizam o contador automaticamente.</span></div><div><b>03</b><span>O alerta chega antes da revisão vencer.</span></div></div>
    <div class="bill"><small>O QUE VOCÊ GANHA</small><p>Menos máquina quebrada no meio da obra e menos conserto caro.</p></div>` },
  { html: `<div class="bignum">03</div><div class="kicker"><i></i>IDEIA 03 DE 05</div>
    <h1 style="font-size:100px">CONTROLE DE <em>COMBUSTÍVEL</em></h1>
    <p>Cada abastecimento é registrado com foto da bomba e dos litros, e o sistema compara com as horas trabalhadas.</p>
    <div class="grow"></div>
    <small class="lbl">COMO FUNCIONA</small>
    <div class="stp sm"><div><b>01</b><span>O operador registra o abastecimento com foto.</span></div><div><b>02</b><span>O sistema calcula os litros por hora de cada máquina.</span></div><div><b>03</b><span>Consumo fora do normal gera alerta para você.</span></div></div>
    <div class="bill"><small>O QUE VOCÊ GANHA</small><p>Você descobre desperdício e desvio de combustível.</p></div>` },
  { html: `<div class="bignum">04</div><div class="kicker"><i></i>IDEIA 04 DE 05</div>
    <h1 style="font-size:88px">AGENDA E DISTRIBUIÇÃO <em>DAS MÁQUINAS</em></h1>
    <p>Mostra onde está cada máquina, em qual obra, até quando, e quem pediu a próxima.</p>
    <div class="grow"></div>
    <small class="lbl">COMO FUNCIONA</small>
    <div class="stp sm"><div><b>01</b><span>Cada obra pede a máquina pelo sistema.</span></div><div><b>02</b><span>Você vê a agenda de todas as máquinas em uma tela.</span></div><div><b>03</b><span>O operador confirma a chegada pela localização do celular.</span></div></div>
    <div class="bill"><small>O QUE VOCÊ GANHA</small><p>Nenhuma máquina parada em um lugar enquanto falta em outro.</p></div>` },
  { html: `<div class="bignum">05</div><div class="kicker"><i></i>IDEIA 05 DE 05</div>
    <h1 style="font-size:100px">CUSTO REAL <em>POR MÁQUINA</em></h1>
    <p>Junta horas, combustível, manutenção e operador para mostrar quanto cada máquina custa por hora.</p>
    <div class="grow"></div>
    <small class="lbl">COMO FUNCIONA</small>
    <div class="stp sm"><div><b>01</b><span>O sistema reúne todos os gastos de cada máquina.</span></div><div><b>02</b><span>Divide pelas horas trabalhadas no mês.</span></div><div><b>03</b><span>Compara as máquinas entre si e com o aluguel.</span></div></div>
    <div class="bill"><small>O QUE VOCÊ GANHA</small><p>Você decide com números se vale manter, vender ou alugar.</p></div>` },
  { cls: 'end share', html: `<div class="kicker"><i></i>COMPARTILHE</div>
    <h1 style="font-size:104px;margin-bottom:28px">CONHECE ALGUÉM QUE <em>CUIDA DE MÁQUINAS?</em></h1>
    <div class="dm"><div class="dmh"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M22 3 9.5 13.5M22 3l-7 18-5.5-7.5L2 9.5z"/></svg><span>Enviar para</span></div>
      <div class="dmr on"><i>JC</i><div><b>João · Frota</b><small>administra as máquinas</small></div><em>ENVIADO</em></div>
      <div class="dmr"><i>PE</i><div><b>Paulo · Encarregado</b><small>cuida das máquinas da obra</small></div><em>ENVIAR</em></div>
      <div class="bub">Olha a ideia 03: o combustível conferido com as horas de cada máquina 👀</div></div>
    <div class="grow"></div>
    <div class="how"><div><b>1</b>Toque no <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M22 3 9.5 13.5M22 3l-7 18-5.5-7.5L2 9.5z"/></svg></div><div><b>2</b>Envie para ele</div><div><b>3</b>Comente a ideia favorita</div></div>
    ` },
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
