import { useState, useEffect, useRef } from "react";

const css = `
.s{--e:#78041b;--t:#f20014;--i:#4a0d19;--l:#fdecef;background:#fff;color:var(--i);font-family:system-ui,sans-serif;min-height:100vh;line-height:1.5}
.s *{box-sizing:border-box}
.s .w{max-width:1100px;margin:auto;padding:16px}
.s nav{display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;align-items:center}
.s .logo{font-size:28px;font-weight:800;color:var(--e)}
.s button{font:inherit;cursor:pointer;border:0;border-radius:99px;padding:8px 14px;background:none;color:inherit}
.s .on{background:var(--l);font-weight:700}
.s .btn{background:var(--t);color:#3d0005;font-weight:700}
.s .hero{background:var(--e);color:#fff;text-align:center;padding:64px 16px}
.s h1{font-size:clamp(32px,6vw,58px);line-height:1.1;margin:0 0 12px}
.s .search{display:flex;flex-wrap:wrap;gap:8px;max-width:640px;margin:24px auto 0;background:#fff;padding:8px;border-radius:24px}
.s input,.s select{font:inherit;padding:10px;border:1px solid #ec92a4;border-radius:14px;flex:1 1 160px;min-width:0;background:#fff;color:#4a0d19}
.s .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin:16px 0 32px}
.s .card{border:1px solid #f4c3cd;border-radius:20px;padding:20px;background:#fff}
.s .av{width:56px;height:56px;border-radius:50%;background:var(--t);display:grid;place-items:center;font-size:24px;font-weight:800}
.s .form{display:flex;flex-direction:column;gap:12px;max-width:420px}
.s .form>*{flex:none}
.s .india{display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:center;text-align:left;margin-top:32px}
.s .state{fill:#77081e;stroke:#fff;stroke-width:.7;cursor:pointer;transition:fill .2s,opacity .2s}
.s .state:hover{fill:#ff3a4a;opacity:1}
.s .has-pick .state:not(.selected){opacity:.72}
.s .state.selected{fill:var(--t);stroke:#fff;stroke-width:1.8;opacity:1;filter:drop-shadow(0 0 8px rgba(242,133,0,.65))}
.s .statepill{border:1px solid #f3a7b6;border-radius:99px;padding:6px 12px;font-size:14px;background:#fff;color:var(--i);transition:background .2s,border-color .2s,color .2s,transform .2s,box-shadow .2s}
.s .statepill:hover{border-color:var(--t);background:#ffeaec}
.s .statepill.active,.s .statepill.active:hover{background:var(--t);border-color:var(--t);color:#3d0005;font-weight:700;box-shadow:0 6px 16px rgba(242,133,0,.3);transform:translateY(-1px)}
.s .mapname{font-weight:800;color:var(--e);margin:0 0 8px}
.s .pulse{fill:#ff0d21;pointer-events:none;animation:pulse 2.4s ease-out infinite}
@keyframes pulse{from{r:5px;opacity:.6}to{r:16px;opacity:0}}
@media(prefers-reduced-motion:reduce){.s .pulse{animation:none;opacity:0}}
@media(max-width:760px){.s .india{grid-template-columns:1fr}}
.s .hiw{text-align:center;padding:40px 0}
.s .hiw .badge{display:inline-block;background:var(--l);color:var(--e);font-weight:700;font-size:13px;border-radius:99px;padding:6px 14px}
.s .hiw .title{font-size:clamp(28px,4.5vw,44px);line-height:1.15;margin:14px 0}
.s .hiw .title span{color:var(--t)}
.s .hiw .sub{max-width:620px;margin:0 auto 32px}
.s .hiw .cols{display:grid;grid-template-columns:1fr 1fr;gap:32px;text-align:left}
.s .hiw h3{color:var(--c);text-align:center}
.s .hiw ol{list-style:none;margin:0;padding:0}
.s .hiw li{display:flex;gap:14px;position:relative;padding-bottom:18px}
.s .hiw li:not(:last-child)::before{content:"";position:absolute;left:21px;top:44px;bottom:0;width:2px;background:var(--c);opacity:.35}
.s .hiw .num{flex:none;width:44px;height:44px;border-radius:50%;background:var(--c);color:var(--on);display:grid;place-items:center;font-weight:800}
.s .hiw .step{flex:1;background:var(--l);border-radius:18px;padding:16px 18px;transition:transform .2s,box-shadow .2s}
.s .hiw .step:hover{transform:translateY(-4px);box-shadow:0 10px 24px rgba(4,120,87,.15)}
.s .hiw h4{margin:0 0 4px;font-size:18px}
.s .hiw .step p{margin:0}
@media(max-width:760px){.s .hiw .cols{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.s .hiw .step{transition:none}}
.s .cat{text-align:center;padding:40px 0}
.s .cat .badge{display:inline-block;background:var(--l);color:var(--e);font-weight:700;font-size:13px;border-radius:99px;padding:6px 14px}
.s .cat .title{font-size:clamp(28px,4.5vw,44px);line-height:1.15;margin:14px 0}
.s .cat .title span{color:var(--t)}
.s .cat .sub{max-width:660px;margin:0 auto 24px}
.s .cat .card{display:flex;flex-direction:column;align-items:flex-start;gap:8px;text-align:left;transition:transform .2s,box-shadow .2s}
.s .cat .card:hover{transform:translateY(-5px);box-shadow:0 12px 26px rgba(4,120,87,.16)}
.s .cat .card h3,.s .cat .card p{margin:0}
.s .cat .card p{flex:1}
.s .cat .ico{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-size:28px}
.s .cat .price{color:var(--e);background:var(--l);border-radius:99px;padding:3px 10px;font-size:14px;font-weight:700}
@media(prefers-reduced-motion:reduce){.s .cat .card{transition:none}}
.s .why .three{grid-template-columns:repeat(3,1fr)}
@media(max-width:860px){.s .why .three{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.s .why .three{grid-template-columns:1fr}}
.s .fs{--c:#ff3a4a;background:radial-gradient(circle at 80% 10%,rgba(242,133,0,.28),transparent 45%),linear-gradient(135deg,#77081e,#550615);color:#fff;padding:40px 0;border-radius:28px;margin:32px 0}
.s .fs-cols{display:grid;grid-template-columns:1.2fr 1fr;gap:40px;align-items:center}
.s .fs .coral{color:var(--c)}
.s .fs .glass{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(12px);border-radius:20px;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.s .fs .pill{border:1px solid var(--c);border-radius:99px;padding:6px 14px;font-size:13px;font-weight:700}
.s .fs h1{margin-top:20px}
.s .fs .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:24px 0;font-size:14px}
.s .fs .stats strong{font-size:24px}
.s .fs .panel{display:flex;flex-direction:column;gap:12px;animation:rise .7s ease-out both}
.s .fs h2,.s .fs h3,.s .fs .panel p{margin:0}
.s .fs .panel .glass{transition:transform .2s,border-color .2s}
.s .fs .panel .glass:hover{transform:translateY(-4px);border-color:var(--c)}
.s .fs .cta{background:linear-gradient(90deg,#f20014,#ff4d5c);color:#3d0005;font-weight:800;padding:14px 24px;box-shadow:0 0 28px rgba(242,133,0,.55)}
.s .fs .benefits{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:24px}
@keyframes rise{from{opacity:0;transform:translateY(20px)}}
@media(max-width:820px){.s .fs-cols{grid-template-columns:1fr}}
@media(max-width:480px){.s .fs .stats{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.s .fs .panel{animation:none}}
.s{overflow-x:clip}
.s button{transition:transform .2s,box-shadow .2s,background-color .2s}
.s .btn:hover{box-shadow:0 8px 18px rgba(242,133,0,.35);transform:translateY(-2px)}
.s button:active{transform:scale(.96)}
.s nav button:hover{background:var(--l)}
.s button:focus-visible,.s a:focus-visible,.s input:focus-visible,.s select:focus-visible{outline:3px solid var(--t);outline-offset:2px}
.s section[id]{scroll-margin-top:90px}
@media(min-width:700px){.s nav.w{position:sticky;top:0;z-index:20;max-width:none;padding:12px max(16px,calc((100% - 1068px)/2));background:rgba(255,255,255,.92);backdrop-filter:blur(10px);box-shadow:0 2px 14px rgba(4,120,87,.1)}}
.s .reveal{opacity:0;translate:0 28px;transition:opacity .6s,translate .6s}
.s .reveal.seen{opacity:1;translate:0 0}
.s .hero{background:linear-gradient(120deg,#78041b,#77081e,#8a0b24,#78041b);background-size:300% 300%;animation:flow 12s ease infinite}
.s .hero .search{box-shadow:0 18px 40px rgba(0,0,0,.25)}
.s .hero h1{animation:rise .7s ease-out both}
@keyframes flow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.s nav button{position:relative}
.s nav button::after{content:"";position:absolute;left:14px;right:14px;bottom:3px;height:2px;background:var(--t);transform:scaleX(0);transition:transform .25s}
.s nav button:hover::after,.s nav button.on::after{transform:scaleX(1)}
.s .card,.s .hiw .step,.s .tm article{transition:transform .25s,box-shadow .25s,border-color .25s}
.s .card:hover,.s .tm article:hover{transform:translateY(-6px);box-shadow:0 14px 30px rgba(4,120,87,.18)}
.s .ico{transition:transform .25s}
.s .card:hover .ico{transform:scale(1.12) rotate(-6deg)}
.s .btn{position:relative;overflow:hidden}
.s .btn::before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:rgba(255,255,255,.4);transform:skewX(-20deg);transition:left .5s}
.s .btn:hover::before{left:130%}
@media(prefers-reduced-motion:reduce){.s .hero,.s .hero h1{animation:none}}
.s{--e:#78041b;--t:#ff0d21;--l:#fdecef;background:radial-gradient(circle at 0% 25%,rgba(16,185,129,.12),transparent 30%),radial-gradient(circle at 100% 55%,rgba(255,138,13,.12),transparent 30%),radial-gradient(circle at 10% 85%,rgba(16,185,129,.1),transparent 30%),#fefbfb}
.s .hero{position:relative;isolation:isolate;overflow:hidden}
.s .hero::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(320px circle at var(--x,50%) var(--y,30%),rgba(255,190,110,.35),transparent 70%)}
.s .hero h1{text-shadow:0 0 28px rgba(167,243,208,.55)}
.s h2 span{text-shadow:0 0 22px rgba(255,138,13,.35)}
.s .btn{background-image:linear-gradient(135deg,#ff0d21,#ff5765);box-shadow:0 0 16px rgba(255,138,13,.35)}
.s .btn:hover{box-shadow:0 0 28px rgba(255,138,13,.7)}
.s .card:hover,.s .tm article:hover,.s .hiw .step:hover{border-color:#da2d50;box-shadow:0 0 0 1px #da2d50,0 14px 34px rgba(16,185,129,.35)}
.s section,.s .card,.s .hiw .step,.s .tm article,.s .fs .glass{position:relative;isolation:isolate}
.s section:not(.boom)::after,.s .card::before,.s .hiw .step::before,.s .tm article::before,.s .fs .glass::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;border-radius:inherit;opacity:0;transition:opacity .3s;background:radial-gradient(260px circle at var(--x,50%) var(--y,50%),rgba(255,160,60,.28),transparent 70%)}
.s section:not(.boom):hover::after,.s .card:hover::before,.s .hiw .step:hover::before,.s .tm article:hover::before,.s .fs .glass:hover::before{opacity:1}
.s .price-sec .card{position:relative}
.s .price-sec .card:has(.btn:hover){transform:translateY(-10px) scale(1.02)}
.s .dots button:hover{transform:scale(1.3)}
.s .fl:hover{text-shadow:0 0 12px rgba(255,138,13,.55)}
.s .bm{color:#78041b;font-style:normal;font-weight:800;white-space:nowrap}
.s .bm i{color:#b8000f;font-style:normal}
.s .hero .bm,.s .fs .bm,.s .boom .bm{color:#fff}
.s .hero .bm i,.s .fs .bm i,.s .boom .bm i{color:#ff5765}
.s{position:relative;isolation:isolate}
.s::before,.s::after{content:"";position:fixed;pointer-events:none;z-index:-1}
.s::before{inset:0;background-image:radial-gradient(rgba(4,120,87,.14) 1.5px,transparent 1.5px);background-size:28px 28px}
.s::after{width:min(520px,80vw);aspect-ratio:1;right:-160px;bottom:-160px;border-radius:50%;background:repeating-radial-gradient(circle,rgba(255,138,13,.16) 0 2px,transparent 2px 34px);animation:float 9s ease-in-out infinite alternate}
@keyframes float{to{transform:translate(-40px,-50px)}}
@media(prefers-reduced-motion:reduce){.s::after{animation:none}}
.s .pop{position:fixed;inset:0;z-index:100;display:flex;overflow:auto;padding:16px;background:rgba(10,18,40,.8)}
.s .pop .box{position:relative;z-index:1;margin:auto;width:100%;max-width:420px;background:#fff;color:#4a0d19;border-radius:28px;padding:28px 22px;text-align:center;animation:popin .5s cubic-bezier(.2,1.4,.4,1) both}
.s .pop .x{position:absolute;top:10px;right:10px;z-index:10;width:36px;height:36px;padding:0;display:grid;place-items:center;line-height:1;font-weight:800;background:var(--l);color:#4a0d19}
.s .pop .x:hover{background:#fad1d9}
.s .pop .small{font-weight:800;font-size:13px;letter-spacing:.08em}
.s .pop .big{font-size:44px;font-weight:900;color:#ff0d21;line-height:1.1}
.s .pop .mid{font-size:30px;font-weight:900;color:var(--e)}
.s .pop h2{font-size:20px;margin:14px 0 6px}
.s .pop .offer{border:2px dashed #ff0d21;background:#ffeaec;border-radius:16px;padding:10px}
.s .pop .nums{display:flex;justify-content:space-around;margin:14px 0;font-size:13px}
.s .pop .nums b{font-size:22px;color:var(--e)}
.s .pop .btn{width:100%;padding:14px}
.s .pop .bit{position:fixed;top:-20px;width:8px;height:14px;border-radius:2px;pointer-events:none;animation:fall linear infinite}
@keyframes fall{to{translate:30px 105vh;rotate:720deg}}
@keyframes popin{from{opacity:0;transform:scale(.8) translateY(30px)}}
@media(prefers-reduced-motion:reduce){.s .pop .bit{display:none}.s .pop .box{animation:none}}
.s .spinbadge{position:fixed;right:16px;bottom:16px;z-index:30;width:78px;height:78px}
.s .spinbadge .open{position:relative;z-index:1;width:100%;height:100%;border-radius:50%;padding:0;background:#550615;color:#fff;box-shadow:0 0 22px rgba(255,138,13,.65)}
.s .spinbadge .ring{position:absolute;inset:5px;border-radius:50%;border:3px dashed #ff5765;pointer-events:none;animation:turn 8s linear infinite}
.s .spinbadge .mark{display:flex;flex-direction:column;align-items:center;font-size:24px;line-height:1;pointer-events:none}
.s .spinbadge .mark small{font-size:11px;font-weight:900}
.s .spinbadge .cut{position:absolute;top:-6px;right:-6px;z-index:5;width:28px;height:28px;border-radius:50%;padding:0;display:grid;place-items:center;line-height:1;font-weight:800;background:#fff;color:#4a0d19;font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,.35)}
.s .spinbadge .cut:hover{background:#fee2e2;color:#b91c1c}
@keyframes turn{to{rotate:360deg}}
@media(prefers-reduced-motion:reduce){.s .spinbadge .ring{animation:none}}
.s .spin .box{padding:22px 18px}
.s .spin .gift{font-size:44px;animation:popin .7s ease both}
.s .spin .wrap{position:relative;width:min(280px,72vw);aspect-ratio:1;margin:18px auto;container-type:inline-size}
.s .spin .wheel{position:absolute;inset:0;border-radius:50%;border:6px solid #78041b;background:conic-gradient(#fad1d9 0 60deg,#ffc2c7 0 120deg,#f3a7b6 0 180deg,#ff99a1 0 240deg,#fdecef 0 300deg,#ffdee1 0);transition:transform 4.5s cubic-bezier(.15,.7,.1,1)}
.s .spin .wheel span{position:absolute;inset:0;display:flex;justify-content:center;padding-top:9cqw;pointer-events:none}
.s .spin .wheel b{width:28cqw;font-size:4cqw;line-height:1.2;height:max-content}
.s .spin .pin{position:absolute;left:50%;top:-14px;transform:translateX(-50%);z-index:2;color:#dc2626;font-size:28px}
.s .spin .hub{position:absolute;left:50%;top:50%;translate:-50% -50%;z-index:2;width:64px;height:64px;border-radius:50%;padding:0;background:#dc2626;color:#fff;font-weight:900;border:4px solid #fff}
.s .spin .hub:disabled{opacity:.75;cursor:default}
.s .spin .unlock{width:100%;padding:14px;font-weight:800;color:#2b070b;background:linear-gradient(90deg,#ff6f61,#ff7eb3)}
.s .spin .won{font-size:28px;font-weight:900;color:#c20c1b}
.s header.hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:32px;align-items:center;padding:56px max(16px,calc((100% - 1140px)/2));text-align:left}
.s .hero .heroL p{justify-content:flex-start!important;margin-left:0!important}
.s .hero .search{margin-left:0}
.s .vis{position:relative;width:100%;max-width:440px;aspect-ratio:420/520;margin:0 auto}
.s .vis>svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:rgba(255,190,110,.6);stroke-width:1.5;stroke-dasharray:4 6}
.s .sm-phone{position:absolute;left:23%;top:6%;width:54%;height:88%;padding:8px;border-radius:38px;background:linear-gradient(145deg,#4b5563,#0b0f14 40%);transform:perspective(900px) rotateY(-14deg) rotateX(5deg);box-shadow:24px 34px 50px rgba(0,0,0,.45),inset 0 0 2px 1px rgba(255,255,255,.35)}
.s .screen{height:100%;border-radius:30px;background:#fff8f9;color:#4a0d19;padding:12px;display:flex;flex-direction:column;gap:8px;overflow:hidden;font-size:12px}
.s .notch{align-self:center;flex:none;width:38%;height:16px;border-radius:99px;background:#0b0f14}
.s .screen .bm,.s .hero .screen .bm{color:#78041b;font-size:17px}
.s .screen .bm i,.s .hero .screen .bm i{color:#b8000f}
.s .screen .row{display:flex;gap:8px;align-items:center;background:#fdecef;border-radius:14px;padding:7px}
.s .screen i{font-style:normal}
.s .av2{flex:none;width:36px;height:36px;border-radius:50%;object-fit:cover;object-position:center top;border:2px solid #ff0d21}
.s .screen em{font-style:normal;font-weight:800;text-align:center;background:#ff0d21;border-radius:99px;padding:8px;margin-top:auto}
.s .screen small{text-align:center;opacity:.6}
.s .fc{position:absolute;display:grid;grid-template-columns:auto auto;gap:4px 8px;place-items:center;background:rgba(255,255,255,.94);color:#4a0d19;border-radius:18px;padding:10px;box-shadow:0 12px 26px rgba(0,0,0,.3);font-size:13px;animation:bob 4.5s ease-in-out infinite alternate}
.s .fc b{grid-column:1/-1;white-space:nowrap}
@keyframes bob{to{translate:0 -12px}}
@media(max-width:920px){.s header.hero{grid-template-columns:1fr;text-align:center}.s .hero .heroL p{justify-content:center!important;margin-left:auto!important}.s .hero .search{margin-left:auto}}
@media(max-width:480px){.s .fc{font-size:11px;padding:7px}.s .av2{width:22px;height:22px}.s .screen{font-size:10px;padding:8px;gap:5px}}
@media(prefers-reduced-motion:reduce){.s .fc{animation:none}}
.s .top{position:fixed;left:16px;bottom:16px;z-index:30;width:46px;height:46px;border-radius:50%;background:var(--e);color:#fff;font-size:22px;box-shadow:0 6px 16px rgba(0,0,0,.25)}
.s .fs h1{overflow-wrap:break-word}
.s .fs-cols>*{min-width:0}
.s .fs .cta{max-width:100%}
@media(max-width:1024px){.s .fs-cols{grid-template-columns:1fr}.s .fs{text-align:center}.s .fs .panel{width:100%;max-width:560px;margin:0 auto}}
@media(max-width:600px){.s .w{padding:12px}.s nav{justify-content:center}.s nav>div{display:flex;flex-wrap:wrap;justify-content:center}.s nav button{padding:8px 10px;font-size:14px}.s .hero{padding:40px 12px}.s .search>*{flex:1 1 100%}.s .fs{border-radius:20px;padding:24px 0}.s .fs .cta{width:100%}.s .fs .benefits>span{flex:1 1 100%;text-align:center}}
.s .price-sec .plans{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding-top:14px}
.s .price-sec .card{position:relative}
.s .price-sec .amount{font-size:34px}
.s .price-sec s{opacity:.55}
.s .price-sec ul{list-style:none;margin:0;padding:0;flex:1;font-size:14px}
.s .price-sec li{margin:6px 0}
.s .price-sec .btn{width:100%;background:var(--t);color:#3d0005;transition:background .2s,color .2s}
.s .price-sec .btn:hover{background:var(--e);color:#fff}
.s .price-sec .ribbon{position:absolute;top:-12px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:11px;font-weight:800;border-radius:99px;padding:4px 12px}
@media(max-width:960px){.s .price-sec .plans{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.s .price-sec .plans{grid-template-columns:1fr;gap:22px}}
.s .tm-row{display:flex;align-items:center;gap:6px}
.s .tm-row>button{flex:none;width:38px;height:38px;padding:0;border-radius:50%;background:#fdecef;color:#78041b;font-size:24px}
.s .tm-window{flex:1;min-width:0;overflow:hidden}
.s .tm-track{display:flex}
.s .tm-cell{flex:0 0 auto;padding:8px;display:flex}
.s .tm article{flex:1;background:#fdf0f3;border:1px solid #f4c3cd;border-radius:22px;padding:22px;text-align:center;box-shadow:0 6px 16px rgba(4,120,87,.12)}
.s .tm article h3{margin:8px 0 0}
.s .tm .face,.s .tm img{width:72px;height:72px;border-radius:50%;object-fit:cover;object-position:center top;border:3px solid #fff;box-shadow:0 4px 12px rgba(4,120,87,.22);display:block;margin:0 auto}
.s .tm .face{display:inline-grid;place-items:center;background:#f20014;color:#3d0005;font-size:28px;font-weight:800}
.s .tm .stars{color:#f52334;font-size:20px}
.s .tm .tag{font-size:11px;font-weight:800;color:#78041b;margin-top:6px}
.s .dots{display:flex;justify-content:center;gap:8px;margin-top:12px}
.s .dots button{width:10px;height:10px;padding:0;background:#f2b3c0}
.s .dots button.live{width:26px;background:#f20014}
.s .boom{position:relative;overflow:hidden;isolation:isolate;text-align:center;color:#fff;padding:80px 16px;background:linear-gradient(135deg,#78041b,#550615)}
.s .boom::before,.s .boom::after{content:"";position:absolute;z-index:-1;border-radius:50%;background:rgba(255,255,255,.1)}
.s .boom::before{width:320px;height:320px;top:-110px;left:-90px}
.s .boom::after{width:420px;height:420px;bottom:-220px;right:-100px}
.s .boom .chip{display:inline-block;border:1px solid rgba(255,255,255,.5);border-radius:99px;padding:6px 14px;font-size:13px;font-weight:700}
.s .boom h1{max-width:760px;margin:20px auto 14px}
.s .boom p{max-width:560px;margin:0 auto 26px;font-size:18px}
.s .boom .acts{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-bottom:14px}
.s .boom .acts button{font-weight:800;padding:14px 26px;border:2px solid #fff;transition:transform .2s,box-shadow .2s}
.s .boom .acts button:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(0,0,0,.25)}
.s .boom .one{background:var(--t);border-color:var(--t);color:#3d0005}
.s .boom .two{color:#fff}
@media(max-width:560px){.s .boom{padding:52px 14px}.s .boom .acts button{width:100%}}
.s .foot{background:#ffeaec;color:#641222;padding-top:32px}
.s .foot .cols{display:grid;grid-template-columns:1.6fr repeat(4,1fr);gap:24px}
.s .foot .brand{font-size:28px;font-weight:800;color:#78041b}
.s .foot h4{color:#b8000f}
.s .foot .fl{display:block;background:none;padding:5px 0;border-radius:0;text-align:left;color:#641222;transition:color .2s,transform .2s}
.s .foot .fl:hover{color:#b8000f;transform:translateX(3px)}
.s .foot a{color:#641222}
.s .foot .soc{display:flex;gap:10px}
.s .foot .soc a{width:42px;height:42px;display:grid;place-items:center;border:1px solid #f48f97;border-radius:12px;transition:transform .2s,border-color .2s,color .2s}
.s .foot .soc a:hover{transform:translateY(-3px);border-color:#b8000f;color:#b8000f}
.s .foot .bottom{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;border-top:1px solid #f48f97;margin-top:24px;font-size:14px}
.s .foot .bottom .fl{display:inline-block;margin-right:14px}
@media(max-width:900px){.s .foot .cols{grid-template-columns:repeat(2,1fr)}.s .foot .cols>div:first-child{grid-column:1/-1}}

.s{font-family:Poppins,system-ui,sans-serif;overflow-x:hidden}
.s h1,.s h2,.s .logo{font-family:Pacifico,cursive;font-weight:400}
.s h1{line-height:1.3}
.s h2{line-height:1.4}
.s .logo,.s .logo .bm,.s .logo .bm i{color:#e62e4d;font-style:normal}
.s header.hero{position:relative;overflow:hidden;isolation:isolate;color:#fff;padding-bottom:110px;animation:none;background:repeating-linear-gradient(115deg,#ffffff0d 0 18px,transparent 18px 40px),linear-gradient(135deg,#ff5a61,#d91f45)}
.s header.hero::after{content:"";position:absolute;inset:auto 0 0;height:70px;background:radial-gradient(circle at 50% 100%,#fff 68%,transparent 70%) 0 100%/120px 70px repeat-x;z-index:0;pointer-events:none}
.s .hero h1{text-shadow:0 4px 18px rgba(0,0,0,.2)}
.s .hero .bm,.s .hero .bm i{color:#fff}
.s .btn{background:#e62e4d;color:#fff;box-shadow:0 5px 0 #9e1230;transition:transform .15s,box-shadow .15s}
.s .btn:hover{transform:translateY(-3px) scale(1.04)}
.s .btn:active{transform:translateY(3px);box-shadow:0 2px 0 #9e1230}
.s header.hero .btn{background:#fff;color:#d91f45}
.s .stage3d{perspective:1000px;width:100%;min-height:500px;display:grid;place-items:center;position:relative}
.s .sm-phone{position:relative;z-index:2;width:240px;padding:24px 12px;border:10px solid #23141a;border-radius:40px;background:linear-gradient(#ffd3da,#fff);color:#d91f45;text-align:center;transform-style:preserve-3d;animation:sway 6s ease-in-out infinite;box-shadow:18px 30px 50px rgba(0,0,0,.3)}
.s .sm-phone img{width:94px;height:94px;border-radius:50%;border:4px solid #fff;object-fit:cover;margin:0 -8px;box-shadow:0 8px 16px rgba(0,0,0,.2)}
.s .sm-phone .btn{background:#e62e4d;color:#fff}
.s .match{font:28px Pacifico,cursive;margin:12px 0;transform:translateZ(45px)}
.s .beat{font-size:74px;line-height:1.2;animation:beat 1.2s infinite}
.s .heart{position:absolute;bottom:0;color:#fff;text-shadow:0 8px 14px rgba(0,0,0,.3);animation:up linear infinite;pointer-events:none}
.s article.card{border-radius:28px;box-shadow:0 14px 30px rgba(230,46,77,.15);transition:transform .3s,box-shadow .3s}
.s article.card:hover{transform:perspective(700px) rotateX(8deg) rotateY(-8deg) translateY(-8px);box-shadow:0 24px 44px rgba(230,46,77,.3)}
.s section.reveal{opacity:0;transform:perspective(900px) rotateX(16deg) translateY(50px);transform-origin:50% 0;transition:opacity .7s,transform .7s}
.s section.reveal.seen{opacity:1;transform:none}
@keyframes sway{0%,100%{transform:rotateY(-22deg) rotateZ(6deg)}50%{transform:rotateY(18deg) rotateZ(2deg) translateY(-12px)}}
@keyframes beat{15%{scale:1.2}30%{scale:1}}
@keyframes up{from{opacity:0}15%{opacity:.9}to{opacity:0;transform:translateY(-480px) rotateY(540deg)}}
@media(prefers-reduced-motion:reduce){.s .sm-phone,.s .beat,.s .heart{animation:none}.s .heart{display:none}}
.s .btn,.s .btn[style]{color:#fff!important}.s header.hero .btn{color:#d91f45!important}.s .sm-phone .btn{color:#fff!important}.s .boom .btn,.s #saathis .btn{color:#fff!important}.s #saathis{color:#fff}.s #saathis b,.s #saathis h2 span,.s #saathis .price,.s #saathis strong{color:#ffd9df}.s section:not(.boom):not(#saathis){background-color:#fff}.s .sm-phone{max-width:78vw}
.s header.hero .search .btn{background:#e62e4d!important;color:#fff!important}.s .hero svg{color:#fff;stroke:#fff}
.s .stage3d>.sm-phone{left:0!important;top:0!important}
.s{isolation:isolate;position:relative;background:linear-gradient(160deg,#fff,#ffe9ee 50%,#fff)}.s section:not(.boom):not(#saathis){background:transparent!important}.s>.lovebg{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;perspective:800px}.s>.lovebg i{position:absolute;bottom:-80px;font-style:normal;line-height:1;color:#ff5a7a;opacity:.3;text-shadow:2px 2px 0 #d91f45,4px 4px 0 #b3143a,8px 14px 18px rgba(179,20,58,.35);animation:love linear infinite}@keyframes love{to{transform:translate3d(40px,-120vh,120px) rotateY(720deg)}}.s section h2{text-shadow:1px 1px 0 #ffb3c1,2px 2px 0 #ff8fa5,6px 8px 14px rgba(217,31,69,.2)}.s .hero h1{text-shadow:1px 1px 0 #c21c40,2px 2px 0 #b3193a,3px 3px 0 #a31635,8px 12px 18px rgba(0,0,0,.25);animation:float3d 5s ease-in-out infinite}@keyframes float3d{0%,100%{transform:perspective(600px) rotateX(0)}50%{transform:perspective(600px) rotateX(14deg) translateY(-6px)}}@supports (animation-timeline:view()){.s section h2,.s section h2+p{animation:glide linear both;animation-timeline:view();animation-range:entry 0% cover 25%}}@keyframes glide{from{opacity:0;translate:-60px 0}}@media(prefers-reduced-motion:reduce){.s>.lovebg{display:none}.s .hero h1,.s section h2,.s section h2+p{animation:none}}
.s .logo,.s .logo .bm{color:#35102a;white-space:nowrap}.s .logo .bm i{color:#e62e4d}.s .logo::before{content:"";display:inline-block;width:1.35em;height:1.35em;margin-right:8px;vertical-align:-.3em;background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%276%206%2052%2052%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%2764%27%20y2%3D%2764%27%20gradientUnits%3D%27userSpaceOnUse%27%3E%3Cstop%20stop-color%3D%27%23ff7a59%27/%3E%3Cstop%20offset%3D%27.5%27%20stop-color%3D%27%23e62e4d%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23a3127a%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg%20fill%3D%27url%28%23g%29%27%3E%3Cpath%20d%3D%27M30%2030C10%2030%208%208%2014%208s18%204%2016%2022z%27/%3E%3Cpath%20d%3D%27M34%2030c0-20%2022-22%2022-16s-4%2018-22%2016z%27%20opacity%3D%27.8%27/%3E%3Cpath%20d%3D%27M34%2034c20%200%2022%2022%2016%2022s-18-4-16-22z%27/%3E%3Cpath%20d%3D%27M30%2034c0%2020-22%2022-22%2016s4-18%2022-16z%27%20opacity%3D%27.8%27/%3E%3C/g%3E%3C/svg%3E") center/contain no-repeat}@media(max-width:600px){.s{font-size:14px}.s .logo{font-size:24px}.s nav.w{padding:8px 6px}.s nav button{font-size:12px;padding:5px 7px}.s header.hero{padding:28px 12px 80px}.s .hero h1{font-size:28px}.s .hero h2,.s .hero h3{font-size:15px;margin:6px 0}.s .hero p{font-size:13px;line-height:1.55}.s section h2{font-size:23px}.s h3{font-size:16px}.s p,.s li,.s .sub{font-size:13px}.s .btn{font-size:13px;padding:9px 16px}.s .grid{grid-template-columns:1fr 1fr;gap:10px}.s .grid .card{padding:12px;border-radius:18px;min-width:0}.s .grid .card h3{font-size:14px}.s .grid .card p{font-size:12px}.s .grid .card .btn{font-size:12px;padding:7px 10px}.s section{padding-left:12px;padding-right:12px}.s .stage3d{min-height:400px}.s .sm-phone{width:200px}.s .price{font-size:28px}}@media(max-width:340px){.s .grid{grid-template-columns:1fr}}
@media(max-width:600px){.s .hero h1+p{font-size:15px!important;flex-direction:column;align-items:center;gap:6px!important}.s .hero h1+p svg{width:17px;height:17px}.s .grid .card span:not(.ico),.s .grid .card .badge{font-size:11px!important}}
.s,.s *{box-sizing:border-box}.s h1,.s h2,.s .logo{font-family:Poppins,system-ui,sans-serif;font-weight:800}.s header.hero{display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;gap:18px;color:#3d3a45;background:linear-gradient(180deg,#ffe8ec,#fff8f9);padding:28px 16px 40px}.s header.hero>*{min-width:0;max-width:100%}.s header.hero::after{display:none}.s header.hero p,.s header.hero p span{color:#3d3a45}.s header.hero .bm{color:#35102a}.s header.hero .bm i{color:#e62e4d}.s header.hero h1{color:#3d3a45;text-shadow:none;animation:none}.s header.hero svg{color:#e62e4d;stroke:#e62e4d}.s header.hero .btn{background:#e62e4d!important;color:#fff!important}.s header.hero .btn+.btn{background:#fff!important;color:#d91f45!important;border:2px solid #f3a0ae}.s .orbit{order:-1;position:relative;width:min(100%,360px)!important;height:400px;perspective:900px}.s .orbit .ring{position:absolute;left:50%;top:50%;width:260px;height:260px;margin:-130px;border-radius:50%;border:2px dashed #f3a0ae;background:#ffd9df66;animation:turn 30s linear infinite}.s .orbit .mini{position:absolute;left:50%;top:50%;width:136px;height:270px;margin:-135px -68px;border:6px solid #23141a;border-radius:28px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px;text-align:center;font-size:12px;box-shadow:0 20px 40px rgba(217,31,69,.3);animation:tiltm 6s ease-in-out infinite}.s .mini em{font-style:normal;color:#e62e4d}.s .mini .pulse{font-size:44px;color:#e62e4d;animation:beat 1.2s infinite}.s .act{position:absolute;width:88px;padding:8px 4px;border:0;border-radius:16px;background:#fff;color:#3d3a45;font:700 11px/1.3 Poppins,sans-serif;box-shadow:0 10px 22px rgba(217,31,69,.18);animation:bob 4s ease-in-out infinite;cursor:pointer}.s .act span{display:block;font-size:28px}.s .a0{left:0;top:4%}.s .a1{right:0;top:4%;animation-delay:-1s}.s .a2{left:0;top:39%;animation-delay:-2s}.s .a3{right:0;top:39%;animation-delay:-3s}.s .a4{left:0;top:74%;animation-delay:-1.500s}.s .a5{right:0;top:74%;animation-delay:-2.500s}.s .face{position:absolute;width:48px;height:48px;border-radius:50%;border:3px solid #fff;object-fit:cover;box-shadow:0 6px 14px rgba(0,0,0,.2);animation:bob 5s ease-in-out infinite}.s .f0{left:24%;top:11%}.s .f1{right:24%;top:11%}.s .f2{left:24%;bottom:10%}.s .f3{right:24%;bottom:10%}@keyframes turn{to{rotate:360deg}}@keyframes bob{50%{translate:0 -8px}}@keyframes tiltm{50%{transform:rotateY(16deg)}}.s .burger{display:none;background:none;border:0;font-size:28px;color:#35102a;cursor:pointer}@media(max-width:700px){.s nav.w{display:flex;flex-direction:row;flex-wrap:nowrap;justify-content:space-between;align-items:center;padding:10px 14px}.s nav .burger{display:block}.s nav>div.menu{display:none}.s nav>div.menu.open{display:flex;flex-direction:column;position:absolute;top:100%;right:10px;width:210px;background:#fff;border-radius:16px;padding:8px;box-shadow:0 16px 40px rgba(61,20,40,.25)}.s nav>div.menu button{text-align:left;font-size:15px;padding:11px 14px}.s header.hero h1{font-size:30px}}@media(prefers-reduced-motion:reduce){.s .orbit *{animation:none}}
.s header.hero .pill{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid #ffd0d8;border-radius:99px;padding:8px 16px;font-size:13px;font-weight:600;box-shadow:0 8px 20px rgba(217,31,69,.12)}.s .pill i{width:9px;height:9px;border-radius:50%;background:#22c55e;animation:beat 1.4s infinite}.s header.hero h1.hl{font-size:clamp(34px,10vw,68px);line-height:1.15;letter-spacing:-.02em;text-align:center;margin:0;color:#35102a}.s .hl em{position:relative;display:inline-block;font:400 1.3em/1.4 Pacifico,cursive;letter-spacing:0;background:linear-gradient(90deg,#e62e4d,#ff7a59,#d6338a,#e62e4d);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;padding:0 6px 8px;animation:shine 6s linear infinite}.s .hl em::after{content:"";position:absolute;left:4%;right:4%;bottom:2px;height:14px;border-bottom:5px solid #ff9aad;border-radius:50%;transform:rotate(-2deg)}.s .hl em span{position:absolute;right:-18px;top:0;font-size:.45em;color:#e62e4d;animation:beat 1.2s infinite}.s header.hero h1.hl+p>span{background:#fff;border-radius:16px;padding:10px 16px;box-shadow:0 8px 20px rgba(217,31,69,.1)}@media(max-width:600px){.s header.hero h1.hl+p{align-items:stretch!important;width:100%;max-width:310px;margin-inline:auto!important;justify-self:center}}@keyframes shine{to{background-position:300% 0}}@media(prefers-reduced-motion:reduce){.s .hl em,.s .hl em span,.s .pill i{animation:none}}
.s .ticker{overflow:hidden;background:linear-gradient(90deg,#e62e4d,#d6338a);color:#fff;padding:14px 0;transform:rotate(-2deg) scale(1.03);box-shadow:0 12px 28px rgba(217,31,69,.3);margin:6px 0 18px}.s .ticker>div{display:flex;width:max-content;animation:tick 30s linear infinite}.s .ticker span{margin:0 18px;font-weight:700;white-space:nowrap}@keyframes tick{to{transform:translateX(-50%)}}.s .grid .card{background:linear-gradient(#fff,#fff) padding-box,linear-gradient(140deg,#ffb199,#e62e4d55,#d6338a) border-box;border:2px solid transparent}.s .grid .card .ico{transition:transform .4s}.s .grid .card:hover .ico{transform:scale(1.2) rotate(-10deg)}@media(prefers-reduced-motion:reduce){.s .ticker>div{animation:none}}
.s .plans{display:flex!important;flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x mandatory;gap:16px;padding:22px 4px 26px;scrollbar-width:none;position:relative}.s .plans::-webkit-scrollbar{display:none}.s .plans>.card{flex:0 0 min(78%,270px);scroll-snap-align:center;animation:none}
.s section h2{text-shadow:none;color:#35102a;letter-spacing:-.02em}.s section h2::after{content:"";display:block;width:70px;height:5px;border-radius:9px;margin:10px auto 0;background:linear-gradient(90deg,#ff7a59,#e62e4d,#a3127a)}.s .badge{background:linear-gradient(90deg,#ff7a59,#e62e4d,#a3127a)!important;color:#fff!important;border:0!important;box-shadow:0 6px 16px rgba(230,46,77,.3)}.s .btn{border-radius:99px;background:linear-gradient(90deg,#f0445a,#d91f6a)!important;color:#fff!important;box-shadow:0 8px 20px rgba(217,31,69,.32)!important}.s header.hero .btn+.btn{background:#fff!important;color:#d91f45!important}.s .ticker ~ main .card,.s .plans>.card{box-shadow:0 14px 34px rgba(163,18,90,.12);border-radius:26px}
.s .ex{text-align:center}.s .ex input{width:100%;max-width:420px;padding:13px 18px;border-radius:99px;border:2px solid #f3a0ae;font:inherit;margin:8px 0}.s .exgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:14px 0;align-items:start}.s .ex article{position:relative;padding:16px 10px;border-radius:24px;animation:none}.s .ex img{width:82px;height:82px;border-radius:50%;object-fit:cover;border:3px solid #e62e4d}.s .ex .save{position:absolute;top:8px;right:10px;border:0;background:none;font-size:26px;color:#e62e4d;cursor:pointer}.s .tags{display:flex;gap:4px;justify-content:center;flex-wrap:wrap;margin-bottom:10px}.s .tags span{background:#ffe9ee;border-radius:99px;padding:2px 9px;font-size:11px}.s .more button{margin:4px;border:1px solid #f3a0ae;background:#fff;border-radius:99px;padding:6px 12px;cursor:pointer}.s .safe{max-width:460px;margin:20px auto;padding:22px;border-radius:24px;display:grid;gap:10px;justify-items:center}.s .safe a{text-decoration:none}.s .sos{color:#b00020;font-weight:800;border:2px solid #b00020;border-radius:99px;padding:10px 20px}
`;

const cats = ["Travel", "Gym", "Movie", "Shopping", "Events", "Study", "Coffee"];
const buddies = [
  ["Aarav", "Gym", "Delhi"], ["Meera", "Travel", "Jaipur"], ["Kabir", "Movie", "Mumbai"],
  ["Isha", "Study", "Pune"], ["Rohan", "Coffee", "Noida"], ["Sana", "Events", "Bengaluru"], ["Neha", "Shopping", "Delhi"],
];
const states = "Andhra Pradesh,Arunachal Pradesh,Assam,Bihar,Chhattisgarh,Goa,Gujarat,Haryana,Himachal Pradesh,Jharkhand,Karnataka,Kerala,Madhya Pradesh,Maharashtra,Manipur,Meghalaya,Mizoram,Nagaland,Odisha,Punjab,Rajasthan,Sikkim,Tamil Nadu,Telangana,Tripura,Uttar Pradesh,Uttarakhand,West Bengal".split(",");
const pages = ["Home", "How it works", "Pricing", "Testimonials", "Login", "Sign up"];

const pins = [["Delhi",77.21,28.61],["Mumbai",72.88,19.08],["Bengaluru",77.59,12.97],["Hyderabad",78.49,17.39],["Chennai",80.27,13.08],["Kolkata",88.36,22.57],["Pune",73.86,18.52],["Ahmedabad",72.57,23.02],["Jaipur",75.79,26.91],["Lucknow",80.95,26.85],["Guwahati",91.74,26.14],["Kochi",76.27,9.93]];

// Local file first, then the online dataset
const MAP_URLS = ["/india-states.geojson", "https://raw.githubusercontent.com/india-in-data/india-states-2019/master/india_states.geojson"];

async function loadMap() {
  for (const url of MAP_URLS) {
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok && data.features?.length) return data;
    } catch {}
  }
  throw new Error("map");
}

function buildMap(geo) {
  const polys = (g) => (g.type === "Polygon" ? [g.coordinates] : g.coordinates);
  const k = Math.cos((22 * Math.PI) / 180);
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  geo.features.forEach((f) => polys(f.geometry).forEach((p) => p[0].forEach(([lon, lat]) => {
    x0 = Math.min(x0, lon * k); x1 = Math.max(x1, lon * k);
    y0 = Math.min(y0, lat); y1 = Math.max(y1, lat);
  })));
  const z = 500 / (x1 - x0);
  const xy = (lon, lat) => [+((lon * k - x0) * z).toFixed(1), +((y1 - lat) * z).toFixed(1)];
  const shapes = {};
  geo.features.forEach((f) => {
    const name = f.properties.ST_NM || f.properties.st_nm || f.properties.name;
    shapes[name] = (shapes[name] || "") + polys(f.geometry).map((p) => p.map((ring) => "M" + ring.map((c) => xy(c[0], c[1]).join(",")).join("L") + "Z").join("")).join("");
  });
  return { shapes: Object.entries(shapes), xy, height: (y1 - y0) * z };
}

function IndiaMap({ active, onPick }) {
  const [map, setMap] = useState(null);
  const [failed, setFailed] = useState(false);
  const [tries, setTries] = useState(0);
  const [name, setName] = useState("");
  useEffect(() => {
    setFailed(false);
    loadMap().then((geo) => setMap(buildMap(geo))).catch(() => setFailed(true));
  }, [tries]);
  if (failed) return <div><p>The map couldn’t load. Please check your internet connection.</p><button className="btn" onClick={() => setTries(tries + 1)}>Try again</button></div>;
  if (!map) return <p>Loading map…</p>;

  const shown = name || active;
  const ordered = active ? [...map.shapes.filter(([n]) => n !== active), ...map.shapes.filter(([n]) => n === active)] : map.shapes;
  return (
    <div id="india-map-view" className={active ? "has-pick" : ""} style={{ minWidth: 0, textAlign: "center" }}>
      <p role="status" className="mapname">{shown ? `📍 ${shown}` : "Point or click a state"}</p>
      <svg viewBox={`-12 -12 524 ${map.height + 24}`} style={{ width: "100%" }} role="img" aria-label="Interactive map of India" onMouseLeave={() => setName("")}>
        {ordered.map(([n, d]) => (
          <path
            key={n}
            className={`state${active === n ? " selected" : ""}`}
            d={d}
            fillRule="evenodd"
            onMouseEnter={() => setName(n)}
            onClick={() => { const next = active === n ? "" : n; setName(next); onPick?.(next); }}
          >
            <title>{n}</title>
          </path>
        ))}
        {pins.map(([n, lon, lat], i) => {
          const [x, y] = map.xy(lon, lat);
          return (
            <g key={n} transform={`translate(${x},${y})`}>
              <title>{n}</title>
              <circle className="pulse" r="6" style={{ animationDelay: `${i * 0.2}s` }} />
              <circle r="4.5" fill="#ff0d21" stroke="#fff" strokeWidth="1.5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const steps = {
  need: [
    ["📝", "Post Your Plan", "Share what you want to do, whether it’s hitting the gym, exploring the city, catching a movie, travelling or enjoying coffee."],
    ["✅", "Choose a Verified Saathi", "Find verified saathis nearby who share your interests. Browse their profiles and choose the right person."],
    ["💬", "Connect & Negotiate", "Accept a saathi and start a private chat. Discuss your plan, decide the details and set your own price."],
    ["🎉", "Meet Up & Enjoy", "Meet your saathi, enjoy the experience and share your feedback."],
  ],
  be: [
    ["👤", "Set Up Your Profile", "Tell people who you are, what activities you enjoy and where you are located."],
    ["🔍", "Browse Nearby Plans", "Explore activity requests posted by people nearby. Filter plans by interest, location or category."],
    ["💰", "Accept Plans & Earn", "Connect with people nearby, accept plans that match your availability, set your own rates and earn money."],
    ["⭐", "Meet Up & Enjoy", "Meet your client, provide a great experience and build your reputation through ratings and reviews."],
  ],
};

function HowItWorks() {
  return (
    <section className="hiw" id="how">
      <span className="badge">HOW IT WORKS</span>
      <h2 className="title">Simple to start, <span>built for real connections</span></h2>
      <p className="sub"><Brand /> works for two kinds of people — those who have a plan and need a saathi, and those who love making new connections.</p>
      <div className="cols">
        {[["need", "I need a Saathi", "#78041b", "#fff"], ["be", "I want to be a Saathi", "#f20014", "#3d0005"]].map(([key, title, color, on]) => (
          <div key={key} style={{ "--c": color, "--on": on }}>
            <h3>{title}</h3>
            <ol>
              {steps[key].map(([icon, head, text], i) => (
                <li key={head}>
                  <span className="num">0{i + 1}</span>
                  <div className="step">
                    <h4><span aria-hidden="true">{icon}</span> {head}</h4>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}

// [icon, name, description, sample price per hour, icon background]
const services = [
  ["🌃","Nightout","Safe and fun company for your night out.",499,"#ede9fe"],
  ["🎬","Movie","Enjoy movies with great company.",299,"#fee2e2"],
  ["🛍️","Shopping","Find a shopping partner for a better experience.",349,"#fce7f3"],
  ["🪩","Clubbing","Your go-to partner for a great night.",599,"#e0e7ff"],
  ["✈️","Travel","A trusted companion for every journey.",499,"#e0f2fe"],
  ["🎮","Gaming","Level up with a skilled gaming partner.",249,"#f3e8ff"],
  ["💃","Dance","Move to the beat with a dance partner.",399,"#ffe4e6"],
  ["🏋️","Fitness","Find motivation and a partner for your fitness goals.",299,"#fcdce2"],
  ["🚗","Driving","Reliable driving assistance whenever you need it.",399,"#ffd5d8"],
  ["🗣️","Language","Practice and learn new languages together.",249,"#fbccd5"],
  ["📸","Photography","Capture memorable moments with a photography partner.",449,"#fef9c3"],
  ["🗺️","City Explorer","Discover hidden gems and local places.",349,"#fad1d9"],
  ["💼","Interview","Prepare for interviews with mock sessions and practice.",399,"#dbeafe"],
  ["☕","Cafe","Enjoy great conversations over coffee.",249,"#fec7cc"],
  ["🚘","Car Pooling","Share rides and travel together.",199,"#ecfccb"],
];
const helpers = [["Aarav","Delhi",0],["Meera","Jaipur",50],["Kabir","Mumbai",100]];

function Booking({ service, onBack }) {
  const [who, setWho] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [hours, setHours] = useState(1);
  const [note, setNote] = useState("");
  const [icon, name, text, price] = service;
  const rate = price + (who ? who[2] : 0);
  const submit = () =>
    setNote(!who ? "Please select a saathi." : !date || !time || !place.trim() ? "Please add date, time and a public meeting place." : `Demo request for ${who[0]} on ${date} at ${time}. Nothing has been sent or charged.`);
  return (
    <main className="w">
      <button onClick={onBack}>← All categories</button>
      <h2>{icon} Book a {name} Saathi</h2>
      <p>{text}</p>
      <h3>Available saathis (sample)</h3>
      <div className="grid">
        {helpers.map((h) => (
          <button key={h[0]} className="card" aria-pressed={who === h} style={who === h ? { borderColor: "var(--t)", borderWidth: 3, borderRadius: 20 } : { borderRadius: 20 }} onClick={() => { setWho(h); setNote(""); }}>
            <strong>{h[0]}</strong><br />{h[1]}<br />₹{price + h[2]} per hour
          </button>
        ))}
      </div>
      <div className="form">
        <h3>Booking details</h3>
        <input type="date" aria-label="Date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input type="time" aria-label="Time" value={time} onChange={(e) => setTime(e.target.value)} />
        <input aria-label="Meeting place" placeholder="Public meeting place" value={place} onChange={(e) => setPlace(e.target.value)} />
        <select aria-label="Hours" value={hours} onChange={(e) => setHours(Number(e.target.value))}>
          {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} hour{n > 1 ? "s" : ""}</option>)}
        </select>
        <strong>Estimated total: ₹{rate * hours}</strong>
        <button className="btn" onClick={submit}>Confirm booking</button>
        <p role="status">{note}</p>
      </div>
    </main>
  );
}

// [title, icon path, description]
const features = [
  ["Location-Based Discovery","M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z","Find saathis and plans in your city."],
  ["Private Real-Time Chat","M4 5h16v11H9l-5 4zM8 9h8M8 12h5","Discuss your plan privately before you meet."],
  ["Verified Profiles","M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4","ID checks to help you know who you’re meeting."],
  ["Instant Notifications","M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4","Know as soon as someone replies or accepts your plan."],
  ["Activity-Based Feed","M4 5h5v5H4zM4 14h5v5H4zM13 6h7M13 9h4M13 15h7M13 18h4","Browse plans by what you love doing."],
  ["Flexible Plans","M4 6h16v14H4zM4 10h16M8 3v4M16 3v4","Choose your date, time and number of hours."],
];

function WhySangMate() {
  return (
    <section className="cat why">
      <span className="badge">WHY <Brand /></span>
      <h2 className="title">Built for real connections, built for <span>meaningful companionship</span></h2>
      <p className="sub">Here’s what we’re building to help you find company, plan together and meet with confidence.</p>
      <div className="grid three">
        {features.map(([title, d, text]) => (
          <article className="card" key={title}>
            <span className="ico" style={{ background: "var(--l)" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#78041b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const earnings = [
  ["Hangout & Companionship", "₹500 – ₹1,500/hr", ""],
  ["Events & Outings", "₹1,000 – ₹2,000/hr", ""],
  ["Set Your Own Rates", "Full Flexibility", "You decide what to charge."],
];

function ForSaathis({ onStart }) {
  return (
    <section className="fs" id="saathis">
      <div className="w fs-cols">
        <div>
          <span className="pill">🌿 FOR SAATHIS</span>
          <h1>Turn your free time into <span className="coral">real income</span></h1>
          <p>Join <Brand />, India’s growing social platform. Set your own rates, choose your activities, and earn up to ₹2,000/hr on your terms.</p>
          <div className="stats">
            {[["₹2K/hr", "Per Hour (up to)"], ["28", "States we aim to reach"], ["₹299", "Join From"]].map(([n, l]) => (
              <div className="glass" key={l}><strong className="coral">{n}</strong><br />{l}</div>
            ))}
          </div>
          <button className="cta" onClick={onStart}>Start Earning Today →</button>
        </div>
        <div className="glass panel">
          <h2>How Saathis Earn</h2>
          {earnings.map(([title, rate, note]) => (
            <div className="glass" key={title}>
              <h3>{title}</h3>
              <strong className="coral">{rate}</strong>
              {note && <p>{note}</p>}
            </div>
          ))}
          <small>Sample rates. Earnings depend on bookings and are not guaranteed.</small>
        </div>
      </div>
      <div className="w benefits">
        {["Verified Profiles", "Direct Payments", "Flexible Hours"].map((b) => <span className="glass" key={b}>✓ {b}</span>)}
      </div>
    </section>
  );
}

// [name, price, original, validity, features, button, icon colour, ribbon, border colour]
const plans = [
  ["Basic",299,499,"3 Months",["Browse Saathi discovery feed","View Saathi profiles","Post up to 5 plan requests/month","Standard position in discovery feed"],"Get Basic","#78041b","",""],
  ["Standard",399,999,"6 Months",["Everything in Basic","Post up to 10 plan requests/month","View social profile links","Priority placement in discovery","Standard membership badge"],"Get Standard","#2563eb","",""],
  ["Premium",599,1599,"12 Months",["Everything in Standard","Post up to 15 plan requests/month","Higher priority placement","Premium badge on profile","Better discovery visibility"],"Go Premium","#f20014","MOST POPULAR","#f20014"],
  ["Star Member",799,2999,"Lifetime Access",["Everything in Premium","Unlimited plan requests","Pinned to top of discovery","Star badge on profile","Featured in Top Saathis section"],"Become a Star","#7c3aed","BEST VALUE","#7c3aed"],
];

function Pricing({ loggedIn, onSignup }) {
  const [note, setNote] = useState("");
  const row = useRef(null);
  const hold = useRef(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const el = row.current;
      if (!el || Date.now() < hold.current || el.children.length < 2) return;
      const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
      el.scrollTo({ left: end ? 0 : el.scrollLeft + step, behavior: "smooth" });
    }, 2800);
    return () => clearInterval(id);
  }, []);
  const pause = () => { hold.current = Date.now() + 8000; };
  return (
    <section className="cat price-sec" id="pricing">
      <span className="badge">PRICING</span>
      <h2 className="title">Simple, transparent plans for everyone</h2>
      <p className="sub">No hidden fees. Pick the plan that fits your pace.</p>
      <div className="plans" ref={row} onPointerDown={pause} onPointerMove={pause} onTouchMove={pause} onWheel={pause}>
        {plans.map(([name, price, was, validity, list, label, colour, ribbon, border]) => (
          <article className="card" key={name} style={border ? { border: `2px solid ${border}` } : undefined}>
            {ribbon && <span className="ribbon" style={{ background: border, color: name === "Premium" ? "#3d0005" : "#fff" }}>{ribbon}</span>}
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={colour} strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" /></svg>
            <h3>{name}</h3>
            <div><strong className="amount">₹{price}</strong> <s>₹{was}</s></div>
            {parseInt(validity, 10) > 0 && <small>≈ ₹{Math.round(Number(String(price).replace(/,/g, "")) / parseInt(validity, 10))} per month</small>}
            <span className="price">Save ₹{was - price} ({Math.round((1 - price / was) * 100)}% off)</span>
            <span>{validity}</span>
            <ul>{list.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            <button className="btn" onClick={() => (loggedIn ? setNote(`${name} selected. Demo only: no payment has been taken.`) : onSignup())}>{label}</button>
          </article>
        ))}
      </div>
      <p role="status">{note}</p>
    </section>
  );
}

// Fill in only real reviews, with each person's permission. photo: "/reviews/name.jpg", stars: 1-5
// Sample preview portraits (inline JPEG so Sangmate.jsx works standalone; replace with real member photos before launch).
const sampleReviewPhotos = [
  "data:image/jpeg;base64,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",
  "data:image/jpeg;base64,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",
  "data:image/jpeg;base64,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",
  "data:image/jpeg;base64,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",
  "data:image/jpeg;base64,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",
  "data:image/jpeg;base64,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"
];
const reviews = ["Gaming Saathi · Bangalore","Shopping Saathi · Delhi","Gym Saathi · Pune","Travel Saathi · Hyderabad","Dance & Nightout Saathi · Chennai","Cafe Saathi · Mumbai"]
  .map((role, i) => ({ name: ["Rahul Sinha","Divya Nair","Arjun Mehta","Sneha Pillai","Kavya Das","Priya Sharma"][i], role, photo: sampleReviewPhotos[i], stars: 5, sample: false, text: [
    "Example review: picking a game and a time was easy.",
    "Example review: shopping felt more fun with company.",
    "Example review: having a partner kept the workout going.",
    "Example review: the city walk was relaxed and well planned.",
    "Example review: a lively evening with good company.",
    "Example review: a nice chat over coffee.",
  ][i] }));

function Testimonials() {
  const n = reviews.length;
  const fit = () => (window.innerWidth < 600 ? 1 : window.innerWidth < 960 ? 2 : 3);
  const [view, setView] = useState(fit);
  const [start, setStart] = useState(0);
  const [shift, setShift] = useState(0);
  const [paused, setPaused] = useState(false);
  const move = (d) => setShift((v) => v || d);

  useEffect(() => {
    const onResize = () => setView(fit());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  useEffect(() => {
    if (paused || shift) return;
    const t = setTimeout(() => move(1), 3000);
    return () => clearTimeout(t);
  }, [paused, shift, start]);
  useEffect(() => {
    if (!shift) return;
    const t = setTimeout(() => { setStart((v) => v + shift); setShift(0); }, 600);
    return () => clearTimeout(t);
  }, [shift]);

  const mod = (i) => ((i % n) + n) % n;
  return (
    <section className="cat tm" id="stories">
      <span className="badge">TESTIMONIALS</span>
      <h2 className="title">Saathi stories</h2>
      <p className="sub">Reviews from <Brand /> members will appear here.</p>
      <div className="tm-row">
        <button aria-label="Previous" onClick={() => move(-1)}>‹</button>
        <div className="tm-window" onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)} onPointerLeave={() => setPaused(false)}>
          <div className="tm-track" style={{ transform: `translateX(-${((1 + shift) * 100) / view}%)`, transition: shift ? "transform .6s ease" : "none" }}>
            {Array.from({ length: view + 2 }, (_, k) => {
              const pos = start + k - 1;
              const x = reviews[mod(pos)];
              return (
                <div className="tm-cell" key={pos} style={{ flexBasis: `${100 / view}%` }}>
                  <article>
                    {x.photo ? <img src={x.photo} alt={x.name} /> : <span className="face" aria-hidden="true"><svg width="44" height="44" viewBox="0 0 24 24" fill="#3d0005"><circle cx="12" cy="8" r="4.5" /><path d="M3 22c0-5 4-8 9-8s9 3 9 8z" /></svg></span>}
                    {x.sample && <div className="tag">SAMPLE</div>}
                    <h3>{x.name}</h3>
                    <small>{x.role}</small>
                    {x.stars > 0 && <div className="stars" aria-label={`${x.stars} out of 5 stars`}>{"★".repeat(x.stars)}</div>}
                    <p>{x.text || "Sample card: a real member’s review goes here."}</p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
        <button aria-label="Next" onClick={() => move(1)}>›</button>
      </div>
      <div className="dots">
        {reviews.map((x, i) => (
          <button key={i} aria-label={`Show card ${i + 1}`} className={mod(start) === i ? "live" : ""} onClick={() => { setShift(0); setStart(i); }} />
        ))}
      </div>
    </section>
  );
}

const Brand = () => <span className="bm">Sang<i>Mate</i></span>;
const footerCols = [
  ["PRODUCT", ["How It Works", "Categories", "Pricing", "Become a Saathi"]],
  ["COMPANY", ["About Us", "Blog", "Careers", "Contact Us"]],
  ["SUPPORT", ["FAQ", "Safety Center", "Code of Conduct", "Help Center"]],
  ["LEGAL", ["Privacy Policy", "Terms of Service", "Refund Policy", "Disclaimer"]],
];
// Add your real profile links here
const socials = [
  ["Facebook", "", "M14 8h3V4h-3c-3 0-4 2-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z"],
  ["Instagram", "", "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 6.5v.1"],
  ["Email", "mailto:support@sangmate.in", "M3 5h18v14H3zM3 6l9 7 9-7"],
];

function Footer({ onOpen }) {
  const link = (label, text = label) => <button key={text} className="fl" onClick={() => onOpen(label)}>{text}</button>;
  return (
    <footer className="foot">
      <div className="w cols">
        <div>
          <div className="brand"><Brand /></div>
          <p>A social companion platform made in India, for finding company for your plans, from coffee and concerts to trips and adventures.</p>
          <div className="soc">
            {socials.map(([n, url, d]) => (
              <a key={n} aria-label={n} title={n} href={url || undefined}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
              </a>
            ))}
          </div>
        </div>
        {footerCols.map(([head, items]) => (
          <div key={head}>
            <h4>{head}</h4>
            {items.map((x) => link(x))}
          </div>
        ))}
      </div>
      <div className="w bottom">
        <div>© 2026 <Brand />. All rights reserved.<br /><a href="mailto:support@sangmate.in">support@sangmate.in</a></div>
        <div>
          {link("Terms of Service", "Terms")}{link("Privacy Policy", "Privacy")}{link("Refund Policy", "Refunds")}{link("Disclaimer")}{link("Code of Conduct")}
        </div>
      </div>
    </footer>
  );
}

function Welcome({ onClose, onJoin }) {
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  return (
    <div className="pop" role="dialog" aria-modal="true" aria-label="Welcome to SangMate">
      {Array.from({ length: 36 }, (_, i) => (
        <span key={i} className="bit" aria-hidden="true" style={{ left: `${(i * 37) % 100}%`, background: ["#ff0d21", "#da2d50", "#60a5fa", "#f472b6", "#fa1528"][i % 5], animationDelay: `-${(i % 9) * 0.7}s`, animationDuration: `${5 + (i % 4)}s` }} />
      ))}
      <div className="box">
        <button className="x" aria-label="Close" autoFocus onClick={onClose}>✕</button>
        <div className="small">WE’RE JUST GETTING STARTED</div>
        <div className="big">Be an Early</div>
        <div className="mid">SAATHI</div>
        <div className="small">ON <Brand /></div>
        <h2>A big welcome, and thank you for stopping by.</h2>
        <p>Together, we’re building meaningful connections, creating new experiences, and making every moment special.</p>
        <div className="offer"><strong>MEMBERSHIP PLANS</strong><br />Starting at ₹299</div>
        <div className="nums">
          {[["15", "Activities"], ["18+", "Adults only"], ["4", "Plans"]].map(([n, l]) => <div key={l}><b>{n}</b><br />{l}</div>)}
        </div>
        <button className="btn" onClick={onJoin}>Be a part of <span>SangMate</span></button>
      </div>
    </div>
  );
}

// List only rewards you can really give
const prizes = ["5 Extra Plan Posts", "10% OFF Membership", "Mystery Reward", "50% OFF Membership", "30% OFF Membership", "Special Gift"];
const readSpin = () => { try { return localStorage.getItem("sm-spin") || ""; } catch { return ""; } };

function Spin({ loggedIn, onClose, onLogin }) {
  const [saved] = useState(readSpin);
  const [prize, setPrize] = useState(saved);
  const [turn, setTurn] = useState(0);
  const [done, setDone] = useState(Boolean(saved));
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (!spinning) return;
    const t = setTimeout(() => { setSpinning(false); setDone(true); }, 4700);
    return () => clearTimeout(t);
  }, [spinning]);

  const spin = () => {
    if (!loggedIn) return onLogin();
    if (prize || spinning) return;
    const i = Math.floor(Math.random() * prizes.length);
    try { localStorage.setItem("sm-spin", prizes[i]); } catch {}
    setPrize(prizes[i]);
    setSpinning(true);
    setTurn(360 * 6 + 360 - (i * 60 + 30));
  };
  return (
    <div className="pop spin" role="dialog" aria-modal="true" aria-label="Spin to win" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      {done && !saved && Array.from({ length: 36 }, (_, i) => (
        <span key={i} className="bit" aria-hidden="true" style={{ left: `${(i * 37) % 100}%`, background: ["#ff0d21", "#da2d50", "#ff5c7a", "#fa1528"][i % 4], animationDelay: `-${(i % 9) * 0.5}s`, animationDuration: `${3 + (i % 3)}s` }} />
      ))}
      <div className="box">
        <button type="button" className="x" aria-label="Close" onClick={onClose}>✕</button>
        {done ? (
          <div role="status">
            <div className="gift">🎁</div>
            <h2>Congratulations!</h2>
            <p>You won</p>
            <div className="won">{prize}</div>
            <p>Take a screenshot and keep it safe to claim your reward.</p>
            <button type="button" className="btn" onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            <div className="gift">🎁</div>
            <h2>Your Free Spin Is Waiting!</h2>
            <p>{loggedIn ? "Tap SPIN to reveal your reward!" : <>Login to <Brand /> and spin to win exciting rewards!</>}</p>
            <div className="wrap">
              <span className="pin" aria-hidden="true">▼</span>
              <div className="wheel" style={{ transform: `rotate(${turn}deg)` }}>
                {prizes.map((p, i) => <span key={p} style={{ transform: `rotate(${i * 60 + 30}deg)` }}><b>{p}</b></span>)}
              </div>
              <button type="button" className="hub" onClick={spin} disabled={Boolean(prize) || spinning}>SPIN</button>
            </div>
            <button type="button" className="unlock" onClick={spin} disabled={Boolean(prize) || spinning}>
              {spinning ? "Spinning…" : loggedIn ? "SPIN NOW" : "LOGIN TO SPIN"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// [activity, icon, avatar letter, left %, top %, line end x, line end y]
const floats = [["Movie","🎬","K",0,6,70,60],["Travel","✈️","M",68,2,350,45],["Gym","🏋️","A",70,42,355,260],["Shopping","🛍️","N",0,50,60,300],["Coffee","☕","R",62,82,330,450]];

// Your own photos: put files in public/avatars and add paths here, e.g. K: "/avatars/kabir.jpg"
const photos = {
  Aarav: sampleReviewPhotos[2],
  Meera: sampleReviewPhotos[3],
  Kabir: sampleReviewPhotos[0],
  K: sampleReviewPhotos[0],
  M: sampleReviewPhotos[3],
  A: sampleReviewPhotos[2],
  N: sampleReviewPhotos[1],
  R: sampleReviewPhotos[5],
};
const looks = [["#da2e3c","#3e0b0f","#78041b"],["#e46570","#5b1016","#ff0d21"],["#c2222f","#111111","#2563eb"],["#f17d87","#4a0d12","#7c3aed"],["#d92a38","#440c11","#db2777"]];

function Face({ id, k }) {
  if (photos[id]) return <img className="av2" src={photos[id]} alt="" />;
  const [skin, hair, top] = looks[k % looks.length];
  return (
    <svg className="av2" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" fill="#fad1d9" />
      {k % 2 === 1 && <path d="M8 34V17a12 12 0 0 1 24 0v17z" fill={hair} />}
      <path d="M6 40c1-10 7-12 14-12s13 2 14 12z" fill={top} />
      <circle cx="20" cy="18" r="9.5" fill={skin} />
      <path d="M10 18C9 4 31 4 30 18c-3-7-13-4-20 0z" fill={hair} />
      <path d="M16.5 18v.5M23.5 18v.5M16.5 22.5q3.5 3 7 0" stroke="#5b1016" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function HeroVisual({ onPick }) {
  const acts = [["Movie", "🎬"], ["Gym", "🏋️"], ["Shopping", "🛍️"], ["Cafe", "☕"], ["Travel", "✈️"], ["Dance", "💃"]];
  return (
    <div className="orbit">
      <div className="ring" />
      <div className="mini">
        <b>Sang<em>Mate</em></b>
        <span className="pulse">♥</span>
        <strong>Har plan ke liye ek saathi</strong>
        <button className="btn" onClick={() => onPick("Movie")}>Find</button>
      </div>
      {acts.map(([n, icon], i) => (
        <button key={n} className={`act a${i}`} onClick={() => onPick(n)}><span>{icon}</span>{n}<br />Saathi</button>
      ))}
      {[0, 1, 2, 3].map((i) => <img key={i} className={`face f${i}`} src={sampleReviewPhotos[i]} alt="Sample profile" />)}
    </div>
  );
}

function LoveBg() {
  return (
    <div className="lovebg" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37) % 96}%`, fontSize: 22 + (i % 4) * 16, animationDelay: `-${i * 1.7}s`, animationDuration: `${12 + (i % 5) * 3}s` }}>♥</i>
      ))}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("Home");
  const [cat, setCat] = useState("");
  const [city, setCity] = useState("");
  const [msg, setMsg] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [pending, setPending] = useState("");
  const [service, setService] = useState(null);
  const [info, setInfo] = useState("");
  const [welcome, setWelcome] = useState(true);
  const [wheel, setWheel] = useState(false);
  const [badge, setBadge] = useState(true);
  const [menu, setMenu] = useState(false);
  const [role, setRole] = useState("Book a Saathi");
  const [pickedState, setPickedState] = useState("");
  const go = (p) => {
    setMsg("");
    if (p !== "Login" && p !== "Sign up") setPending("");
    if (["How it works", "For Saathis", "Pricing", "Testimonials"].includes(p)) {
      setPage("Home");
      setTimeout(() => document.getElementById({ "How it works": "how", "For Saathis": "saathis", Pricing: "pricing", Testimonials: "stories" }[p])?.scrollIntoView({ behavior: "smooth" }), 0);
      return;
    }
    setPage(p);
    window.scrollTo(0, 0);
  };
  const list = buddies.filter((b) => (!cat || b[1] === cat) && b[2].toLowerCase().includes(city.trim().toLowerCase()));

  const book = (item) => {
    setService(item);
    if (loggedIn) return go("Booking");
    go("Login");
    setPending(item[1]);
  };

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".s section").forEach((el) => { el.classList.add("reveal"); io.observe(el); });
    return () => io.disconnect();
  }, [page]);

  useEffect(() => {
    const glow = (e) => {
      if (e.pointerType !== "mouse") return;
      ["section", ".card, .step, article, .glass"].forEach((sel) => {
        const el = e.target.closest?.(sel);
        if (!el) return;
        const box = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - box.left}px`);
        el.style.setProperty("--y", `${e.clientY - box.top}px`);
      });
    };
    document.addEventListener("pointermove", glow);
    return () => document.removeEventListener("pointermove", glow);
  }, []);

  const openLink = (label) => {
    if (label === "Become a Saathi") { setRole(label); return go("Sign up"); }
    if (label === "Safety Center") return go("Safety");
    if (label === "How It Works") return go("How it works");
    const id = { Categories: "cats", Pricing: "pricing" }[label];
    if (id) {
      go("Home");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 0);
      return;
    }
    setInfo(label);
    go("Info");
  };

  const auth = () => {
    const val = (l) => document.querySelector(`.s .form [aria-label="${l}"]`)?.value.trim() || "";
    if (page === "Sign up" && !val("Name")) return setMsg("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(val("Email"))) return setMsg("Please enter a valid email.");
    if (val("Password").length < 6) return setMsg("Password needs at least 6 characters.");
    if (page === "Sign up" && !document.getElementById("adult").checked) return setMsg("Please confirm you are 18 or older.");
    const wasSpin = pending === "__spin__";
    setLoggedIn(true);
    go(pending && !wasSpin ? "Booking" : "Home");
    if (wasSpin) setWheel(true);
  };

  const Cards = ({ items }) => (
    <div className="grid">
      {items.map(([n, c, t]) => (
        <div className="card" key={n}>
          <div className="av">{n[0]}</div>
          <h3>{n}</h3>
          <p>{c} saathi, {t}</p>
          <button className="btn" onClick={() => go("Sign up")}>Send request</button>
        </div>
      ))}
    </div>
  );

  const filters = (
    <>
      <select aria-label="Activity" value={cat} onChange={(e) => setCat(e.target.value)}>
        <option value="">All activities</option>
        {cats.map((c) => <option key={c}>{c}</option>)}
      </select>
      <input aria-label="City" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
    </>
  );

  return (
    <div className="s">
      <style>{css}</style>
      <LoveBg />
      <nav className="w">
        <span className="logo"><Brand /></span>
        <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? "✕" : "☰"}</button>
        <div className={menu ? "menu open" : "menu"} onClick={() => setMenu(false)}>
          {pages.map((p) => (
            <button key={p} className={page === p ? "on" : ""} onClick={() => go(p)}>{p}</button>
          ))}
        </div>
      </nav>

      {page === "Home" && (
        <>
          <header className="hero" onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
            e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
          }}>
            <div className="heroL">
            <div className="pill"><i />Har plan, apni company</div>
            <h1 className="hl">Har plan ke liye<br /><em>ek saathi<span aria-hidden="true">♥</span></em></h1>
            <p style={{ fontSize: 20, fontWeight: 700, display: "flex", flexWrap: "wrap", gap: "8px 24px", justifyContent: "center" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f20014" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="4" /><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M18 15c3 1 4 3 4 6" /></svg>Meet your match for any plan.</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f20014" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" /></svg>Book with ease.</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f20014" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21C5 16 3 13 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 4-2 7-9 12z" /></svg>Enjoy the moment.</span>
            </p>
            <p style={{ maxWidth: 680, margin: "16px auto" }}><Brand /> helps you find friendly company for the things you love, whether it’s a quick coffee, a live show, a workout or a weekend trip. Have some free time? Become a Saathi and earn while you meet new people.</p>
            <p style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn" onClick={() => go("Find Buddy")}>Book a Saathi</button>
              <button className="btn" style={{ background: "#fff" }} onClick={() => { setRole("Become a Saathi"); go("Sign up"); }}>Become a Saathi</button>
            </p>
            <div className="search">
              {filters}
              <button className="btn" onClick={() => go("Find Buddy")}>Search</button>
            </div>
            </div>
            <HeroVisual onPick={(c) => { setCat(c); setCity(""); go("Find Buddy"); }} />
          </header>
          <div className="ticker" aria-hidden="true">
            <div>
              {[0, 1].map((k) => ["☕ Coffee", "🎬 Movie", "✈️ Travel", "🏋️ Gym", "💃 Dance", "🛍️ Shopping", "🎮 Gaming", "📸 Photography"].map((t) => <span key={k + t}>{t} Saathi</span>))}
            </div>
          </div>
          <main className="w">
            <section style={{ textAlign: "center", marginBottom: 32 }}>
              <h2 style={{ fontSize: "clamp(34px, 6vw, 60px)", fontWeight: 900, lineHeight: 1.1, margin: "32px 0 12px" }}>Your next saathi is already here</h2>
              <p style={{ fontSize: 18, maxWidth: 680, margin: "0 auto 20px" }}>Got a coffee, shopping trip or movie in mind? Share your plan and look for a saathi near you.</p>
              <div className="india">
                <IndiaMap active={pickedState} onPick={setPickedState} />
                <div>
                  <h2>Saathis Across India</h2>
                  <p>From major metropolitan cities to emerging towns, <Brand /> connects you with verified saathis wherever life takes you.</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {states.map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`statepill${pickedState === n ? " active" : ""}`}
                        aria-pressed={pickedState === n}
                        onClick={() => {
                          const next = pickedState === n ? "" : n;
                          setPickedState(next);
                          if (next) document.getElementById("india-map-view")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                        }}
                      >
                        📍 {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
            <HowItWorks />
            <section className="cat" id="cats">
              <span className="badge">WHAT ARE YOU LOOKING FOR?</span>
              <h2 className="title">A Saathi for <span>every plan</span></h2>
              <p className="sub">Whether it’s coffee, travel, movies, shopping, fitness, events, or simply exploring your city, find a trusted saathi in minutes. Real people. Real experiences. New opportunities to connect and earn.</p>
              <div className="grid">
                {services.map((item) => (
                  <article className="card" key={item[1]}>
                    <span className="ico" style={{ background: item[4] }} aria-hidden="true">{item[0]}</span>
                    <h3>{item[1]} Saathi</h3>
                    <p>{item[2]}</p>
                    <span className="price">From ₹{item[3]}/hr (sample)</span>
                    <button className="btn" onClick={() => book(item)}>Book Now →</button>
                  </article>
                ))}
              </div>
            </section>
            <WhySangMate />
            <ForSaathis onStart={() => { setRole("Become a Saathi"); go("Sign up"); }} />
            <Pricing loggedIn={loggedIn} onSignup={() => go("Sign up")} />
            <Testimonials />
          </main>
        </>
      )}

      <main className="w">
        {page === "Find Buddy" && (
          <>
            <h2>Apna saathi dhoondo</h2>
            <div className="search" style={{ margin: 0, padding: 0 }}>{filters}</div>
            {list.length ? <Cards items={list} /> : <p>No saathi found. Try another city or activity.</p>}
          </>
        )}
        {page === "Safety" && (
          <>
            <h2>Safety rules</h2>
            <ul><li>Only adults (18+).</li><li>Meet in public places and tell a friend.</li><li>No romantic or sexual services.</li></ul>
          </>
        )}
        {(page === "Login" || page === "Sign up") && (
          <div className="form card" style={{ margin: "24px auto" }} key={page}>
            <div>
              {["Login", "Sign up"].map((p) => (
                <button key={p} className={page === p ? "on" : ""} onClick={() => go(p)}>{p}</button>
              ))}
            </div>
            <h2>{page === "Login" ? "Welcome back" : <>Join <Brand /></>}</h2>
            {pending === "__spin__" ? <p>Log in or create an account to spin the wheel and win rewards.</p> : pending && <p>Log in or create an account to book a {pending} Saathi.</p>}
            {page === "Sign up" && (
              <>
                <input aria-label="Name" placeholder="Full name" />
                <select aria-label="Role" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option>Book a Saathi</option>
                  <option>Become a Saathi</option>
                </select>
              </>
            )}
            <input aria-label="Email" type="email" placeholder="Email" />
            <input aria-label="Password" type="password" placeholder="Password" />
            {page === "Sign up" && (
              <label><input type="checkbox" id="adult" style={{ flex: "none" }} /> I am 18 or older</label>
            )}
            <button className="btn" onClick={auth}>{page === "Login" ? "Login" : "Create account"}</button>
            <p role="status">{msg}</p>
          </div>
        )}
      </main>

      {page === "Booking" && loggedIn && service && <Booking key={service[1]} service={service} onBack={() => go("Home")} />}

      {page === "Home" && (
        <>
          <section className="boom">
            <span className="chip">🟡 MADE FOR PEOPLE ACROSS INDIA</span>
            <h1>Your next adventure needs a Saathi.</h1>
            <p>Connect, explore, belong. Find companions for every plan, every activity, every day.</p>
            <div className="acts">
              <button className="one" onClick={() => go("Find Buddy")}>🔍 Find Your Saathi</button>
              <button className="two" onClick={() => { setRole("Become a Saathi"); go("Sign up"); }}>Become a Saathi →</button>
            </div>
            <small>Free to create an account. No credit card required.</small>
          </section>
        </>
      )}

      {page === "Info" && (
        <main className="w" style={{ minHeight: 320 }}>
          <h2>{info}</h2>
          <p>This page is being written. For questions, email support@sangmate.in.</p>
        </main>
      )}

      {scrolled && <button className="top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>}

      <Footer onOpen={openLink} />
      {welcome && <Welcome onClose={() => setWelcome(false)} onJoin={() => { setWelcome(false); go("Sign up"); }} />}
      {!welcome && !wheel && badge && (
        <div className="spinbadge">
          <button className="open" aria-label="Open spin to win" onClick={() => setWheel(true)}><span className="ring" /><span className="mark">🎁<small>SPIN</small></span></button>
          <button className="cut" aria-label="Remove spin button" onClick={() => setBadge(false)}>✕</button>
        </div>
      )}
      {wheel && <Spin loggedIn={loggedIn} onClose={() => setWheel(false)} onLogin={() => { setWheel(false); setPending("__spin__"); go("Login"); }} />}
    </div>
  );
}
