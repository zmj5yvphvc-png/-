// ECLIPSE HOLD'EM サーバー（1ファイル版・自動生成）。起動: node server.js
'use strict';
const EMBEDDED_CLIENT = "<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no\">\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black-translucent\">\n<meta name=\"theme-color\" content=\"#0b0a0d\">\n<title>ECLIPSE HOLD'EM</title>\n<link rel=\"icon\" href=\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22%3E%3Ccircle cx=%2220%22 cy=%2220%22 r=%2218%22 fill=%22%23ff6b3d%22/%3E%3Ccircle cx=%2220%22 cy=%2220%22 r=%2214%22 fill=%22%230b0a0d%22/%3E%3C/svg%3E\">\n<style>\n:root{\n  --bg:#0b0a0d; --bg2:#141217; --panel:#1b1820; --panel2:#24202b; --line:#2f2a36;\n  --bone:#efe8dc; --dim:#9c93a3; --faint:#625a69;\n  --corona:#ff6b3d; --corona2:#ffb35c; --ice:#9fe7ff; --good:#5fe0a0; --bad:#ff5d73;\n  --s0:#1d1b24; --s1:#d63a2c; --s2:#2c6bd6; --s3:#24945a;\n  --st:env(safe-area-inset-top,0px); --sb:env(safe-area-inset-bottom,0px);\n  --cw:min(15.2vw, 8.6dvh, 64px); --ch:calc(var(--cw)*1.4);\n  --hw:min(21vw, 10.2dvh, 86px); --hh:calc(var(--hw)*1.4);\n  --mw:min(6.2vw, 3.6dvh, 26px); --mh:calc(var(--mw)*1.4);\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;margin:0;padding:0}\nhtml,body{height:100%;background:var(--bg);color:var(--bone);overflow:hidden;overscroll-behavior:none}\nbody{font-family:-apple-system,\"Hiragino Sans\",\"Hiragino Kaku Gothic ProN\",\"Noto Sans JP\",system-ui,sans-serif;\n  -webkit-font-smoothing:antialiased;touch-action:manipulation;user-select:none;-webkit-user-select:none}\nbutton{font:inherit;color:inherit;background:none;border:0;cursor:pointer;touch-action:manipulation}\ninput{font:inherit;color:var(--bone);background:var(--bg2);border:1px solid var(--line);border-radius:12px;padding:12px 14px;width:100%;font-size:16px;user-select:text;-webkit-user-select:text}\n.num{font-family:\"Avenir Next\",\"Futura\",\"SF Pro Rounded\",-apple-system,sans-serif;font-variant-numeric:tabular-nums;font-weight:700}\n#app{position:fixed;inset:0;overflow:hidden;background:\n  radial-gradient(120% 60% at 50% -10%, rgba(255,107,61,.10), transparent 60%),\n  radial-gradient(80% 50% at 50% 115%, rgba(159,231,255,.06), transparent 60%), var(--bg)}\n\n/* ── 画面遷移 ── */\n.screen{position:absolute;inset:0;display:flex;flex-direction:column;opacity:0;pointer-events:none;\n  transform:translateY(14px) scale(.985);transition:opacity .28s ease, transform .32s cubic-bezier(.2,.8,.2,1)}\n.screen.on{opacity:1;pointer-events:auto;transform:none}\n.scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:calc(var(--st) + 12px) 18px calc(var(--sb) + 96px)}\n.head{display:flex;align-items:center;gap:10px;padding:calc(var(--st) + 10px) 14px 10px}\n.head h2{font-size:19px;letter-spacing:.04em;flex:1}\n.back{width:40px;height:40px;border-radius:50%;background:var(--panel);display:grid;place-items:center;font-size:18px}\n.sec-title{font-size:12px;letter-spacing:.18em;color:var(--dim);margin:22px 2px 10px;text-transform:uppercase}\n\n/* ── タブバー（片手で届く画面下部） ── */\n#tabs{position:fixed;left:0;right:0;bottom:0;z-index:20;display:flex;justify-content:space-around;\n  padding:8px 8px calc(var(--sb) + 8px);background:linear-gradient(to top, rgba(11,10,13,.98) 70%, rgba(11,10,13,0));\n  transition:transform .3s}\n#tabs.hide{transform:translateY(120%)}\n#tabs button{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10.5px;color:var(--faint);padding:6px 0}\n#tabs button svg{width:24px;height:24px}\n#tabs button.on{color:var(--corona2)}\n\n/* ── ロゴ ── */\n.logo{display:flex;flex-direction:column;align-items:center;margin:10px 0 18px}\n.sun{position:relative;width:132px;height:132px}\n.sun .ring{position:absolute;inset:0;border-radius:50%;\n  background:conic-gradient(from 0deg,var(--corona),var(--corona2),#fff3d6,var(--corona2),var(--corona),#ff3d5e,var(--corona));\n  filter:blur(6px);animation:spin 9s linear infinite;opacity:.9}\n.sun .disc{position:absolute;inset:10px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#1d1a22,#050406 70%);\n  box-shadow:inset 0 0 18px rgba(0,0,0,.9)}\n.sun .moon{position:absolute;inset:10px;border-radius:50%;display:grid;place-items:center;font-size:38px;color:var(--corona2)}\n@keyframes spin{to{transform:rotate(360deg)}}\n.logo h1{margin-top:16px;font-family:\"Avenir Next\",\"Futura\",sans-serif;font-weight:800;letter-spacing:.42em;font-size:26px;padding-left:.42em}\n.logo p{color:var(--dim);font-size:12px;letter-spacing:.3em;margin-top:4px}\n\n/* ── 共通パーツ ── */\n.card-panel{background:linear-gradient(180deg,var(--panel),var(--bg2));border:1px solid var(--line);border-radius:18px;padding:14px}\n.me-chip{display:flex;align-items:center;gap:12px}\n.me-chip .nm{font-weight:700;font-size:16px}\n.me-chip .tt{font-size:11px;color:var(--corona2)}\n.bar{height:6px;border-radius:3px;background:var(--line);overflow:hidden;margin-top:6px}\n.bar i{display:block;height:100%;background:linear-gradient(90deg,var(--corona),var(--corona2));border-radius:3px}\n.big-btn{position:relative;display:flex;align-items:center;gap:14px;width:100%;padding:16px;border-radius:18px;margin-top:10px;\n  background:linear-gradient(135deg,var(--panel2),var(--panel));border:1px solid var(--line);text-align:left;overflow:hidden;\n  transition:transform .12s}\n.big-btn:active{transform:scale(.975)}\n.big-btn .ic{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:22px;flex:none;background:rgba(255,255,255,.04)}\n.big-btn b{display:block;font-size:16px}\n.big-btn small{display:block;color:var(--dim);font-size:12px;margin-top:2px}\n.big-btn.hero{background:linear-gradient(135deg,#3a1a14,#1e1418 60%);border-color:#5a2a1e}\n.big-btn.hero .ic{background:linear-gradient(135deg,var(--corona),var(--corona2));color:#1a0e08}\n.big-btn.lock{opacity:.45}\n.pill{display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:3px 8px;border-radius:99px;background:var(--panel2);color:var(--dim)}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:50px;padding:0 18px;border-radius:14px;\n  background:var(--panel2);border:1px solid var(--line);font-weight:700;font-size:15px;transition:transform .1s, opacity .2s}\n.btn:active{transform:scale(.96)}\n.btn.primary{background:linear-gradient(135deg,var(--corona),var(--corona2));color:#1b0d06;border:0}\n.btn.ghost{background:transparent}\n.btn.full{width:100%}\n.btn:disabled{opacity:.35;pointer-events:none}\n.row{display:flex;gap:10px;align-items:center}\n.grow{flex:1}\n.seg{display:flex;background:var(--bg2);border:1px solid var(--line);border-radius:12px;padding:3px}\n.seg button{flex:1;height:40px;border-radius:9px;font-size:14px;color:var(--dim)}\n.seg button.on{background:var(--panel2);color:var(--bone);font-weight:700}\n.stepper{display:flex;align-items:center;gap:14px}\n.stepper button{width:44px;height:44px;border-radius:12px;background:var(--panel2);font-size:20px}\n.stepper .v{font-size:26px;min-width:32px;text-align:center}\n.list-item{display:flex;align-items:center;gap:12px;padding:14px;border-radius:16px;background:var(--panel);border:1px solid var(--line);margin-bottom:8px}\n.list-item.sel{border-color:var(--corona);box-shadow:0 0 0 1px var(--corona) inset}\n.list-item .grow small{display:block;color:var(--dim);font-size:12px;margin-top:3px;line-height:1.45}\n.grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.empty{color:var(--faint);text-align:center;padding:24px 0;font-size:13px}\n\n/* ── カード ── */\n.card{position:relative;width:var(--cw);height:calc(var(--cw)*1.4);border-radius:calc(var(--cw)*.14);flex:none;\n  background:linear-gradient(160deg,#fbf7f0,#e9e1d3);color:var(--s0);box-shadow:0 3px 10px rgba(0,0,0,.45), inset 0 0 0 1px rgba(0,0,0,.06);\n  font-family:\"Avenir Next\",\"Futura\",-apple-system,sans-serif;overflow:hidden}\n.card .r{position:absolute;left:9%;top:4%;font-weight:800;font-size:calc(var(--cw)*.36);line-height:1;letter-spacing:-.04em}\n.card .su{position:absolute;left:10%;top:31%;font-size:calc(var(--cw)*.26);line-height:1}\n.card .big{position:absolute;right:6%;bottom:2%;font-size:calc(var(--cw)*.62);line-height:1;opacity:.92}\n.card.s1{color:var(--s1)} .card.s2{color:var(--s2)} .card.s3{color:var(--s3)}\n.card.es::after{content:\"\";position:absolute;right:7%;top:7%;width:calc(var(--cw)*.2);height:calc(var(--cw)*.2);border-radius:50%;\n  border:2px solid var(--corona);box-shadow:0 0 6px var(--corona)}\n.card.er{box-shadow:0 0 0 2px var(--corona),0 0 14px rgba(255,107,61,.7),0 3px 10px rgba(0,0,0,.45)}\n.card.back{background:radial-gradient(circle at 50% 50%,#0a090c 22%,transparent 23%),\n  radial-gradient(circle at 50% 50%,var(--corona2) 0,var(--corona) 30%,transparent 46%),\n  repeating-radial-gradient(circle at 50% 50%,#201b25 0 3px,#17141b 3px 6px);box-shadow:0 3px 10px rgba(0,0,0,.5), inset 0 0 0 2px #2c2532}\n.card.back.tide{background:radial-gradient(circle at 50% 50%,#0a090c 20%,transparent 21%),radial-gradient(circle at 50% 50%,var(--ice) 0,#3fb0d0 30%,transparent 46%),\n  repeating-linear-gradient(135deg,#132028 0 4px,#0e171d 4px 8px)}\n.card.back.nyx{background:radial-gradient(circle at 50% 50%,var(--bad) 0 8%,#0a090c 9% 22%,transparent 23%),radial-gradient(circle at 50% 50%,#ff3d5e 0,#7a1028 34%,transparent 48%),#0b0709}\n.card.back.aurora{background:radial-gradient(circle at 50% 50%,#0a090c 20%,transparent 21%),conic-gradient(from 0deg,#5fe0a0,#9fe7ff,#b18cff,#ff7ad1,#5fe0a0)}\n.card.back > *{display:none}\n.card.hole{width:var(--hw);height:calc(var(--hw)*1.4);border-radius:calc(var(--hw)*.13)}\n.card.hole .r{font-size:calc(var(--hw)*.36)} .card.hole .su{font-size:calc(var(--hw)*.26)} .card.hole .big{font-size:calc(var(--hw)*.62)}\n.card.mini{width:var(--mw);height:calc(var(--mw)*1.4);border-radius:4px;box-shadow:0 1px 4px rgba(0,0,0,.5)}\n.card.mini .r{font-size:calc(var(--mw)*.5);left:8%;top:3%} .card.mini .su{font-size:calc(var(--mw)*.45);left:auto;right:8%;top:auto;bottom:4%} .card.mini .big{display:none}\n.card.mini.es::after{width:5px;height:5px;border-width:1px}\n.card.slot{background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)}\n.card.ghost{opacity:.55;box-shadow:0 0 0 2px var(--ice) inset}\n.card.ghost .tag,.card .tag{position:absolute;left:0;right:0;bottom:0;font-size:9px;text-align:center;background:var(--ice);color:#06222b;font-weight:800;letter-spacing:.08em}\n.card.dim{filter:brightness(.42) saturate(.6)}\n.card.win{box-shadow:0 0 0 2px var(--corona2),0 0 18px rgba(255,179,92,.85)}\n.card.deal{animation:deal .42s cubic-bezier(.2,.9,.25,1.1) both}\n@keyframes deal{0%{transform:translateY(-40px) rotateY(90deg) scale(.7);opacity:0}60%{opacity:1}100%{transform:none}}\n.card.flip{animation:flip .5s ease both}\n@keyframes flip{0%{transform:rotateY(90deg)}100%{transform:none}}\n\n/* ── テーブル ── */\n#table{background:radial-gradient(130% 70% at 50% 42%, #1d1922 0, #0c0b0f 70%)}\n.t-top{display:flex;align-items:center;gap:8px;padding:calc(var(--st) + 6px) 12px 4px}\n.t-top .info{flex:1;text-align:center;font-size:11px;color:var(--dim);letter-spacing:.06em}\n.t-top .info b{color:var(--bone)}\n.icon-btn{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.05);display:grid;place-items:center;font-size:16px}\n#seats{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:2px 8px}\n.seat{position:relative;width:calc((100% - 12px)/3);max-width:126px;background:rgba(27,24,32,.85);border:1px solid var(--line);border-radius:14px;\n  padding:7px 6px 6px;display:flex;flex-direction:column;align-items:center;gap:3px;transition:border-color .2s, opacity .3s, transform .2s}\n.seat.turn{border-color:var(--corona2);box-shadow:0 0 0 1px var(--corona2),0 0 18px rgba(255,179,92,.25)}\n.seat.fold{opacity:.42}\n.seat.out{opacity:.22}\n.seat.win{border-color:var(--good);box-shadow:0 0 0 1px var(--good),0 0 20px rgba(95,224,160,.35)}\n.seat.pick{animation:pulse 1s infinite;border-color:var(--ice)}\n@keyframes pulse{50%{box-shadow:0 0 0 3px rgba(159,231,255,.45)}}\n.seat .top{display:flex;align-items:center;gap:6px;width:100%}\n.seat .em{width:28px;height:28px;flex:none}\n.seat .nm{font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;text-align:left}\n.seat .ch{font-size:13px}\n.seat .mc{display:flex;gap:3px;margin-top:1px}\n.seat .act{font-size:10px;height:14px;color:var(--ice);font-weight:700}\n.seat .hn{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:10px;color:var(--corona2);font-weight:800;height:13px}\n.seat .betTag{position:absolute;bottom:-9px;right:6px;font-size:10px;padding:1px 6px;border-radius:99px;background:#2b2232;border:1px solid #4a3a55;color:var(--corona2)}\n.seat .dealer,.me-box .dealer{position:absolute;top:-6px;left:-4px;width:18px;height:18px;border-radius:50%;background:var(--bone);color:#111;font-size:10px;font-weight:900;display:grid;place-items:center}\n.seat .timer{position:absolute;left:8px;right:8px;bottom:2px;height:2px;border-radius:2px;background:var(--corona2);transform-origin:left}\n.pips{display:flex;gap:2px}\n.pips i{width:6px;height:6px;border-radius:50%;background:#3a3342}\n.pips i.on{background:var(--ice);box-shadow:0 0 5px var(--ice)}\n.seat .flags{position:absolute;top:4px;right:6px;display:flex;gap:2px;font-size:10px}\n.emote{position:absolute;top:-34px;left:50%;transform:translateX(-50%);font-size:58px;line-height:1;animation:emo 2.5s cubic-bezier(.2,.9,.3,1.3) forwards;pointer-events:none;z-index:20;filter:drop-shadow(0 6px 14px rgba(0,0,0,.7));white-space:nowrap;font-weight:900;color:#fff}\n.me-box .emote{top:-60px;left:40%}\n.cdown{position:absolute;right:14px;top:-4px;font-size:13px;font-weight:800;padding:3px 10px;border-radius:99px;background:rgba(255,179,92,.16);color:var(--corona2);border:1px solid rgba(255,179,92,.4)}\n.cdown.hurry{background:#ff2d55;color:#fff;border-color:#ff2d55;animation:hurry .5s ease-in-out infinite alternate}\n@keyframes hurry{to{transform:scale(1.15)}}\n@keyframes emo{0%{opacity:0;transform:translate(-50%,20px) scale(.2) rotate(-15deg)}14%{opacity:1;transform:translate(-50%,-6px) scale(1.35) rotate(8deg)}24%{transform:translate(-50%,0) scale(1) rotate(-4deg)}32%{transform:translate(-50%,0) scale(1.08) rotate(0)}82%{opacity:1;transform:translate(-50%,-4px) scale(1)}100%{opacity:0;transform:translate(-50%,-26px) scale(.9)}}\n\n.center{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:0;position:relative}\n.eclipse-row{display:flex;align-items:center;gap:10px}\n.eclipse-badge{display:flex;align-items:center;gap:8px;padding:4px 10px 4px 4px;border-radius:99px;background:rgba(255,107,61,.08);border:1px solid rgba(255,107,61,.35)}\n.eclipse-badge .card{--mw:22px}\n.eclipse-badge > span{font-size:11px;color:var(--corona2);line-height:1.25}\n.eclipse-badge > span b{display:block;color:var(--bone);font-size:12px}\n.pot{font-size:13px;color:var(--dim)}\n.pot b{font-size:22px;color:var(--bone);margin-left:4px}\n#board{display:flex;gap:min(1.6vw,7px)}\n.msg{height:20px;font-size:12.5px;color:var(--dim);text-align:center;padding:0 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\n\n.me-box{position:relative;display:flex;align-items:flex-end;gap:12px;padding:6px 14px 4px}\n.me-box .hc{display:flex;gap:6px;position:relative}\n.me-box .hc .card:first-child{transform:rotate(-4deg)} .me-box .hc .card:last-child{transform:rotate(4deg)}\n.me-box .hc.fold .card{filter:brightness(.4)}\n.me-box .stat{flex:1;min-width:0}\n.me-box .nm{font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px}\n.me-box .chips{font-size:24px;margin:2px 0}\n.me-box .hand{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px;color:var(--corona2);font-weight:800;height:18px}\n.me-box .hand.long{font-size:11px}\n.me-box .hand.ecl{background:linear-gradient(90deg,var(--corona),var(--corona2),#fff1c9);-webkit-background-clip:text;background-clip:text;color:transparent}\n.me-box .bet{font-size:11px;color:var(--dim)}\n.me-box.turn .hc .card{box-shadow:0 0 0 2px var(--corona2),0 0 16px rgba(255,179,92,.4)}\n.me-box .timer{position:absolute;left:14px;right:14px;bottom:-2px;height:3px;border-radius:2px;background:var(--corona2);transform-origin:left}\n\n.sigil-row{display:flex;gap:8px;padding:6px 12px 0}\n.sigil{flex:1;display:flex;align-items:center;gap:8px;height:44px;padding:0 10px;border-radius:12px;background:rgba(159,231,255,.06);border:1px solid rgba(159,231,255,.25);\n  font-size:13px;font-weight:700;color:var(--ice);transition:opacity .2s, transform .1s}\n.sigil:active{transform:scale(.96)}\n.sigil:disabled{opacity:.3}\n.sigil .cost{margin-left:auto;display:flex;gap:2px}\n.sigil .cost i{width:6px;height:6px;border-radius:50%;background:var(--ice)}\n.sigil.emo{flex:none;width:44px;justify-content:center;color:var(--bone);background:rgba(255,255,255,.05);border-color:var(--line);font-size:18px;padding:0}\n.actions{display:flex;gap:8px;padding:8px 12px calc(var(--sb) + 10px)}\n.actions .btn{flex:1;height:58px;font-size:15px;white-space:nowrap;padding:0 8px;border-radius:16px;flex-direction:column;gap:0;line-height:1.1}\n.actions .btn small{font-size:11px;font-weight:600;opacity:.8}\n.actions .fold{background:#2a1c22;border-color:#4a2a33;color:#ffb3bd}\n.actions .call{background:#17262b;border-color:#24424a;color:var(--ice)}\n\n/* ── シート・オーバーレイ ── */\n.sheet-wrap{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .2s}\n.sheet-wrap.on{opacity:1;pointer-events:auto}\n.sheet{position:absolute;left:0;right:0;bottom:0;background:var(--panel);border-radius:22px 22px 0 0;padding:14px 16px calc(var(--sb) + 16px);\n  transform:translateY(100%);transition:transform .28s cubic-bezier(.2,.8,.2,1);border-top:1px solid var(--line);max-height:88dvh;overflow-y:auto}\n.sheet-wrap.on .sheet{transform:none}\n.sheet .grab{width:38px;height:5px;border-radius:3px;background:var(--line);margin:0 auto 12px}\n.sheet h3{font-size:16px;margin-bottom:12px}\n.raise-amt{text-align:center;font-size:38px;margin:4px 0 10px}\ninput[type=range]{-webkit-appearance:none;appearance:none;height:34px;background:transparent;border:0;padding:0}\ninput[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,var(--corona),var(--corona2))}\ninput[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;border-radius:50%;background:var(--bone);margin-top:-12px;box-shadow:0 2px 8px rgba(0,0,0,.5)}\n.presets{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0 14px}\n.presets button{height:40px;border-radius:10px;background:var(--panel2);font-size:12.5px;font-weight:700}\n\n.overlay{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:rgba(6,5,8,.78);\n  backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .25s;padding:20px}\n.overlay.on{opacity:1;pointer-events:auto}\n.result{width:100%;max-width:380px;text-align:center}\n.result .place{font-size:64px;margin:8px 0 0;background:linear-gradient(180deg,#fff1c9,var(--corona2),var(--corona));-webkit-background-clip:text;background-clip:text;color:transparent}\n.result h2{font-size:20px;letter-spacing:.1em}\n.result .rows{margin:16px 0;text-align:left}\n.result .rows div{display:flex;justify-content:space-between;padding:8px 4px;border-bottom:1px solid var(--line);font-size:14px}\n.result .gain{color:var(--corona2);font-size:14px;margin:6px 0}\n.result .ach{display:inline-block;margin:3px;padding:5px 10px;border-radius:99px;background:rgba(255,179,92,.12);border:1px solid rgba(255,179,92,.4);font-size:12px;color:var(--corona2)}\n\n/* 役成立の演出 */\n#banner{position:fixed;left:50%;top:31%;z-index:30;display:flex;flex-direction:column;align-items:center;pointer-events:none;opacity:0;translate:-50% 0;min-width:62%;padding:12px 22px 10px;border-radius:20px;background:rgba(11,10,13,.88);border:1px solid var(--line);box-shadow:0 10px 40px rgba(0,0,0,.6)}\n#banner.ecl{border-color:var(--corona);box-shadow:0 0 30px rgba(255,107,61,.45)}\n#banner.show{animation:ban 2.3s ease forwards}\n#banner .hn{font-size:30px;font-weight:900;letter-spacing:.12em;text-shadow:0 4px 18px rgba(0,0,0,.9)}\n#banner .who{font-size:13px;color:var(--dim);margin-top:4px;text-shadow:0 2px 8px #000}\n#banner .gain{font-size:18px;color:var(--good);margin-top:2px}\n#banner .hn.long{font-size:22px!important;letter-spacing:.02em}\n#banner.ecl .hn{background:linear-gradient(90deg,var(--corona),#fff1c9,var(--corona2));-webkit-background-clip:text;background-clip:text;color:transparent;font-size:36px}\n@keyframes ban{0%{opacity:0;transform:scale(.7)}12%{opacity:1;transform:scale(1.06)}20%{transform:scale(1)}82%{opacity:1}100%{opacity:0;transform:translateY(-16px)}}\n#flare{position:fixed;left:50%;top:44%;width:10px;height:10px;margin:-5px;border-radius:50%;z-index:29;pointer-events:none;opacity:0}\n#flare.go{animation:flare 1.3s ease-out forwards}\n@keyframes flare{0%{opacity:1;box-shadow:0 0 0 0 rgba(255,107,61,.9),0 0 0 0 rgba(255,179,92,.6)}100%{opacity:0;box-shadow:0 0 0 70vmax rgba(255,107,61,0),0 0 0 40vmax rgba(255,179,92,0)}}\n.chip-fly{position:fixed;z-index:35;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle,var(--corona2) 40%,var(--corona) 41% 60%,var(--corona2) 61%);\n  box-shadow:0 2px 6px rgba(0,0,0,.6);transition:transform .55s cubic-bezier(.4,0,.2,1),opacity .55s;pointer-events:none}\n\n#toast{position:fixed;left:50%;top:calc(var(--st) + 54px);transform:translate(-50%,-20px);z-index:60;background:var(--panel2);border:1px solid var(--line);\n  padding:10px 16px;border-radius:14px;font-size:13px;opacity:0;transition:all .25s;pointer-events:none;max-width:88vw;text-align:center}\n#toast.on{opacity:1;transform:translate(-50%,0)}\n.codebox{font-size:40px;letter-spacing:.2em;text-align:center;padding:14px 0 6px;color:var(--corona2)}\n.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--faint)}\n.dot.on{background:var(--good);box-shadow:0 0 6px var(--good)}\n.searching{width:90px;height:90px;margin:20px auto;position:relative}\n.searching::before,.searching::after{content:\"\";position:absolute;inset:0;border-radius:50%;border:2px solid var(--corona);animation:ping 1.6s ease-out infinite}\n.searching::after{animation-delay:.8s}\n@keyframes ping{0%{transform:scale(.3);opacity:1}100%{transform:scale(1.2);opacity:0}}\n.codex-card{display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:var(--panel);border:1px solid var(--line);margin-bottom:8px}\n.codex-card.locked{opacity:.5}\n.codex-card .lv{width:26px;font-size:12px;color:var(--faint);text-align:center}\n.codex-card .grow b{font-size:14px} .codex-card .grow small{display:block;color:var(--dim);font-size:11.5px;margin-top:2px}\n.codex-card .cnt{font-size:18px;color:var(--corona2)}\n.codex-card.ec{border-color:rgba(255,107,61,.45);background:linear-gradient(135deg,#25161a,var(--panel))}\n.rules p{font-size:14px;line-height:1.75;color:#d9d1c6;margin-bottom:10px}\n.rules h4{font-size:14px;color:var(--corona2);margin:16px 0 6px}\n.back-sample{display:flex;gap:10px;flex-wrap:wrap}\n.back-sample button{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:var(--dim);padding:6px;border-radius:12px;border:1px solid transparent}\n.back-sample button.on{border-color:var(--corona)}\n.back-sample button.lock{opacity:.35}\n@media (max-height:700px){ #seats{gap:4px} .seat{padding:5px 5px 4px} .seat .em{width:22px;height:22px} .actions .btn{height:52px} .sigil{height:40px} }\n\n/* ===== v2: 見やすい盤面・初心者ガイド・派手な演出 ===== */\n.icon-btn.txt{font-size:13px;font-weight:800;color:var(--corona2);background:rgba(255,179,92,.1);border:1px solid rgba(255,179,92,.35)}\n.streets{display:flex;justify-content:center;gap:4px;padding:2px 14px 6px}\n.streets span{flex:1;max-width:90px;text-align:center;font-size:10.5px;color:var(--faint);padding:2px 0 4px;border-bottom:3px solid var(--line);transition:all .3s}\n.streets span.done{color:var(--dim);border-color:#6d6474}\n.streets span.on{color:var(--corona2);border-color:var(--corona2);font-weight:800}\n.seat{padding:6px 6px 8px;gap:2px}\n.seat .top{gap:5px}\n.seat .ch{font-size:14px;line-height:1.1}\n.seat .row2{display:flex;align-items:center;justify-content:space-between;width:100%;gap:4px}\n.seat .st{font-size:10px;font-weight:800;padding:1px 7px;border-radius:99px;background:#2b2632;color:var(--dim);white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}\n.st.think{background:rgba(255,179,92,.18);color:var(--corona2);animation:blink 1s infinite}\n.st.fold{background:#2a2430;color:#7d7384}\n.st.check{background:rgba(95,224,160,.14);color:var(--good)}\n.st.call{background:rgba(159,231,255,.14);color:var(--ice)}\n.st.raise{background:rgba(255,107,61,.2);color:#ffb08f}\n.st.allin{background:linear-gradient(90deg,#ff3d5e,#ff6b3d);color:#fff}\n.st.win{background:var(--good);color:#06301c}\n.st.hand{background:rgba(255,179,92,.16);color:var(--corona2)}\n@keyframes blink{50%{opacity:.55}}\n.betTag{display:inline-flex;align-items:center;gap:3px}\n.betTag::before{content:\"\";width:9px;height:9px;border-radius:50%;background:radial-gradient(circle,var(--corona2) 40%,var(--corona) 41% 70%,var(--corona2) 71%)}\n.seat .betTag{bottom:-10px;right:auto;left:50%;transform:translateX(-50%);font-size:11px;padding:1px 8px;background:#2b2232;z-index:2}\n.pot-wrap{display:flex;align-items:center;gap:10px;padding:4px 14px;border-radius:99px;background:rgba(255,179,92,.07);border:1px solid rgba(255,179,92,.25)}\n.pot-label{font-size:12px;color:var(--dim);line-height:1.15;text-align:right}\n.pot-label small{display:block;font-size:9.5px;color:var(--faint)}\n#pot{font-size:28px;color:#ffd79a;text-shadow:0 0 18px rgba(255,179,92,.35);transition:transform .2s}\n#pot.bump{transform:scale(1.18)}\n.bonus-row{display:flex;align-items:center;gap:8px;padding:4px 12px 4px 5px;border-radius:12px;background:rgba(255,107,61,.07);border:1px solid rgba(255,107,61,.3);font-size:11.5px;line-height:1.3;max-width:94vw}\n.bonus-row .card{--mw:20px}\n.bonus-row b{color:var(--corona2)}\n.bonus-row.mine{background:rgba(255,107,61,.16);border-color:var(--corona);box-shadow:0 0 14px rgba(255,107,61,.35)}\n.bonus-row .tag2{font-size:10px;font-weight:800;color:#1b0d06;background:var(--corona2);padding:1px 6px;border-radius:99px;white-space:nowrap}\n#board .card.mine,.me-box .card.mine{box-shadow:0 0 0 2px var(--corona2),0 0 14px rgba(255,179,92,.6),0 3px 10px rgba(0,0,0,.45)}\n.feed{display:block;width:calc(100% - 24px);margin:4px 12px 0;padding:6px 10px;border-radius:12px;background:rgba(255,255,255,.035);border:1px solid var(--line);text-align:left;min-height:42px}\n.feed .l1{display:block;font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.feed .l2{display:block;font-size:11px;color:var(--faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}\n.me-box{padding:6px 14px 2px}\n.me-box .hand small{display:block;font-size:11px;color:var(--dim);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.hint{margin:6px 12px 0;min-height:46px;border-radius:14px;padding:7px 12px;display:flex;align-items:center;gap:10px;background:rgba(159,231,255,.06);border:1px solid rgba(159,231,255,.22);font-size:12.5px;line-height:1.35}\n.hint.idle{background:transparent;border-color:transparent;color:var(--faint);justify-content:center}\n.hint.turn{animation:hintIn .4s ease}\n@keyframes hintIn{from{transform:translateY(6px);opacity:0}}\n.hint .meter{flex:none;width:58px;text-align:center}\n.hint .meter b{display:block;font-size:19px;line-height:1}\n.hint .meter i{display:block;height:5px;border-radius:3px;background:var(--line);margin-top:4px;overflow:hidden}\n.hint .meter i span{display:block;height:100%;border-radius:3px}\n.hint .meter small{display:block;font-size:9.5px;color:var(--dim);margin-top:2px}\n.hint .adv b{color:var(--bone)}\n.actions .btn small{font-size:10.5px}\n.actions .btn .sub{display:block;font-size:10px;font-weight:600;opacity:.7;margin-top:1px}\n/* 演出 */\n#fx{position:fixed;inset:0;width:100vw;height:100dvh;z-index:45;pointer-events:none}\n#splash{position:fixed;left:0;right:0;top:40%;z-index:46;text-align:center;pointer-events:none;opacity:0}\n#splash.go{animation:splash 1.5s cubic-bezier(.2,.9,.2,1) forwards}\n#splash .t{font-size:46px;font-weight:900;letter-spacing:.04em;font-family:\"Avenir Next\",\"Hiragino Sans\",sans-serif;-webkit-text-stroke:1px rgba(0,0,0,.25);\n  background:linear-gradient(180deg,#fff,#ffd79a 45%,#ff6b3d);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 18px rgba(0,0,0,.7))}\n#splash .s{font-size:14px;font-weight:700;color:#fff;text-shadow:0 2px 10px #000;margin-top:2px}\n#splash.ice .t{background:linear-gradient(180deg,#fff,var(--ice) 50%,#4aa8ff);-webkit-background-clip:text;background-clip:text}\n#splash.red .t{background:linear-gradient(180deg,#fff,#ff8fa0 40%,#ff2d55);-webkit-background-clip:text;background-clip:text}\n#splash.rainbow .t{background:linear-gradient(90deg,#ff5d73,#ffb35c,#ffe066,#5fe0a0,#9fe7ff,#b18cff,#ff7ad1);-webkit-background-clip:text;background-clip:text;font-size:52px;animation:hue 1s linear infinite}\n@keyframes hue{to{filter:hue-rotate(360deg) drop-shadow(0 6px 18px rgba(0,0,0,.7))}}\n@keyframes splash{0%{opacity:0;transform:scale(2.4)}14%{opacity:1;transform:scale(.92)}22%{transform:scale(1.04)}30%{transform:scale(1)}78%{opacity:1}100%{opacity:0;transform:scale(1.1) translateY(-20px)}}\n#app.shake1{animation:shake1 .35s}\n#app.shake2{animation:shake2 .6s}\n@keyframes shake1{20%{transform:translate(-4px,2px)}40%{transform:translate(4px,-2px)}60%{transform:translate(-3px,1px)}80%{transform:translate(2px,-1px)}}\n@keyframes shake2{10%{transform:translate(-9px,4px) rotate(-.6deg)}25%{transform:translate(8px,-5px) rotate(.6deg)}40%{transform:translate(-7px,3px)}55%{transform:translate(6px,-3px)}70%{transform:translate(-4px,2px)}85%{transform:translate(2px,-1px)}}\n.flash{position:fixed;inset:0;z-index:44;pointer-events:none;animation:flash .5s ease-out forwards}\n@keyframes flash{from{opacity:.75}to{opacity:0}}\n.popnum{position:fixed;z-index:47;pointer-events:none;font-weight:900;font-size:20px;text-shadow:0 2px 8px #000;animation:popnum 1.3s ease-out forwards;white-space:nowrap;transform:translateX(-50%)}\n@keyframes popnum{0%{opacity:0;margin-top:10px;scale:.6}15%{opacity:1;margin-top:0;scale:1.25}30%{scale:1}100%{opacity:0;margin-top:-46px}}\n.card.glow{animation:cglow 1s ease}\n@keyframes cglow{0%{box-shadow:0 0 0 3px #fff,0 0 30px #ffd79a}100%{}}\n/* はじめてガイド */\n.guide{width:100%;max-width:390px;background:var(--panel);border:1px solid var(--line);border-radius:24px;padding:20px 18px calc(var(--sb) + 16px);max-height:92dvh;overflow:auto}\n.guide .pg{font-size:11px;color:var(--faint);text-align:center;letter-spacing:.2em}\n.guide h2{font-size:21px;text-align:center;margin:6px 0 12px}\n.guide .vis{display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap;min-height:110px;margin-bottom:12px}\n.guide p{font-size:14px;line-height:1.75;color:#ddd5ca}\n.guide p b{color:var(--corona2)}\n.guide .dots{display:flex;justify-content:center;gap:6px;margin:14px 0}\n.guide .dots i{width:7px;height:7px;border-radius:50%;background:var(--line)}\n.guide .dots i.on{background:var(--corona2);width:20px;border-radius:4px}\n.gbtn{display:inline-flex;flex-direction:column;align-items:center;padding:8px 10px;border-radius:12px;font-size:13px;font-weight:800;min-width:72px}\n.gbtn small{font-size:10px;font-weight:600;opacity:.8}\n/* 役一覧 */\n.chart-row{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:12px;border:1px solid var(--line);background:var(--panel2);margin-bottom:6px}\n.chart-row.now{border-color:var(--corona2);box-shadow:0 0 0 1px var(--corona2) inset;background:#2c2018}\n.chart-row.ecl{background:linear-gradient(135deg,#2a171b,var(--panel2))}\n.chart-row .rk{width:20px;text-align:center;font-size:12px;color:var(--faint);font-weight:800}\n.chart-row .nm{flex:1;min-width:0}\n.chart-row .nm b{font-size:13.5px;display:block}\n.chart-row .nm small{font-size:10.5px;color:var(--dim);display:block;line-height:1.35}\n.chart-row .ex{display:flex;gap:2px;flex:none}\n.chart-row .ex .card{--mw:17px}\n.tabs2{display:flex;gap:6px;overflow-x:auto;margin:6px 0 12px;padding-bottom:2px}\n.tabs2 button{flex:none;padding:8px 13px;border-radius:99px;background:var(--panel2);font-size:12.5px;font-weight:700;color:var(--dim)}\n.tabs2 button.on{background:var(--ice);color:#06222b}\n.rec{font-size:10px;font-weight:800;color:#06301c;background:var(--good);padding:1px 6px;border-radius:99px;margin-left:6px}\n.center{padding-top:16px;overflow:hidden;justify-content:flex-start!important}\n#seats{padding-bottom:4px}\n.me-box .hand{height:auto!important;white-space:normal!important;line-height:1.2}\n#banner{min-width:84%!important;max-width:94vw}\n#banner .hn{white-space:nowrap;font-size:clamp(22px,8vw,30px)}\n#banner .hn.long{font-size:clamp(17px,5.6vw,22px)!important}\n#banner .who{margin-top:2px}\n#table.crowd .center{padding-top:10px;gap:5px}\n#table.crowd .feed{min-height:32px;padding:5px 10px}\n#table.crowd .feed .l2{display:none}\n#table.crowd{--cw:min(15.2vw, 7.9dvh, 64px)}\n#table.tiny #seats{flex-wrap:nowrap;gap:4px;padding:2px 6px}\n#table.tiny .seat{width:auto;flex:1;min-width:0;padding:4px 3px 7px;border-radius:10px}\n#table.tiny .seat .top{flex-direction:column;gap:1px}\n#table.tiny .seat .em{width:20px;height:20px}\n#table.tiny .seat .nm{font-size:10px;text-align:center;width:100%}\n#table.tiny .seat .row2{justify-content:center}\n#table.tiny .seat .ch{font-size:11.5px}\n#table.tiny .seat .pips{display:none}\n#table.tiny .seat .mc .card.back{display:none}\n#table.tiny .seat .mc .card{--mw:15px}\n#table.tiny .seat .st{font-size:9px;padding:1px 4px}\n#table.tiny .seat .flags,#table.tiny .seat .dealer{transform:scale(.8)}\n@media (max-height:700px){ #table.crowd .seat .pips{display:none} #table.crowd .seat .mc .card{--mw:18px} .center{padding-top:12px} .streets{padding-bottom:3px} .feed{min-height:36px;padding:4px 10px} .feed .l2{display:none} .hint{min-height:40px;padding:5px 10px} .pot-wrap{padding:2px 12px} #pot{font-size:22px} }\n/* ===== 着せかえ ===== */\n.av{position:relative;display:inline-grid;place-items:center;border-radius:50%;flex:none;line-height:0;padding:2px;vertical-align:middle}\n.av>svg{position:relative;z-index:1;width:var(--s);height:var(--s)}\n.av::before{content:\"\";position:absolute;inset:0;border-radius:50%;z-index:0}\n.av.f-none{padding:0}.av.f-none::before{display:none}\n.av.f-bronze::before{background:linear-gradient(135deg,#6b3d1c,#e0a777,#7a4a24,#c98b58)}\n.av.f-silver::before{background:linear-gradient(135deg,#7d8896,#ffffff,#8c96a3,#e3e9f0)}\n.av.f-gold::before{background:linear-gradient(135deg,#a8741c,#ffe08a,#c8922c,#fff3c4);box-shadow:0 0 8px rgba(255,200,90,.55)}\n.av.f-sakura::before{background:linear-gradient(135deg,#ff8fc0,#fff0f6,#ffb7d5)}\n.av.f-sakura::after{content:\"✿\";position:absolute;z-index:2;top:-18%;right:-14%;font-size:calc(var(--s)*.42);line-height:1;color:#ff8fc0;text-shadow:0 0 4px #fff}\n.av.f-flame::before{background:conic-gradient(#ff3d00,#ffb300,#ff6b3d,#ffd34d,#ff3d00);box-shadow:0 0 10px #ff6b3d,0 -3px 12px rgba(255,140,0,.8);animation:flick 1.1s ease-in-out infinite}\n@keyframes flick{50%{box-shadow:0 0 16px #ff8a3d,0 -6px 18px rgba(255,170,0,.9);filter:brightness(1.2)}}\n.av.f-neon{padding:3px}.av.f-neon::before{background:#0b0a0d;box-shadow:0 0 0 2px #ff7ad1,0 0 10px #ff7ad1,inset 0 0 0 1.5px #9fe7ff;animation:neon 1.6s ease-in-out infinite alternate}\n@keyframes neon{to{box-shadow:0 0 0 2px #9fe7ff,0 0 14px #9fe7ff,inset 0 0 0 1.5px #ff7ad1}}\n.av.f-eclipse{padding:3px}.av.f-eclipse::before{background:#000;box-shadow:0 0 0 1.5px #ffd79a,0 0 12px 3px #ff6b3d}\n.av.f-crown::before{background:linear-gradient(135deg,#a8741c,#ffe08a,#c8922c,#fff3c4);box-shadow:0 0 10px rgba(255,200,90,.7)}\n.av.f-crown::after{content:\"👑\";position:absolute;z-index:2;top:-.55em;left:50%;transform:translateX(-50%);font-size:calc(var(--s)*.46);line-height:1}\n.av.f-galaxy{padding:3px}.av.f-galaxy::before{background:conic-gradient(#3b1d8f,#b18cff,#3fb0d0,#1b1b5e,#ff7ad1,#3b1d8f);animation:spin 5s linear infinite;box-shadow:0 0 10px rgba(177,140,255,.6)}\n.av.f-diamond{padding:3px}.av.f-diamond::before{background:conic-gradient(#bfefff,#ffffff,#9fe7ff,#e6d6ff,#ffffff,#bfefff);box-shadow:0 0 12px rgba(190,240,255,.9);animation:spin 4s linear infinite}\n.av.f-rainbow{padding:3px}.av.f-rainbow::before{background:conic-gradient(#ff5d73,#ffb35c,#ffe066,#5fe0a0,#9fe7ff,#b18cff,#ff7ad1,#ff5d73);animation:spin 3s linear infinite;box-shadow:0 0 12px rgba(255,255,255,.35)}\n.nc-white{color:var(--bone)}\n.nc-gold,.nc-ruby,.nc-sapphire,.nc-emerald,.nc-rainbow{-webkit-background-clip:text;background-clip:text;color:transparent!important}\n.nc-gold{background-image:linear-gradient(90deg,#fff3c4,#ffc94d,#c8922c)}\n.nc-ruby{background-image:linear-gradient(90deg,#ff9aa8,#ff2d55,#c4123a)}\n.nc-sapphire{background-image:linear-gradient(90deg,#c4e6ff,#4aa8ff,#2c6bd6)}\n.nc-emerald{background-image:linear-gradient(90deg,#c9ffe2,#3fd08a,#1a8f58)}\n.nc-rainbow{background-image:linear-gradient(90deg,#ff5d73,#ffb35c,#ffe066,#5fe0a0,#9fe7ff,#b18cff,#ff5d73);background-size:200% 100%;animation:ncr 3s linear infinite}\n@keyframes ncr{to{background-position:200% 0}}\n#table.th-crimson{background:radial-gradient(130% 70% at 50% 42%,#3d1420 0,#12060a 72%)}\n#table.th-ocean{background:radial-gradient(130% 70% at 50% 42%,#0f3346 0,#04111a 72%)}\n#table.th-forest{background:radial-gradient(130% 70% at 50% 42%,#14402a 0,#05120b 72%)}\n#table.th-royal{background:radial-gradient(130% 70% at 50% 42%,#4a3510 0,#140e04 72%),#140e04}\n#table.th-space{background:radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 70% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 85% 60%,#cde,transparent),radial-gradient(1px 1px at 35% 75%,#fff,transparent),radial-gradient(1px 1px at 55% 50%,#bcf,transparent),radial-gradient(120% 70% at 50% 40%,#24164a 0,#07051a 72%)}\n.tsw{display:block;width:62px;height:42px;border-radius:10px;border:1px solid var(--line);background:radial-gradient(130% 70% at 50% 42%,#1d1922 0,#0c0b0f 70%)}\n.tsw.th-crimson{background:radial-gradient(130% 90% at 50% 42%,#5a1d2e 0,#12060a 80%)}\n.tsw.th-ocean{background:radial-gradient(130% 90% at 50% 42%,#175070 0,#04111a 80%)}\n.tsw.th-forest{background:radial-gradient(130% 90% at 50% 42%,#1f6a43 0,#05120b 80%)}\n.tsw.th-royal{background:radial-gradient(130% 90% at 50% 42%,#7a5a1a 0,#140e04 80%)}\n.tsw.th-space{background:radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 70% 40%,#fff,transparent),radial-gradient(1px 1px at 45% 70%,#fff,transparent),radial-gradient(130% 90% at 50% 40%,#3a2470 0,#07051a 80%)}\n.style-hero{margin-top:12px;padding:16px;gap:14px}\n.cos-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.cos{display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px 6px 10px;border-radius:16px;background:var(--panel);border:1px solid var(--line);min-height:130px;text-align:center}\n.cos.on{border-color:var(--ice);box-shadow:0 0 0 1px var(--ice) inset;background:rgba(159,231,255,.06)}\n.cos.locked .cos-pv>*{filter:grayscale(1) brightness(.55)}\n.cos-pv{height:62px;display:grid;place-items:center;max-width:100%}\n.cos b{font-size:12.5px}\n.cos-req{font-size:10px;color:var(--dim);line-height:1.35}\n.cos .bar{width:80%;margin-top:2px}\n.cos-n{font-size:10px;color:var(--faint)}\n.cos-new{margin-top:10px;padding:10px;border-radius:14px;background:rgba(159,231,255,.07);border:1px solid rgba(159,231,255,.3)}\n.cos-new b{display:block;color:var(--ice);font-size:13px;margin-bottom:4px}\n/* 自作裏面 */\n.back-sample .del{position:absolute;top:0;right:0;width:22px;height:22px;border-radius:50%;background:#3a1c24;color:#ffb3bd;font-size:11px;display:grid;place-items:center}\n.card.nb{display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(255,255,255,.04);color:var(--corona2);font-size:22px;box-shadow:inset 0 0 0 1.5px dashed var(--line);border:1.5px dashed #4a4252}\n.card.nb small{font-size:9px;color:var(--dim);line-height:1.2;text-align:center;margin-top:2px}\n.be-wrap{position:relative;display:flex;justify-content:center}\n#beCv{width:min(56vw,230px);aspect-ratio:5/7;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.6);touch-action:none;background:#17141b}\n.be-empty{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:var(--faint);font-size:13px;pointer-events:none}\n/* スキル装備スロット */\n.sslots{display:grid;grid-template-columns:1fr 1fr;gap:8px;position:sticky;top:-12px;z-index:3;padding:8px 0;background:var(--bg)}\n.sslot{display:flex;align-items:center;gap:8px;height:48px;padding:0 12px;border-radius:14px;border:1.5px dashed var(--line);color:var(--faint);font-size:13px}\n.sslot.on{border:1.5px solid var(--ice);background:rgba(159,231,255,.1);color:var(--ice);text-align:left}\n.sslot .no{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:800;background:var(--line);color:var(--dim);flex:none}\n.sslot.on .no{background:var(--ice);color:#06222b}\n.sslot b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13.5px}\n.sslot .x{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08);color:var(--bone);font-size:11px;flex:none}\n.sslot-note{font-size:11.5px;color:var(--dim);margin:0 2px 8px}\n.list-item.sk.sel{border-color:var(--ice);box-shadow:0 0 0 1px var(--ice) inset;background:rgba(159,231,255,.07)}\n.list-item.sk.full{opacity:.38}\n.chk{width:28px;height:28px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:900;font-size:14px;background:var(--ice);color:#06222b}\n.chk.empty{background:transparent;border:2px solid var(--line)}\n@media (prefers-reduced-motion:reduce){ *{animation-duration:.01s!important;transition-duration:.01s!important} }\n</style>\n</head>\n<body>\n<div id=\"app\">\n  <!-- ホーム -->\n  <section class=\"screen\" id=\"home\"><div class=\"scroll\" id=\"homeBody\"></div></section>\n  <section class=\"screen\" id=\"deck\"><div class=\"scroll\" id=\"deckBody\"></div></section>\n  <section class=\"screen\" id=\"codex\"><div class=\"scroll\" id=\"codexBody\"></div></section>\n  <section class=\"screen\" id=\"ach\"><div class=\"scroll\" id=\"achBody\"></div></section>\n  <section class=\"screen\" id=\"style\"><div class=\"scroll\" id=\"styleBody\"></div></section>\n  <section class=\"screen\" id=\"settings\"><div class=\"scroll\" id=\"settingsBody\"></div></section>\n  <section class=\"screen\" id=\"sub\"><div class=\"head\"><button class=\"back\" data-back>‹</button><h2 id=\"subTitle\"></h2></div><div class=\"scroll\" id=\"subBody\" style=\"padding-top:4px\"></div></section>\n  <!-- テーブル -->\n  <section class=\"screen\" id=\"table\">\n    <div class=\"t-top\">\n      <button class=\"icon-btn\" id=\"tQuit\" aria-label=\"退出\">✕</button>\n      <div class=\"info\" id=\"tInfo\"></div>\n      <button class=\"icon-btn txt\" id=\"tHelp\" aria-label=\"役の一覧\">役</button>\n    </div>\n    <div class=\"streets\" id=\"streets\"></div>\n    <div id=\"seats\"></div>\n    <div class=\"center\">\n      <div class=\"pot-wrap\"><span class=\"pot-label\">ポット<small>勝った人がもらう</small></span><b class=\"num\" id=\"pot\">0</b></div>\n      <div id=\"board\"></div>\n      <div class=\"bonus-row\" id=\"ecl\"></div>\n    </div>\n    <button class=\"feed\" id=\"feed\"></button>\n    <div class=\"me-box\" id=\"meBox\"></div>\n    <div class=\"hint\" id=\"hint\"></div>\n    <div class=\"sigil-row\" id=\"sigils\"></div>\n    <div class=\"actions\" id=\"actions\"></div>\n  </section>\n</div>\n<nav id=\"tabs\"></nav>\n<div class=\"sheet-wrap\" id=\"sheetWrap\"><div class=\"sheet\" id=\"sheet\"></div></div>\n<div class=\"overlay\" id=\"overlay\"><div class=\"result\" id=\"overlayBody\"></div></div>\n<canvas id=\"fx\"></canvas><div id=\"splash\"></div><div id=\"banner\"></div><div id=\"flare\"></div><div id=\"toast\"></div>\n<div class=\"overlay\" id=\"guide\"><div class=\"guide\" id=\"guideBody\"></div></div>\n<script>window.ECLIPSE_SERVER = null;</script>\n<script>/* shared/engine.js */\n/*\n * ECLIPSE HOLD'EM — 共通ゲームエンジン\n * クライアント（CPU戦）とサーバー（オンライン戦）の両方で同じルールを使う。\n * 乱数は外から rand(n) を渡す（サーバーは crypto.randomInt）。\n * 状態 this.s はプレーンなオブジェクトなので JSON で保存・復元できる。\n */\n(function (root, factory) {\n  if (typeof module === 'object' && module.exports) module.exports = factory();\n  else root.EclipseEngine = factory();\n})(typeof self !== 'undefined' ? self : this, function () {\n  'use strict';\n\n  const RANK_CH = '23456789TJQKA';\n  const RANK_LABEL = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];\n  const SUIT_SYM = ['♠', '♥', '♦', '♣'];\n  const rankOf = (c) => c % 13;\n  const suitOf = (c) => (c / 13) | 0;\n  const cardStr = (c) => (c == null || c < 0 ? '??' : RANK_LABEL[rankOf(c)] + SUIT_SYM[suitOf(c)]);\n\n  // ── 役（下から順）。3・8・11 が独自役 ──\n  const CAT = {\n    HIGH: 0, PAIR: 1, TWO_PAIR: 2, ECLIPSE_PAIR: 3, TRIPS: 4, STRAIGHT: 5, FLUSH: 6,\n    FULL_HOUSE: 7, TOTALITY: 8, QUADS: 9, STRAIGHT_FLUSH: 10, CORONA: 11,\n  };\n  const CAT_NAME = [\n    'ハイカード', 'ワンペア', 'ツーペア', 'ボーナスペア', 'スリーカード', 'ストレート', 'フラッシュ',\n    'フルハウス', 'ボーナスフラッシュ', 'フォーカード', 'ストレートフラッシュ', 'ボーナスストレートフラッシュ',\n  ];\n  const CAT_DESC = [\n    '役なし。一番高いカードで勝負',\n    '同じ数字2枚',\n    'ペアが2組',\n    '【独自役】ボーナスカードと同じ数字のペア。ツーペアより強い',\n    '同じ数字3枚',\n    '数字が5枚連続（A-2-3-4-5も可）',\n    '同じスート5枚',\n    'スリーカード＋ペア',\n    '【独自役】ボーナスカードと同じスートのフラッシュ。フルハウスより強い',\n    '同じ数字4枚',\n    '同じスートで5枚連続',\n    '【独自役】ボーナスカードと同じスートのストレートフラッシュ。最強',\n  ];\n  const ECLIPSE_CATS = [CAT.ECLIPSE_PAIR, CAT.TOTALITY, CAT.CORONA];\n\n  // 高速版の5枚評価（CPU思考で大量に呼ぶため、配列の生成を避けている）\n  const R5 = [0, 0, 0, 0, 0], CNT = new Int8Array(13), G = [0, 0, 0, 0, 0], GC = [0, 0, 0, 0, 0], TB = [0, 0, 0, 0, 0];\n  function score5(a, eR, eS) {\n    for (let i = 0; i < 5; i++) {\n      const v = a[i] % 13; let j = i - 1;\n      while (j >= 0 && R5[j] < v) { R5[j + 1] = R5[j]; j--; }\n      R5[j + 1] = v;\n    }\n    const s0 = (a[0] / 13) | 0;\n    const flush = ((a[1] / 13) | 0) === s0 && ((a[2] / 13) | 0) === s0 && ((a[3] / 13) | 0) === s0 && ((a[4] / 13) | 0) === s0;\n    for (let i = 0; i < 5; i++) CNT[R5[i]] = 0;\n    for (let i = 0; i < 5; i++) CNT[R5[i]]++;\n    let g = 0;\n    for (let i = 0; i < 5; i++) {\n      const v = R5[i];\n      if (i > 0 && R5[i - 1] === v) continue;\n      const c = CNT[v]; let j = g - 1;\n      while (j >= 0 && GC[j] < c) { G[j + 1] = G[j]; GC[j + 1] = GC[j]; j--; }\n      G[j + 1] = v; GC[j + 1] = c; g++;\n    }\n    let sh = -1;\n    if (g === 5) {\n      if (R5[0] - R5[4] === 4) sh = R5[0];\n      else if (R5[0] === 12 && R5[1] === 3) sh = 3;\n    }\n    let cat, n = 0;\n    const c0 = GC[0], c1 = g > 1 ? GC[1] : 0;\n    if (sh >= 0 && flush) { cat = s0 === eS ? 11 : 10; TB[0] = sh; n = 1; }\n    else if (c0 === 4) { cat = 9; TB[0] = G[0]; TB[1] = G[1]; n = 2; }\n    else if (flush && s0 === eS) { cat = 8; for (let i = 0; i < 5; i++) TB[i] = R5[i]; n = 5; }\n    else if (c0 === 3 && c1 === 2) { cat = 7; TB[0] = G[0]; TB[1] = G[1]; n = 2; }\n    else if (flush) { cat = 6; for (let i = 0; i < 5; i++) TB[i] = R5[i]; n = 5; }\n    else if (sh >= 0) { cat = 5; TB[0] = sh; n = 1; }\n    else if (c0 === 3) { cat = 4; for (let i = 0; i < g; i++) TB[i] = G[i]; n = g; }\n    else if (c0 === 2 && c1 === 2) {\n      if (G[0] === eR || G[1] === eR) {\n        const o = G[0] === eR ? G[1] : G[0];\n        cat = 3; TB[0] = eR; TB[1] = 1; TB[2] = o; TB[3] = o; TB[4] = G[2]; n = 5;\n      } else { cat = 2; for (let i = 0; i < g; i++) TB[i] = G[i]; n = g; }\n    } else if (c0 === 2) {\n      if (G[0] === eR) { cat = 3; TB[0] = eR; TB[1] = 0; TB[2] = G[1]; TB[3] = G[2]; TB[4] = G[3]; n = 5; }\n      else { cat = 1; for (let i = 0; i < g; i++) TB[i] = G[i]; n = g; }\n    } else { cat = 0; for (let i = 0; i < 5; i++) TB[i] = R5[i]; n = 5; }\n    let score = cat;\n    for (let i = 0; i < 5; i++) score = score * 13 + (i < n ? TB[i] : 0);\n    return score;\n  }\n  const P13_4 = 13 * 13 * 13 * 13, P13_5 = P13_4 * 13;\n  const catOf = (score) => Math.floor(score / P13_5);\n  const highOf = (score) => Math.floor(score / P13_4) % 13;\n\n  function eval5(cs, ecl) {\n    const sc = score5(cs, ecl == null ? -1 : rankOf(ecl), ecl == null ? -1 : suitOf(ecl));\n    return { score: sc, cat: catOf(sc), high: highOf(sc) };\n  }\n\n  const COMBOS = {};\n  function combos(n) {\n    if (COMBOS[n]) return COMBOS[n];\n    const out = [];\n    const rec = (start, acc) => {\n      if (acc.length === 5) { out.push(acc.slice()); return; }\n      for (let i = start; i < n; i++) { acc.push(i); rec(i + 1, acc); acc.pop(); }\n    };\n    rec(0, []);\n    return (COMBOS[n] = out);\n  }\n\n  // 7枚（5〜7枚）から最良の5枚を選ぶ。独自役で順位が変わるため全組み合わせを評価する\n  const F5 = [0, 0, 0, 0, 0];\n  function bestScore(cards, ecl) {\n    const eR = ecl == null ? -1 : rankOf(ecl), eS = ecl == null ? -1 : suitOf(ecl);\n    let best = -1, bi = null;\n    for (const idx of combos(cards.length)) {\n      for (let k = 0; k < 5; k++) F5[k] = cards[idx[k]];\n      const sc = score5(F5, eR, eS);\n      if (sc > best) { best = sc; bi = idx; }\n    }\n    return { score: best, idx: bi };\n  }\n  function bestHand(cards, ecl) {\n    if (cards.length < 5) return null;\n    const b = bestScore(cards, ecl);\n    return { score: b.score, cat: catOf(b.score), high: highOf(b.score), cards: b.idx.map((i) => cards[i]) };\n  }\n\n  function handName(h) {\n    if (!h) return '';\n    if (h.cat === CAT.STRAIGHT_FLUSH && h.high === 12) return 'ロイヤルフラッシュ';\n    if (h.cat === CAT.CORONA && h.high === 12) return 'ボーナスロイヤル';\n    return CAT_NAME[h.cat];\n  }\n\n  // 現在の手札＋場札で成立している役（5枚未満でもペア等を判定）\n  function partialHand(cards, ecl) {\n    if (cards.length >= 5) return bestHand(cards, ecl);\n    const cnt = {};\n    cards.forEach((c) => (cnt[rankOf(c)] = (cnt[rankOf(c)] || 0) + 1));\n    const eR = ecl == null ? -1 : rankOf(ecl);\n    const pairs = Object.keys(cnt).filter((k) => cnt[k] === 2).map(Number);\n    if (Object.values(cnt).some((v) => v === 3)) return { cat: CAT.TRIPS };\n    if (pairs.includes(eR)) return { cat: CAT.ECLIPSE_PAIR };\n    if (pairs.length >= 2) return { cat: CAT.TWO_PAIR };\n    if (pairs.length === 1) return { cat: CAT.PAIR };\n    return { cat: CAT.HIGH };\n  }\n\n  // ── スキル（シジル）。各ハンドで1回、自分の手番に使える ──\n  // target: opponent=相手を選ぶ / own=自分の手札を選ぶ / board=場札を選ぶ / opponentOwn=相手→自分の手札の順に選ぶ\n  const SIGILS = {\n    peek: { id: 'peek', name: 'のぞき見', cost: 3, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人の手札を1枚だけ、自分だけが見る' },\n    deepPeek: { id: 'deepPeek', name: 'じっくり見る', cost: 5, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人の手札を2枚とも、自分だけが見る' },\n    xray: { id: 'xray', name: '全員スキャン', cost: 5, streets: [0, 1, 2, 3], desc: '相手全員の手札を1枚ずつ、自分だけが見る' },\n    expose: { id: 'expose', name: '公開させる', cost: 2, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人の手札1枚を、全員に見えるように表にする' },\n    redraw: { id: 'redraw', name: 'カード交換', cost: 2, streets: [0, 1], target: 'own', desc: '自分の手札1枚を捨てて引き直す（フロップまで）' },\n    double: { id: 'double', name: 'ダブル交換', cost: 3, streets: [0], desc: '自分の手札を2枚とも引き直す（最初の手番だけ）' },\n    trade: { id: 'trade', name: '手札トレード', cost: 4, streets: [0, 1], target: 'opponentOwn', desc: '自分の手札1枚と、相手の手札1枚（ランダム）を入れ替える' },\n    foresight: { id: 'foresight', name: '先読み', cost: 2, streets: [0, 1, 2], desc: '次に開く場札を、自分だけ先に見る' },\n    deepSight: { id: 'deepSight', name: '3枚先読み', cost: 4, streets: [0, 1], desc: '山札の上から3枚を、自分だけ先に見る' },\n    burn: { id: 'burn', name: '場札スキップ', cost: 3, streets: [0, 1, 2], desc: '次に開く場札を誰にも見せずに捨て、1枚先へ進める' },\n    boardSwap: { id: 'boardSwap', name: '場札チェンジ', cost: 4, streets: [1, 2], target: 'board', desc: '開いている場札1枚を、山札の新しいカードに替える' },\n    shift: { id: 'shift', name: 'ボーナス変更', cost: 4, streets: [0, 1, 2, 3], desc: 'ボーナスカードを引き直す。全員のボーナス役の条件が変わる' },\n    pickRank: { id: 'pickRank', name: 'ボーナス指定', cost: 5, streets: [0, 1, 2], target: 'own', desc: 'ボーナスカードを、自分の手札1枚と同じ数字のカードに変える' },\n    pickSuit: { id: 'pickSuit', name: 'スート指定', cost: 4, streets: [0, 1, 2], target: 'own', desc: 'ボーナスカードを、自分の手札1枚と同じスートのカードに変える' },\n    ward: { id: 'ward', name: '保険', cost: 3, streets: [0, 1, 2, 3], desc: 'このハンドで降りた時、出したチップの半分が戻る' },\n    hide: { id: 'hide', name: 'ポーカーフェイス', cost: 2, streets: [0, 1, 2, 3], desc: 'このハンドの間、のぞき見・公開・トレードなどの対象にならない' },\n    seal: { id: 'seal', name: '封じ', cost: 2, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人は、このハンドでスキルを使えなくなる' },\n    drain: { id: 'drain', name: 'エネルギー吸収', cost: 1, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人のエネルギーを2つ奪う' },\n    charge: { id: 'charge', name: '充電', cost: 1, streets: [0, 1, 2, 3], desc: 'エネルギーを3つ回復する（実質+2）' },\n    potUp: { id: 'potUp', name: 'ポット増額', cost: 2, streets: [0, 1, 2, 3], desc: '自分を含む残っている全員が、ビッグブラインド1回分をポットに追加で入れる' },\n    oracle: { id: 'oracle', name: '勝率予報', cost: 3, streets: [0, 1, 2, 3], desc: '相手の本当の手札をもとに、今の自分の勝率（％）を教えてくれる' },\n    luckyDraw: { id: 'luckyDraw', name: 'ラッキードロー', cost: 4, streets: [0, 1, 2], target: 'own', desc: '山札から2枚引き、良い方を選んだ手札1枚と自動で入れ替える' },\n    pairUp: { id: 'pairUp', name: 'ペアメイク', cost: 6, streets: [0], target: 'own', desc: '選んだ手札1枚を、もう1枚と同じ数字に変えてペアにする（最初の手番だけ）' },\n    suitUp: { id: 'suitUp', name: 'スートそろえ', cost: 4, streets: [0, 1], target: 'own', desc: '選んだ手札1枚を、もう1枚と同じスートのカードに変える' },\n    reroll: { id: 'reroll', name: '山札シャッフル', cost: 2, streets: [0, 1, 2], desc: 'まだ開いていない場札を混ぜ直す。誰かの先読みも無効になる' },\n    steal: { id: 'steal', name: 'チップ強奪', cost: 4, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人の手持ちチップから、ビッグブラインド1回分を奪う' },\n    jackpot: { id: 'jackpot', name: 'ボーナス倍増', cost: 3, streets: [0, 1, 2, 3], desc: 'このハンドをボーナス役で勝つと、他の全員からビッグブラインド2回分ずつもらえる' },\n    counter: { id: 'counter', name: 'カウンター', cost: 2, streets: [0, 1, 2, 3], desc: '次に自分を狙った相手のスキルを1回無効にし、相手のエネルギーも1つ減らす' },\n    combo: { id: 'combo', name: 'スキル連打', cost: 3, streets: [0, 1, 2, 3], desc: 'このハンドで、もう1つの装備スキルも続けて使えるようになる' },\n    comeback: { id: 'comeback', name: '逆転のチャンス', cost: 1, streets: [0], desc: 'チップが最下位の時だけ使える。手札2枚を引き直し、エネルギーを満タンにする' },\n  };\n  const SIGIL_CATS = [\n    ['look', '見る', ['peek', 'deepPeek', 'xray', 'expose', 'foresight', 'deepSight', 'oracle']],\n    ['card', '手札・場札', ['redraw', 'double', 'luckyDraw', 'pairUp', 'suitUp', 'trade', 'boardSwap', 'burn', 'reroll', 'comeback']],\n    ['bonus', 'ボーナス', ['shift', 'pickRank', 'pickSuit', 'jackpot']],\n    ['guard', '守り・妨害', ['ward', 'hide', 'counter', 'seal', 'drain', 'steal']],\n    ['boost', '強化', ['charge', 'combo', 'potUp']],\n  ];\n  const BEGINNER_SIGILS = ['oracle', 'peek', 'redraw', 'ward', 'luckyDraw'];\n  // 相手を対象にするスキルのうち、ポーカーフェイス中の相手には効かないもの\n  const HIDE_BLOCKS = ['peek', 'deepPeek', 'xray', 'expose', 'trade', 'seal', 'drain', 'steal'];\n\n  const CHARACTERS = {\n    lumi: { id: 'lumi', name: 'ルミ', title: 'エネルギー型', color: '#ffb35c', shape: 'sun', passive: '開始エネルギー+1、最大エネルギー6' },\n    crow: { id: 'crow', name: 'クロウ', title: 'のぞき見型', color: '#9b8cff', shape: 'moon', passive: 'のぞき見・じっくり見るのコスト-1', discount: ['peek', 'deepPeek'] },\n    nagi: { id: 'nagi', name: 'ナギ', title: '先読み型', color: '#3fd0c0', shape: 'wave', passive: '先読み・3枚先読み・カード交換のコスト-1', discount: ['foresight', 'deepSight', 'redraw'] },\n    veil: { id: 'veil', name: 'ヴェイル', title: 'ボーナス型', color: '#ff5d73', shape: 'ring', passive: 'ボーナス役で勝つとエネルギー+2' },\n    mika: { id: 'mika', name: 'ミカ', title: '交換型', color: '#7ee081', shape: 'swap', passive: 'ダブル交換・手札トレード・場札チェンジのコスト-1', discount: ['double', 'trade', 'boardSwap'] },\n    ren: { id: 'ren', name: 'レン', title: 'スキャン型', color: '#6fb6ff', shape: 'eye', passive: '全員スキャン・公開させるのコスト-1', discount: ['xray', 'expose'] },\n    sora: { id: 'sora', name: 'ソラ', title: '充電型', color: '#ffe066', shape: 'bolt', passive: '毎ハンドのエネルギー回復+1' },\n    kaito: { id: 'kaito', name: 'カイト', title: '守り型', color: '#c9a27a', shape: 'shield', passive: '保険で戻るチップが半分→4分の3に増える' },\n    yuzu: { id: 'yuzu', name: 'ユズ', title: '妨害型', color: '#ff8fd0', shape: 'cross', passive: '封じ・エネルギー吸収・ポーカーフェイスのコスト-1', discount: ['seal', 'drain', 'hide'] },\n    rio: { id: 'rio', name: 'リオ', title: 'ボーナス操作型', color: '#ff9f43', shape: 'star', passive: 'ボーナス変更・ボーナス指定・スート指定のコスト-1', discount: ['shift', 'pickRank', 'pickSuit'] },\n  };\n\n  function sigilCost(charId, sigilId, rules) {\n    let c = SIGILS[sigilId].cost;\n    const ch = CHARACTERS[charId];\n    if (ch && ch.discount && ch.discount.includes(sigilId)) c -= 1;\n    if (rules && rules.sigilCostMod) c += rules.sigilCostMod;\n    return Math.max(1, c);\n  }\n  const energyCap = (p, rules) => (rules.energyCap || 5) + (p.char === 'lumi' ? 1 : 0);\n\n  const BLINDS = [[10, 20], [15, 30], [25, 50], [40, 80], [60, 120], [100, 200], [150, 300],\n    [250, 500], [400, 800], [600, 1200], [1000, 2000], [1500, 3000], [2500, 5000]];\n\n  const DEFAULT_RULES = {\n    startChips: 1000, blindEvery: 6, maxHands: 0, energyStart: 1, energyRegen: 1, energyCap: 5,\n    noSigils: false, eclipseSuit: null, sigilCostMod: 0,\n  };\n\n  function shuffle(a, rand) {\n    for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; }\n    return a;\n  }\n\n  class Match {\n    constructor(opts) {\n      this.rand = opts.rand;\n      this.ev = [];\n      if (opts.state) { this.s = opts.state; return; }\n      const rules = Object.assign({}, DEFAULT_RULES, opts.rules || {});\n      this.s = {\n        rules, handNo: 0, dealer: -1, street: -1, board: [], eclipse: null, deck: [],\n        toAct: -1, currentBet: 0, minRaise: 0, sb: 0, bb: 0, phase: 'idle', nonce: 0,\n        lastResult: null, standings: null, elimOrder: [], showdown: false,\n        players: opts.players.map((p) => {\n          const o = p.overrides || {};\n          return {\n            id: p.id, name: p.name, char: CHARACTERS[p.char] ? p.char : 'lumi',\n            cos: { frame: String((p.cos && p.cos.frame) || 'none').slice(0, 16), name: String((p.cos && p.cos.name) || 'white').slice(0, 16), back: String((p.cos && p.cos.back) || 'corona').slice(0, 16) },\n            sigils: (p.sigils || []).filter((x) => SIGILS[x]).slice(0, o.sigilSlots || 2),\n            isCpu: !!p.isCpu, level: p.level || 1,\n            chips: o.chips || rules.startChips,\n            energy: (o.energyStart != null ? o.energyStart : rules.energyStart) + (p.char === 'lumi' ? 1 : 0),\n            regen: o.energyRegen != null ? o.energyRegen : rules.energyRegen,\n            hole: [], bet: 0, contrib: 0, folded: false, allIn: false, acted: false, out: false,\n            usedSigil: false, ward: false, peeks: {}, foresight: null, lastAction: '', leaving: false,\n            stats: { handsPlayed: 0, handsWon: 0, catWins: {}, sigilsUsed: 0, biggestPot: 0, wardSaved: 0, peeks: 0 },\n          };\n        }),\n      };\n    }\n\n    get players() { return this.s.players; }\n    idxOf(id) { return this.s.players.findIndex((p) => p.id === id); }\n    emit(e) { this.ev.push(e); }\n    drain() { const e = this.ev; this.ev = []; return e; }\n    _draw() { return this.s.deck.pop(); }\n    _nextActive(i) {\n      const n = this.players.length;\n      for (let k = 1; k <= n; k++) { const j = (i + k + n) % n; if (!this.players[j].out) return j; }\n      return -1;\n    }\n    _needsAct(p) { return !p.folded && !p.out && !p.allIn && (!p.acted || p.bet < this.s.currentBet); }\n    _findNext(from) {\n      const n = this.players.length;\n      for (let k = 1; k <= n; k++) { const j = (from + k) % n; if (this._needsAct(this.players[j])) return j; }\n      return -1;\n    }\n    _ableCount() { return this.players.filter((p) => !p.folded && !p.out && !p.allIn).length; }\n    _liveCount() { return this.players.filter((p) => !p.folded && !p.out).length; }\n\n    start() { this.s.dealer = this.rand(this.players.length) - 1; this.startHand(); }\n\n    startHand() {\n      const s = this.s, R = s.rules;\n      s.handNo++; s.phase = 'play'; s.showdown = false; s.lastResult = null; s.board = []; s.revealed = {};\n      const lvl = Math.min(Math.floor((s.handNo - 1) / R.blindEvery), BLINDS.length - 1);\n      s.sb = BLINDS[lvl][0]; s.bb = BLINDS[lvl][1];\n      s.dealer = this._nextActive(s.dealer);\n      for (const p of this.players) {\n        Object.assign(p, { hole: [], bet: 0, contrib: 0, folded: p.out, allIn: false, acted: false,\n          usedSigil: false, ward: false, peeks: {}, foresight: null, lastAction: '', sealed: false, hidden: false, jackpot: false, counter: false, comboUsed: false });\n        if (!p.out) {\n          if (s.handNo > 1) p.energy = Math.min(energyCap(p, R), p.energy + p.regen + (p.char === 'sora' ? 1 : 0));\n          p.stats.handsPlayed++;\n        }\n      }\n      s.deck = shuffle([...Array(52).keys()], this.rand);\n      if (R.eclipseSuit != null) {\n        const cand = s.deck.filter((c) => suitOf(c) === R.eclipseSuit);\n        s.eclipse = cand[this.rand(cand.length)];\n        s.deck.splice(s.deck.indexOf(s.eclipse), 1);\n      } else s.eclipse = this._draw();\n      const active = this.players.map((p, i) => i).filter((i) => !this.players[i].out);\n      for (let r = 0; r < 2; r++) {\n        let i = s.dealer;\n        for (let k = 0; k < active.length; k++) { i = this._nextActive(i); this.players[i].hole.push(this._draw()); }\n      }\n      let sbI, bbI;\n      if (active.length === 2) { sbI = s.dealer; bbI = this._nextActive(s.dealer); }\n      else { sbI = this._nextActive(s.dealer); bbI = this._nextActive(sbI); }\n      this._put(this.players[sbI], Math.min(s.sb, this.players[sbI].chips));\n      this._put(this.players[bbI], Math.min(s.bb, this.players[bbI].chips));\n      this.players[sbI].lastAction = 'SB'; this.players[bbI].lastAction = 'BB';\n      s.currentBet = s.bb; s.minRaise = s.bb; s.street = 0; s.toAct = bbI;\n      s.nonce++;\n      this.emit({ t: 'handStart', handNo: s.handNo, dealer: s.dealer, sb: s.sb, bb: s.bb, eclipse: s.eclipse });\n      this._advance(true);\n    }\n\n    _put(p, amt) {\n      p.chips -= amt; p.bet += amt; p.contrib += amt;\n      if (p.chips === 0) p.allIn = true;\n    }\n\n    legal(pid) {\n      const s = this.s, i = this.idxOf(pid), p = this.players[i];\n      if (s.phase !== 'play' || i !== s.toAct) return null;\n      const toCall = Math.min(s.currentBet - p.bet, p.chips);\n      const max = p.bet + p.chips;\n      const canRaise = p.chips > s.currentBet - p.bet;\n      return {\n        fold: true, check: toCall === 0, call: toCall,\n        raise: canRaise ? { min: Math.min(s.currentBet + s.minRaise, max), max } : null,\n        pot: this.pot(),\n      };\n    }\n\n    pot() { return this.players.reduce((a, p) => a + p.contrib, 0); }\n\n    act(pid, a) {\n      const s = this.s, i = this.idxOf(pid);\n      if (s.phase !== 'play') throw new Error('ハンド進行中ではありません');\n      if (i !== s.toAct) throw new Error('あなたの手番ではありません');\n      const p = this.players[i];\n      const toCall = s.currentBet - p.bet;\n      let type = a.type;\n      if (type === 'allin') type = p.bet + p.chips > s.currentBet ? 'raise' : 'call';\n      if (type === 'call' && toCall <= 0) type = 'check';\n      let label = '';\n      if (type === 'fold') {\n        p.folded = true; label = 'フォールド';\n        if (p.ward && p.contrib > 0) {\n          const back = Math.floor(p.contrib * (p.char === 'kaito' ? 0.75 : 0.5));\n          p.contrib -= back; p.chips += back; p.stats.wardSaved += back;\n          this.emit({ t: 'ward', pid, amount: back });\n        }\n      } else if (type === 'check') {\n        if (toCall > 0) throw new Error('チェックできません');\n        label = 'チェック';\n      } else if (type === 'call') {\n        const amt = Math.min(toCall, p.chips);\n        this._put(p, amt); label = p.allIn ? 'オールイン' : 'コール';\n      } else if (type === 'raise') {\n        const max = p.bet + p.chips;\n        let to = Math.floor(a.type === 'allin' ? max : Number(a.amount));\n        if (!Number.isFinite(to)) throw new Error('金額が不正です');\n        to = Math.min(to, max);\n        if (to <= s.currentBet) throw new Error('レイズ額が足りません');\n        if (to < s.currentBet + s.minRaise && to < max) throw new Error('最低レイズ額に届いていません');\n        const inc = to - s.currentBet;\n        this._put(p, to - p.bet);\n        if (inc >= s.minRaise) {\n          s.minRaise = inc;\n          for (const q of this.players) if (q !== p) q.acted = false;\n        }\n        s.currentBet = to;\n        label = p.allIn ? 'オールイン' : (s.currentBet === inc ? 'ベット' : 'レイズ');\n      } else throw new Error('不明なアクション');\n      p.acted = true; p.lastAction = label;\n      s.nonce++;\n      this.emit({ t: 'action', pid, action: type, label, amount: p.bet, pot: this.pot() });\n      this._advance(false);\n    }\n\n    useSigil(pid, sigilId, params) {\n      params = params || {};\n      const s = this.s, i = this.idxOf(pid), p = this.players[i], R = s.rules;\n      if (s.phase !== 'play' || i !== s.toAct) throw new Error('自分の手番にだけ使えます');\n      if (R.noSigils) throw new Error('このルールではスキルを使えません');\n      if (p.sealed) throw new Error('このハンドはスキルを封じられています');\n      if (p.usedSigil) throw new Error('スキルは1ハンドに1回までです');\n      if (sigilId === 'combo' && p.comboUsed) throw new Error('スキル連打はもう使いました');\n      if (sigilId === 'comeback' && !this._isLowest(p)) throw new Error('チップが最下位の時だけ使えます');\n      if (!p.sigils.includes(sigilId)) throw new Error('そのスキルを装備していません');\n      const def = SIGILS[sigilId];\n      if (!def.streets.includes(s.street)) throw new Error('今は使えません');\n      const cost = sigilCost(p.char, sigilId, R);\n      if (p.energy < cost) throw new Error('エネルギーが足りません');\n      const pub = { t: 'sigil', pid, sigil: sigilId };\n      const card = Number.isInteger(params.card) ? params.card : 0;\n      const ownIdx = card === 1 ? 1 : 0;\n      // 相手を選ぶスキルの共通チェック\n      let t = null;\n      if (def.target === 'opponent' || def.target === 'opponentOwn') {\n        const ti = this.idxOf(params.target);\n        t = this.players[ti];\n        if (!t || ti === i || t.folded || t.out) throw new Error('対象が不正です');\n        if (t.hidden && HIDE_BLOCKS.includes(sigilId)) throw new Error('その相手はポーカーフェイス中です');\n        pub.target = t.id;\n        if (t.counter && HIDE_BLOCKS.includes(sigilId)) { // カウンター発動：スキルは不発、使った側のエネルギーも減る\n          t.counter = false;\n          p.energy = Math.max(0, p.energy - cost - 1);\n          p.usedSigil = true; p.stats.sigilsUsed++; s.nonce++;\n          pub.countered = true;\n          this.emit(pub);\n          return;\n        }\n      }\n      const forget = (cards) => { // 動いたカードの「見えている情報」を消す\n        for (const q of this.players) for (const k of Object.keys(q.peeks)) q.peeks[k] = q.peeks[k].filter((c) => !cards.includes(c));\n        for (const k of Object.keys(s.revealed)) s.revealed[k] = s.revealed[k].filter((c) => !cards.includes(c));\n      };\n      const peekOne = (tg) => {\n        const known = p.peeks[tg.id] || [];\n        const unseen = tg.hole.filter((c) => !known.includes(c));\n        if (!unseen.length) return false;\n        const c = unseen[this.rand(unseen.length)];\n        p.peeks[tg.id] = known.concat([c]); p.stats.peeks++;\n        this.emit({ t: 'peekResult', to: pid, target: tg.id, card: c });\n        return true;\n      };\n      const pickInto = (k, pred) => {\n        const cand = s.deck.filter(pred);\n        if (!cand.length) throw new Error('条件に合うカードが山札に残っていません');\n        const c = cand[this.rand(cand.length)];\n        s.deck.splice(s.deck.indexOf(c), 1);\n        const old = p.hole[k]; p.hole[k] = c; forget([old]);\n        this.emit({ t: 'redrawResult', to: pid, index: k, old, card: c });\n      };\n      const pickBonus = (pred) => {\n        const cand = s.deck.filter(pred);\n        if (!cand.length) throw new Error('条件に合うカードが山札に残っていません');\n        const c = cand[this.rand(cand.length)];\n        s.deck.splice(s.deck.indexOf(c), 1);\n        s.eclipse = c; pub.eclipse = c;\n      };\n      switch (sigilId) {\n        case 'peek': if (!peekOne(t)) throw new Error('もう全部見えています'); break;\n        case 'deepPeek': { let n = 0; while (peekOne(t)) n++; if (!n) throw new Error('もう全部見えています'); break; }\n        case 'xray': {\n          const opp = this.players.filter((q, k) => k !== i && !q.folded && !q.out && !q.hidden);\n          let n = 0; for (const q of opp) if (peekOne(q)) n++;\n          if (!n) throw new Error('見られる相手がいません');\n          break;\n        }\n        case 'expose': {\n          const shown = s.revealed[t.id] || [];\n          const rest = t.hole.filter((c) => !shown.includes(c));\n          if (!rest.length) throw new Error('もう全部表になっています');\n          const c = rest[this.rand(rest.length)];\n          s.revealed[t.id] = shown.concat([c]); pub.card = c;\n          break;\n        }\n        case 'redraw': {\n          const old = p.hole[ownIdx];\n          p.hole[ownIdx] = this._draw(); forget([old]);\n          this.emit({ t: 'redrawResult', to: pid, index: ownIdx, old, card: p.hole[ownIdx] });\n          break;\n        }\n        case 'double': {\n          const old = p.hole.slice();\n          p.hole = [this._draw(), this._draw()]; forget(old);\n          this.emit({ t: 'handResult', to: pid, old, cards: p.hole.slice() });\n          break;\n        }\n        case 'trade': {\n          const k = this.rand(t.hole.length);\n          const mine = p.hole[ownIdx], theirs = t.hole[k];\n          p.hole[ownIdx] = theirs; t.hole[k] = mine; forget([mine, theirs]);\n          this.emit({ t: 'tradeResult', to: pid, target: t.id, gave: mine, got: theirs });\n          this.emit({ t: 'tradedAway', to: t.id, by: pid, lost: theirs, got: mine });\n          break;\n        }\n        case 'foresight': p.foresight = s.deck[s.deck.length - 1]; this.emit({ t: 'foresightResult', to: pid, card: p.foresight }); break;\n        case 'deepSight': {\n          const cards = s.deck.slice(-3).reverse();\n          p.foresight = cards[0];\n          this.emit({ t: 'deepSightResult', to: pid, cards });\n          break;\n        }\n        case 'burn':\n          this._draw();\n          for (const q of this.players) if (q.foresight != null) q.foresight = -1; // 見た札は消えた\n          break;\n        case 'boardSwap': {\n          if (!(card >= 0 && card < s.board.length)) throw new Error('場札を選んでください');\n          const old = s.board[card];\n          s.board[card] = this._draw();\n          for (const q of this.players) if (q.foresight != null) q.foresight = -1;\n          pub.index = card; pub.old = old; pub.card = s.board[card];\n          break;\n        }\n        case 'shift': s.eclipse = this._draw(); pub.eclipse = s.eclipse; break;\n        case 'pickRank': pickBonus((c) => rankOf(c) === rankOf(p.hole[ownIdx])); break;\n        case 'pickSuit': pickBonus((c) => suitOf(c) === suitOf(p.hole[ownIdx])); break;\n        case 'ward': p.ward = true; break;\n        case 'hide': p.hidden = true; break;\n        case 'seal': t.sealed = true; break;\n        case 'drain': {\n          const n = Math.min(2, t.energy);\n          t.energy -= n; p.energy = Math.min(energyCap(p, R) + cost, p.energy + n); pub.amount = n;\n          break;\n        }\n        case 'charge': p.energy = Math.min(energyCap(p, R) + cost, p.energy + 3); break;\n        case 'potUp': {\n          let total = 0;\n          for (const q of this.players) {\n            if (q.folded || q.out || q.allIn) continue;\n            const a = Math.min(s.bb, q.chips);\n            q.chips -= a; q.contrib += a; total += a;\n            if (q.chips === 0) q.allIn = true;\n          }\n          pub.amount = total;\n          break;\n        }\n        case 'oracle': {\n          const pct = this._trueEquity(i, 400);\n          pub.done = true;\n          this.emit({ t: 'oracleResult', to: pid, pct });\n          break;\n        }\n        case 'luckyDraw': {\n          const old = p.hole[ownIdx];\n          const a = this._draw(), b = this._draw();\n          const val = (c) => { const h = p.hole.slice(); h[ownIdx] = c; return this._handValue(h); };\n          const kept = val(a) >= val(b) ? a : b;\n          p.hole[ownIdx] = kept; forget([old]);\n          this.emit({ t: 'luckyResult', to: pid, old, drawn: [a, b], kept });\n          break;\n        }\n        case 'pairUp': pickInto(ownIdx, (c) => rankOf(c) === rankOf(p.hole[1 - ownIdx])); break;\n        case 'suitUp': pickInto(ownIdx, (c) => suitOf(c) === suitOf(p.hole[1 - ownIdx])); break;\n        case 'reroll':\n          shuffle(s.deck, this.rand);\n          for (const q of this.players) if (q.foresight != null) q.foresight = -1;\n          break;\n        case 'steal': {\n          const n = Math.min(s.bb, t.chips);\n          if (n <= 0) throw new Error('その相手はチップを持っていません');\n          t.chips -= n; p.chips += n; pub.amount = n;\n          if (t.chips === 0) { t.allIn = true; t.acted = true; }\n          break;\n        }\n        case 'jackpot': p.jackpot = true; break;\n        case 'counter': p.counter = true; break;\n        case 'combo': break;\n        case 'comeback': {\n          const old = p.hole.slice();\n          p.hole = [this._draw(), this._draw()]; forget(old);\n          this.emit({ t: 'handResult', to: pid, old, cards: p.hole.slice() });\n          break;\n        }\n        default: throw new Error('不明なスキル');\n      }\n      p.energy = Math.max(0, Math.min(energyCap(p, R), p.energy - cost));\n      if (sigilId === 'comeback') p.energy = energyCap(p, R);\n      p.usedSigil = true; p.stats.sigilsUsed++;\n      if (sigilId === 'combo') { p.usedSigil = false; p.comboUsed = true; }\n      s.nonce++;\n      this.emit(pub);\n      // ポット増額で自分がオールインになった場合は手番を進める\n      if (p.allIn) { p.acted = true; this._advance(false); }\n    }\n\n    _isLowest(p) {\n      const alive = this.players.filter((q) => !q.out);\n      const mine = p.chips + p.contrib;\n      return alive.every((q) => q === p || q.chips + q.contrib >= mine);\n    }\n    _handValue(hole) {\n      const cards = hole.concat(this.s.board);\n      if (cards.length >= 5) return bestScore(cards, this.s.eclipse).score;\n      const h = partialHand(cards, this.s.eclipse);\n      return h.cat * 100 + Math.max(...hole.map(rankOf));\n    }\n    // 相手の実際の手札を使った勝率（サーバー側で計算し、本人にだけ％を伝える）\n    _trueEquity(i, sims) {\n      const s = this.s, me = this.players[i];\n      const opps = this.players.filter((q, k) => k !== i && !q.folded && !q.out);\n      const known = new Set(s.board.concat(me.hole, s.eclipse != null ? [s.eclipse] : []));\n      opps.forEach((q) => q.hole.forEach((c) => known.add(c)));\n      const rest = []; for (let c = 0; c < 52; c++) if (!known.has(c)) rest.push(c);\n      const need = 5 - s.board.length;\n      let win = 0;\n      for (let n = 0; n < sims; n++) {\n        for (let k = 0; k < need; k++) { const j = k + this.rand(rest.length - k); const t = rest[k]; rest[k] = rest[j]; rest[j] = t; }\n        const board = s.board.concat(rest.slice(0, need));\n        const mine = bestScore(me.hole.concat(board), s.eclipse).score;\n        let best = 0, ties = 0, lose = false;\n        for (const q of opps) {\n          const sc = bestScore(q.hole.concat(board), s.eclipse).score;\n          if (sc > mine) { lose = true; break; }\n          if (sc === mine) ties++;\n          best = Math.max(best, sc);\n        }\n        if (!lose) win += 1 / (ties + 1);\n      }\n      return Math.round((win / sims) * 100);\n    }\n\n    // 退出・切断が確定したプレイヤー\n    forfeit(pid) {\n      const i = this.idxOf(pid), p = this.players[i];\n      if (!p || p.out) return;\n      p.leaving = true;\n      if (this.s.phase === 'play' && this.s.toAct === i) this.act(pid, { type: 'fold' });\n      else if (this.s.phase === 'play' && !p.folded) {\n        p.folded = true; p.lastAction = '退出'; this.s.nonce++;\n        if (this._liveCount() <= 1) this._settle(false);\n      }\n      else if (this.s.phase !== 'play') { p.out = true; this._checkMatchOver(); }\n    }\n\n    _advance(fromStart) {\n      const s = this.s;\n      if (this._liveCount() <= 1) return this._settle(false);\n      const from = s.toAct;\n      const nx = this._findNext(from);\n      if (nx !== -1 && !(this._ableCount() === 1 && this.players[nx].bet >= s.currentBet && !fromStart)) {\n        s.toAct = nx;\n        this.emit({ t: 'turn', pid: this.players[nx].id });\n        return;\n      }\n      // ストリート終了\n      while (true) {\n        if (s.street === 3) return this._settle(true);\n        this._nextStreet();\n        if (this._ableCount() <= 1) continue; // 全員オールイン → 自動で最後まで開く\n        const n = this._findNext(s.dealer);\n        if (n === -1) continue;\n        s.toAct = n;\n        this.emit({ t: 'turn', pid: this.players[n].id });\n        return;\n      }\n    }\n\n    _nextStreet() {\n      const s = this.s;\n      s.street++;\n      for (const p of this.players) { p.bet = 0; p.acted = false; p.foresight = null; if (!p.folded) p.lastAction = ''; }\n      s.currentBet = 0; s.minRaise = s.bb;\n      const n = s.street === 1 ? 3 : 1;\n      const cards = [];\n      for (let k = 0; k < n; k++) cards.push(this._draw());\n      s.board.push(...cards);\n      s.toAct = -1; s.nonce++;\n      this.emit({ t: 'street', street: s.street, cards });\n    }\n\n    _settle(showdown) {\n      const s = this.s, P = this.players;\n      s.toAct = -1; s.showdown = showdown;\n      // コールされなかった分を返す\n      const order = P.map((p, i) => i).sort((a, b) => P[b].contrib - P[a].contrib);\n      if (order.length > 1 && P[order[0]].contrib > P[order[1]].contrib) {\n        const back = P[order[0]].contrib - P[order[1]].contrib;\n        P[order[0]].contrib -= back; P[order[0]].chips += back;\n      }\n      const hands = {};\n      if (showdown) {\n        for (const p of P) if (!p.folded && !p.out) {\n          const h = bestHand(p.hole.concat(s.board), s.eclipse);\n          hands[p.id] = { cat: h.cat, name: handName(h), cards: h.cards, score: h.score, hole: p.hole.slice() };\n        }\n      }\n      // サイドポット計算\n      const rem = P.map((p) => p.contrib);\n      const pots = [];\n      while (true) {\n        const elig = P.map((p, i) => i).filter((i) => !P[i].folded && !P[i].out && rem[i] > 0);\n        if (!elig.length) break;\n        const m = Math.min(...elig.map((i) => rem[i]));\n        let amt = 0;\n        for (let i = 0; i < P.length; i++) { const t = Math.min(rem[i], m); amt += t; rem[i] -= t; }\n        pots.push({ amount: amt, elig });\n      }\n      const left = rem.reduce((a, b) => a + b, 0);\n      if (left > 0 && pots.length) pots[pots.length - 1].amount += left;\n      const potResults = [];\n      const won = {};\n      for (const pot of pots) {\n        let winners;\n        if (!showdown) winners = pot.elig;\n        else {\n          const best = Math.max(...pot.elig.map((i) => hands[P[i].id].score));\n          winners = pot.elig.filter((i) => hands[P[i].id].score === best);\n        }\n        // 端数はディーラーの左から\n        winners.sort((a, b) => ((a - s.dealer - 1 + P.length) % P.length) - ((b - s.dealer - 1 + P.length) % P.length));\n        const share = Math.floor(pot.amount / winners.length);\n        let extra = pot.amount - share * winners.length;\n        for (const w of winners) {\n          const g = share + (extra > 0 ? 1 : 0); if (extra > 0) extra--;\n          P[w].chips += g; won[P[w].id] = (won[P[w].id] || 0) + g;\n        }\n        potResults.push({ amount: pot.amount, winners: winners.map((w) => P[w].id) });\n      }\n      const total = pots.reduce((a, p) => a + p.amount, 0);\n      for (const id of Object.keys(won)) {\n        const p = P[this.idxOf(id)];\n        p.stats.handsWon++;\n        p.stats.biggestPot = Math.max(p.stats.biggestPot, total);\n        if (showdown && hands[id]) {\n          const c = hands[id].cat;\n          p.stats.catWins[c] = (p.stats.catWins[c] || 0) + 1;\n          if (p.char === 'veil' && ECLIPSE_CATS.includes(c)) p.energy = Math.min(energyCap(p, s.rules), p.energy + 2);\n        }\n      }\n      for (const p of P) { p.contrib = 0; p.bet = 0; }\n      const jackpots = [];\n      if (showdown) {\n        for (const id of Object.keys(won)) {\n          const w = P[this.idxOf(id)];\n          if (!w.jackpot || !hands[id] || !ECLIPSE_CATS.includes(hands[id].cat)) continue;\n          let got = 0;\n          for (const q of P) {\n            if (q === w || q.out) continue;\n            const a = Math.min(q.chips, s.bb * 2);\n            q.chips -= a; w.chips += a; got += a;\n          }\n          if (got) { won[id] += got; jackpots.push({ pid: id, amount: got }); }\n        }\n      }\n      s.lastResult = { showdown, pots: potResults, hands, won, total, jackpots };\n      s.phase = 'handOver'; s.nonce++;\n      this.emit({ t: 'handEnd', result: s.lastResult });\n      for (const p of P) {\n        if (!p.out && (p.chips <= 0 || p.leaving)) { p.out = true; s.elimOrder.push(p.id); this.emit({ t: 'eliminated', pid: p.id }); }\n      }\n      this._checkMatchOver();\n    }\n\n    _checkMatchOver() {\n      const s = this.s, P = this.players;\n      const alive = P.filter((p) => !p.out);\n      const limit = s.rules.maxHands && s.handNo >= s.rules.maxHands;\n      if (alive.length > 1 && !limit) return;\n      const ranked = alive.slice().sort((a, b) => b.chips - a.chips)\n        .concat(s.elimOrder.slice().reverse().map((id) => P[this.idxOf(id)]))\n        .concat(P.filter((p) => p.out && !s.elimOrder.includes(p.id)));\n      s.standings = ranked.map((p, k) => ({ id: p.id, name: p.name, place: k + 1, chips: p.chips }));\n      s.phase = 'matchOver'; s.nonce++;\n      this.emit({ t: 'matchEnd', standings: s.standings });\n    }\n\n    nextHand() { if (this.s.phase === 'handOver') this.startHand(); }\n\n    // そのプレイヤーに見せてよい情報だけを返す（非公開情報はここで除去）\n    viewFor(pid) {\n      const s = this.s;\n      const me = this.idxOf(pid);\n      const reveal = s.phase !== 'play' && s.showdown;\n      const players = this.players.map((p, i) => {\n        let hole;\n        if (i === me || (reveal && !p.folded && !p.out)) hole = p.hole.slice();\n        else { const shown = (s.revealed && s.revealed[p.id]) || []; hole = p.hole.map((c) => (shown.includes(c) ? c : -1)); }\n        return {\n          id: p.id, name: p.name, char: p.char, isCpu: p.isCpu, level: p.level, cos: p.cos || { frame: 'none', name: 'white' },\n          chips: p.chips, energy: p.energy, energyCap: energyCap(p, s.rules), bet: p.bet, contrib: p.contrib,\n          folded: p.folded, allIn: p.allIn, out: p.out, lastAction: p.lastAction, ward: p.ward,\n          usedSigil: p.usedSigil, sigilCount: p.sigils.length, hole, sealed: !!p.sealed, hidden: !!p.hidden, jackpot: !!p.jackpot, counter: !!p.counter,\n        };\n      });\n      const v = {\n        handNo: s.handNo, street: s.street, phase: s.phase, board: s.board.slice(), eclipse: s.eclipse,\n        pot: this.pot(), currentBet: s.currentBet, sb: s.sb, bb: s.bb, dealer: s.dealer,\n        toAct: s.toAct, toActId: s.toAct >= 0 ? this.players[s.toAct].id : null, me, players,\n        nonce: s.nonce, rules: { noSigils: !!s.rules.noSigils, maxHands: s.rules.maxHands, blindEvery: s.rules.blindEvery },\n        lastResult: s.lastResult, standings: s.standings,\n      };\n      if (me >= 0) {\n        const p = this.players[me];\n        v.legal = this.legal(pid);\n        v.peeks = p.peeks;\n        v.foresight = p.foresight;\n        v.sigils = p.sigils.map((id) => {\n          const cost = sigilCost(p.char, id, s.rules);\n          const ok = s.phase === 'play' && s.toAct === me && !p.usedSigil && !p.sealed && !s.rules.noSigils &&\n            !(id === 'combo' && p.comboUsed) && !(id === 'comeback' && !this._isLowest(p)) &&\n            p.energy >= cost && SIGILS[id].streets.includes(s.street);\n          return { id, name: SIGILS[id].name, cost, usable: ok, target: SIGILS[id].target || null };\n        });\n        v.stats = p.stats;\n      }\n      return v;\n    }\n  }\n\n  return {\n    Match, bestHand, bestScore, eval5, handName, partialHand, cardStr, rankOf, suitOf, shuffle,\n    CAT, CAT_NAME, CAT_DESC, ECLIPSE_CATS, SIGILS, CHARACTERS, BLINDS, DEFAULT_RULES,\n    RANK_LABEL, SUIT_SYM, sigilCost, HIDE_BLOCKS, SIGIL_CATS, BEGINNER_SIGILS,\n  };\n});\n\n</script>\n<script>/* shared/ai.js */\n/* ECLIPSE HOLD'EM — CPU思考（モンテカルロで勝率を見積もり、ポットオッズで判断） */\n(function (root, factory) {\n  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));\n  else root.EclipseAI = factory(root.EclipseEngine);\n})(typeof self !== 'undefined' ? self : this, function (E) {\n  'use strict';\n\n  const LEVELS = {\n    easy: { sims: 90, noise: 0.16, bluff: 0.05, aggression: 0.7, sigilRate: 0.35, callBias: 0.06 },\n    normal: { sims: 180, noise: 0.08, bluff: 0.09, aggression: 1.0, sigilRate: 0.6, callBias: 0.02 },\n    hard: { sims: 320, noise: 0.03, bluff: 0.13, aggression: 1.2, sigilRate: 0.85, callBias: 0 },\n  };\n\n  function equity(hole, board, eclipse, nOpp, dead, sims) {\n    const known = new Set(hole.concat(board, dead || []));\n    if (eclipse != null) known.add(eclipse);\n    const rest = [];\n    for (let c = 0; c < 52; c++) if (!known.has(c)) rest.push(c);\n    const need = nOpp * 2 + (5 - board.length);\n    let win = 0;\n    for (let s = 0; s < sims; s++) {\n      for (let i = 0; i < need; i++) {\n        const j = i + Math.floor(Math.random() * (rest.length - i));\n        const t = rest[i]; rest[i] = rest[j]; rest[j] = t;\n      }\n      const full = board.concat(rest.slice(nOpp * 2, need));\n      const mine = E.bestScore(hole.concat(full), eclipse).score;\n      let best = 0, ties = 0, lose = false;\n      for (let o = 0; o < nOpp; o++) {\n        const sc = E.bestScore([rest[o * 2], rest[o * 2 + 1]].concat(full), eclipse).score;\n        if (sc > mine) { lose = true; break; }\n        if (sc === mine) ties++;\n        best = Math.max(best, sc);\n      }\n      if (!lose) win += 1 / (ties + 1);\n    }\n    return win / sims;\n  }\n\n  function chooseSigil(v, level) {\n    const L = LEVELS[level] || LEVELS.normal;\n    if (!v.sigils || Math.random() > L.sigilRate) return null;\n    const me = v.players[v.me];\n    const usable = v.sigils.filter((s) => s.usable);\n    if (!usable.length) return null;\n    const has = (id) => usable.find((s) => s.id === id);\n    const [a, b] = me.hole;\n    const ra = E.rankOf(a), rb = E.rankOf(b);\n    const toCall = v.legal ? v.legal.call : 0;\n    const opps = v.players.filter((p, i) => i !== v.me && !p.folded && !p.out);\n    const visible = opps.filter((p) => !p.hidden);\n    const bettor = visible.slice().sort((x, y) => y.bet - x.bet)[0];\n    const richE = opps.slice().sort((x, y) => y.energy - x.energy)[0];\n    const lowIdx = ra < rb ? 0 : 1, highIdx = 1 - lowIdx;\n    const r = Math.random();\n    if (has('comeback')) return { id: 'comeback' };\n    if (has('combo') && me.energy >= 5 && r < 0.5) return { id: 'combo' };\n    if (has('double') && ra !== rb && Math.max(ra, rb) <= 6) return { id: 'double' };\n    if (has('pairUp') && ra !== rb && Math.max(ra, rb) >= 8) return { id: 'pairUp', params: { card: lowIdx } };\n    if (has('luckyDraw') && ra !== rb && Math.min(ra, rb) <= 7 && r < 0.6) return { id: 'luckyDraw', params: { card: lowIdx } };\n    if (has('suitUp') && E.suitOf(a) !== E.suitOf(b) && Math.min(ra, rb) >= 7 && r < 0.5) return { id: 'suitUp', params: { card: lowIdx } };\n    if (has('jackpot') && (E.rankOf(v.eclipse) === ra || E.rankOf(v.eclipse) === rb || E.suitOf(v.eclipse) === E.suitOf(a))) return { id: 'jackpot' };\n    if (has('oracle') && toCall > v.bb && r < 0.6) return { id: 'oracle' };\n    if (has('steal') && bettor && bettor.chips > v.bb && r < 0.4) return { id: 'steal', params: { target: bettor.id } };\n    if (has('counter') && r < 0.2) return { id: 'counter' };\n    if (has('reroll') && v.foresight == null && r < 0.1) return { id: 'reroll' };\n    if (has('redraw') && v.street <= 1 && ra !== rb && Math.min(ra, rb) <= 6 && Math.abs(ra - rb) > 2) return { id: 'redraw', params: { card: lowIdx } };\n    if (has('pickRank') && ra !== rb && Math.max(ra, rb) >= 9 && r < 0.5) return { id: 'pickRank', params: { card: highIdx } };\n    if (has('pickSuit') && E.suitOf(a) === E.suitOf(b) && r < 0.6) return { id: 'pickSuit', params: { card: 0 } };\n    if (toCall > v.pot * 0.25 && bettor) {\n      if (has('deepPeek')) return { id: 'deepPeek', params: { target: bettor.id } };\n      if (has('peek') && !(v.peeks[bettor.id] && v.peeks[bettor.id].length >= 2)) return { id: 'peek', params: { target: bettor.id } };\n      if (has('expose') && !bettor.hole.every((c) => c >= 0)) return { id: 'expose', params: { target: bettor.id } };\n      if (has('ward') && r < 0.5) return { id: 'ward' };\n      if (has('seal') && r < 0.4) return { id: 'seal', params: { target: bettor.id } };\n    }\n    if (has('xray') && visible.length >= 2 && r < 0.5) return { id: 'xray' };\n    if (has('charge') && me.energy <= 1) return { id: 'charge' };\n    if (has('drain') && richE && richE.energy >= 2 && !richE.hidden && r < 0.5) return { id: 'drain', params: { target: richE.id } };\n    if (has('hide') && r < 0.2) return { id: 'hide' };\n    if (has('trade') && visible.length && ra !== rb && Math.min(ra, rb) <= 4 && r < 0.4) return { id: 'trade', params: { target: visible[Math.floor(Math.random() * visible.length)].id, card: lowIdx } };\n    if (has('foresight') && (v.street === 1 || v.street === 2) && r < 0.5) return { id: 'foresight' };\n    if (has('deepSight') && v.street <= 1 && r < 0.4) return { id: 'deepSight' };\n    if (has('potUp') && (ra === rb || Math.min(ra, rb) >= 9) && r < 0.5) return { id: 'potUp' };\n    if (has('shift') && me.energy >= 5 && r < 0.25 && v.street < 3) {\n      if (E.rankOf(v.eclipse) !== ra && E.rankOf(v.eclipse) !== rb) return { id: 'shift' };\n    }\n    if (has('boardSwap') && v.board.length && r < 0.15) return { id: 'boardSwap', params: { card: Math.floor(Math.random() * v.board.length) } };\n    if (has('burn') && v.street >= 1 && r < 0.2) return { id: 'burn' };\n    return null;\n  }\n\n  function chooseAction(v, level) {\n    const L = LEVELS[level] || LEVELS.normal;\n    const me = v.players[v.me];\n    const lg = v.legal;\n    const opps = v.players.filter((p, i) => i !== v.me && !p.folded && !p.out);\n    const dead = [];\n    Object.values(v.peeks || {}).forEach((cs) => dead.push(...cs));\n    let eq = equity(me.hole, v.board, v.eclipse, Math.max(1, opps.length), dead, L.sims);\n    eq = Math.min(1, Math.max(0, eq + (Math.random() * 2 - 1) * L.noise));\n    const n = opps.length + 1;\n    const fair = 1 / n;\n    const pot = v.pot;\n    const toCall = lg.call;\n    const odds = toCall / (pot + toCall || 1);\n    const strong = eq > Math.min(0.85, fair * 1.9 + 0.08);\n    const good = eq > fair * 1.35;\n    const sizeTo = (frac) => {\n      if (!lg.raise) return null;\n      const target = v.currentBet + Math.max(lg.raise.min - v.currentBet, Math.round((pot + toCall) * frac * L.aggression / v.bb) * v.bb);\n      return Math.max(lg.raise.min, Math.min(lg.raise.max, target));\n    };\n    if (toCall === 0) {\n      if ((strong || (good && Math.random() < 0.5)) && lg.raise) return { type: 'raise', amount: sizeTo(strong ? 0.75 : 0.5) };\n      if (lg.raise && Math.random() < L.bluff) return { type: 'raise', amount: sizeTo(0.5) };\n      return { type: 'check' };\n    }\n    if (strong && lg.raise && Math.random() < 0.65) {\n      if (eq > 0.8 && Math.random() < 0.25) return { type: 'allin' };\n      return { type: 'raise', amount: sizeTo(0.9) };\n    }\n    if (eq + L.callBias >= odds * 1.05 || (toCall <= v.bb && eq > fair * 0.7)) return { type: 'call' };\n    if (lg.raise && Math.random() < L.bluff * 0.5 && v.street < 3) return { type: 'raise', amount: sizeTo(0.8) };\n    return { type: 'fold' };\n  }\n\n  return { equity, chooseSigil, chooseAction, LEVELS };\n});\n\n</script>\n<script>/* shared/progress.js */\n/* ECLIPSE HOLD'EM — 成長・実績・図鑑（ソロはブラウザ、オンラインはサーバーで同じ計算を使う） */\n(function (root, factory) {\n  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));\n  else root.EclipseProgress = factory(root.EclipseEngine);\n})(typeof self !== 'undefined' ? self : this, function (E) {\n  'use strict';\n\n  const ACHIEVEMENTS = [\n    { id: 'first_win', name: '初勝利', desc: '試合に初めて勝つ' },\n    { id: 'eclipse_pair', name: 'ボーナスペア達成', desc: 'ボーナスペアでハンドに勝つ' },\n    { id: 'totality', name: 'ボーナスフラッシュ達成', desc: 'ボーナスフラッシュでハンドに勝つ' },\n    { id: 'corona', name: '最強役達成', desc: 'ボーナスストレートフラッシュでハンドに勝つ' },\n    { id: 'quads', name: 'フォーカード達成', desc: 'フォーカードでハンドに勝つ' },\n    { id: 'full_table', name: '6人卓の王者', desc: '6人卓で優勝する' },\n    { id: 'sigil_50', name: 'スキルの達人', desc: 'スキルを累計50回使う' },\n    { id: 'big_pot', name: '大勝ち', desc: '3000以上のポットを獲得する' },\n    { id: 'ward_500', name: '保険の達人', desc: '保険で累計500チップを取り戻す' },\n    { id: 'peek_20', name: 'のぞき見名人', desc: 'のぞき見を累計20回使う' },\n    { id: 'hard_win', name: '強敵撃破', desc: 'CPU「つよい」がいる試合で優勝' },\n    { id: 'gauntlet', name: 'ボス全制覇', desc: 'ボス戦を全制覇' },\n    { id: 'challenge_all', name: 'チャレンジ全制覇', desc: 'チャレンジをすべてクリア' },\n    { id: 'online_win', name: 'オンライン初優勝', desc: 'オンライン対戦で優勝' },\n    { id: 'ranked_1300', name: 'レート1300', desc: 'ランクレート1300に到達' },\n    { id: 'level_10', name: 'レベル10', desc: 'レベル10に到達' },\n  ];\n\n  const CARD_BACKS = [\n    { id: 'corona', name: '日食' },\n    { id: 'tide', name: '波' },\n    { id: 'nyx', name: '赤い月' },\n    { id: 'aurora', name: 'オーロラ' },\n  ];\n\n  const xpNeed = (lvl) => 100 + 60 * (lvl - 1);\n  function levelInfo(xp) {\n    let l = 1, rest = xp;\n    while (rest >= xpNeed(l) && l < 99) { rest -= xpNeed(l); l++; }\n    return { level: l, into: rest, need: xpNeed(l) };\n  }\n\n  function newProfile(name) {\n    return {\n      name: name || 'プレイヤー', char: 'lumi', sigils: ['peek', 'redraw'], back: 'corona', title: '',\n      cos: { frame: 'none', name: 'white', table: 'default', win: 'confetti' }, streak: 0, bestStreak: 0,\n      xp: 0, level: 1,\n      stats: { matches: 0, wins: 0, hands: 0, handsWon: 0, sigilsUsed: 0, wardSaved: 0, biggestPot: 0, peeks: 0 },\n      collection: {}, ach: {}, gauntlet: 0, challenges: {},\n    };\n  }\n\n  // デッキ（キャラクター・スキル・カード裏面）はレベルに関係なく最初から全部使える\n  const unlockedChars = () => Object.keys(E.CHARACTERS);\n  const unlockedSigils = () => Object.keys(E.SIGILS);\n  const unlockedBacks = () => CARD_BACKS.map((b) => b.id);\n\n  // 装備の検証（サーバー側でも必ず通す）\n  function sanitizeLoadout(p, char, sigils, back) {\n    const chars = unlockedChars(p), sg = unlockedSigils(p);\n    const c = chars.includes(char) ? char : (chars.includes(p.char) ? p.char : 'lumi');\n    let s = Array.isArray(sigils) ? sigils.filter((x, i, a) => sg.includes(x) && a.indexOf(x) === i).slice(0, 2) : [];\n    const backs = unlockedBacks(p);\n    return { char: c, sigils: s, back: backs.includes(back) ? back : (backs.includes(p.back) ? p.back : 'corona') };\n  }\n\n  /**\n   * 試合結果を反映する。\n   * sum: { place, players, stats(エンジンの統計), mode, hardCpu, online, rating }\n   */\n  function applyMatch(p, sum) {\n    const before = p.level;\n    const st = sum.stats;\n    const won = sum.place === 1;\n    let xp = 10 + st.handsPlayed * 2 + st.handsWon * 4 + st.sigilsUsed;\n    if (won) xp += 30 * Math.max(1, sum.players - 1);\n    else xp += Math.max(0, (sum.players - sum.place)) * 8;\n    if (sum.bonusXp) xp += sum.bonusXp;\n    p.xp += xp;\n    const S = p.stats;\n    S.matches++; if (won) S.wins++;\n    S.hands += st.handsPlayed; S.handsWon += st.handsWon; S.sigilsUsed += st.sigilsUsed;\n    S.wardSaved += st.wardSaved; S.peeks += st.peeks || 0; S.biggestPot = Math.max(S.biggestPot, st.biggestPot);\n    for (const [c, n] of Object.entries(st.catWins || {})) p.collection[c] = (p.collection[c] || 0) + n;\n    p.level = levelInfo(p.xp).level;\n    const got = [];\n    const give = (id, cond) => { if (cond && !p.ach[id]) { p.ach[id] = Date.now(); got.push(id); } };\n    give('first_win', won);\n    give('eclipse_pair', p.collection[E.CAT.ECLIPSE_PAIR] > 0);\n    give('totality', p.collection[E.CAT.TOTALITY] > 0);\n    give('corona', p.collection[E.CAT.CORONA] > 0);\n    give('quads', p.collection[E.CAT.QUADS] > 0);\n    give('full_table', won && sum.players >= 6);\n    give('sigil_50', S.sigilsUsed >= 50);\n    give('big_pot', S.biggestPot >= 3000);\n    give('ward_500', S.wardSaved >= 500);\n    give('peek_20', S.peeks >= 20);\n    give('hard_win', won && sum.hardCpu);\n    give('online_win', won && sum.online);\n    give('ranked_1300', (sum.rating || 0) >= 1300);\n    give('level_10', p.level >= 10);\n    return { xp, levelUp: p.level > before, level: p.level, achievements: got };\n  }\n\n  // ── 着せかえ（やり込み要素）。need(p) は [今の値, 目標] を返す ──\n  const cnt = (p) => Object.keys(p.collection || {}).filter((k) => p.collection[k] > 0).length;\n  const bonusWins = (p) => (p.collection[3] || 0) + (p.collection[8] || 0) + (p.collection[11] || 0);\n  const COSMETICS = {\n    frame: [\n      { id: 'none', name: 'なし' },\n      { id: 'bronze', name: 'ブロンズ', req: 'レベル3', need: (p) => [p.level, 3] },\n      { id: 'silver', name: 'シルバー', req: 'レベル6', need: (p) => [p.level, 6] },\n      { id: 'gold', name: 'ゴールド', req: 'レベル10', need: (p) => [p.level, 10] },\n      { id: 'sakura', name: 'さくら', req: 'ボーナスペアで勝つ', need: (p) => [p.collection[3] || 0, 1] },\n      { id: 'flame', name: 'ほのお', req: '優勝10回', need: (p) => [p.stats.wins, 10] },\n      { id: 'neon', name: 'ネオン', req: 'スキルを100回使う', need: (p) => [p.stats.sigilsUsed, 100] },\n      { id: 'eclipse', name: '日食', req: 'ボーナス役で5回勝つ', need: (p) => [bonusWins(p), 5] },\n      { id: 'crown', name: '王冠', req: 'ボス戦を全制覇', need: (p) => [p.gauntlet || 0, 5] },\n      { id: 'galaxy', name: 'ギャラクシー', req: '実績を10個解除', need: (p) => [Object.keys(p.ach).length, 10] },\n      { id: 'diamond', name: 'ダイヤ', req: 'レベル20', need: (p) => [p.level, 20] },\n      { id: 'rainbow', name: 'レインボー', req: '役図鑑をコンプリート', need: (p) => [cnt(p), 12] },\n    ],\n    name: [\n      { id: 'white', name: 'ホワイト' },\n      { id: 'gold', name: 'ゴールド', req: 'レベル5', need: (p) => [p.level, 5] },\n      { id: 'ruby', name: 'ルビー', req: 'ハンドに50回勝つ', need: (p) => [p.stats.handsWon, 50] },\n      { id: 'sapphire', name: 'サファイア', req: 'チャレンジを3つクリア', need: (p) => [Object.keys(p.challenges || {}).length, 3] },\n      { id: 'emerald', name: 'エメラルド', req: '3000以上のポットを取る', need: (p) => [p.stats.biggestPot, 3000] },\n      { id: 'rainbow', name: 'レインボー', req: '3連続で優勝', need: (p) => [p.bestStreak || 0, 3] },\n    ],\n    table: [\n      { id: 'default', name: 'ナイト' },\n      { id: 'crimson', name: 'クリムゾン', req: 'レベル2', need: (p) => [p.level, 2] },\n      { id: 'ocean', name: 'オーシャン', req: 'レベル4', need: (p) => [p.level, 4] },\n      { id: 'forest', name: 'フォレスト', req: '20試合遊ぶ', need: (p) => [p.stats.matches, 20] },\n      { id: 'royal', name: 'ロイヤル', req: '6人卓で優勝', need: (p) => [p.ach.full_table ? 1 : 0, 1] },\n      { id: 'space', name: 'スペース', req: 'レベル15', need: (p) => [p.level, 15] },\n    ],\n    win: [\n      { id: 'confetti', name: '紙吹雪' },\n      { id: 'fireworks', name: '花火', req: 'レベル8', need: (p) => [p.level, 8] },\n      { id: 'sakura', name: '桜吹雪', req: '優勝5回', need: (p) => [p.stats.wins, 5] },\n      { id: 'coins', name: 'コインの雨', req: '5000以上のポットを取る', need: (p) => [p.stats.biggestPot, 5000] },\n      { id: 'stars', name: '流れ星', req: 'チャレンジを全クリア', need: (p) => [Object.keys(p.challenges || {}).length, 6] },\n    ],\n  };\n  const isUnlocked = (p, item) => !item.need || (() => { const [a, b] = item.need(p); return a >= b; })();\n  const unlockedCos = (p) => {\n    const out = [];\n    for (const [kind, list] of Object.entries(COSMETICS)) for (const it of list) if (isUnlocked(p, it)) out.push(kind + ':' + it.id);\n    return out;\n  };\n  const cosOk = (kind, id) => !!(COSMETICS[kind] && COSMETICS[kind].find((x) => x.id === id));\n  // 共有できる裏面画像：小さなJPEG/PNG/WebPのdata URLだけ（CSSに埋め込むため厳密に確認）\n  const BACK_IMG_RE = /^data:image\\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;\n  const backImgOk = (s) => typeof s === 'string' && s.length <= 40000 && BACK_IMG_RE.test(s);\n\n  const achName = (id) => (ACHIEVEMENTS.find((a) => a.id === id) || {}).name || id;\n\n  return { COSMETICS, isUnlocked, unlockedCos, cosOk, backImgOk, ACHIEVEMENTS, CARD_BACKS, levelInfo, newProfile, unlockedChars, unlockedSigils, unlockedBacks, sanitizeLoadout, applyMatch, achName };\n});\n\n</script>\n<script>/* client/app.js */\n/* ECLIPSE HOLD'EM — クライアント */\n(() => {\n  'use strict';\n  const E = window.EclipseEngine, AI = window.EclipseAI, PG = window.EclipseProgress;\n  const $ = (s, r = document) => r.querySelector(s);\n  const esc = (s) => String(s == null ? '' : s).replace(/[&<>\"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]));\n  const LS = {\n    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },\n    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 保存不可の環境 */ } },\n    del(k) { try { localStorage.removeItem(k); } catch (e) { /* noop */ } },\n  };\n  // 偏りのない暗号論的乱数（CPU戦のシャッフル用）\n  const rnd = (n) => {\n    const a = new Uint32Array(1), lim = Math.floor(0x100000000 / n) * n;\n    let x; do { crypto.getRandomValues(a); x = a[0]; } while (x >= lim);\n    return x % n;\n  };\n  const fmt = (n) => Number(n || 0).toLocaleString('ja-JP');\n\n  // ── 保存データ（ソロ用。オンラインの成績はサーバーが正） ──\n  let P = Object.assign(PG.newProfile('あなた'), LS.get('eclipse.profile', {}));\n  P.stats = Object.assign(PG.newProfile().stats, P.stats || {});\n  P.cos = Object.assign(PG.newProfile().cos, P.cos || {});\n  P.online = P.online || { matches: 0, wins: 0 };\n  const S = Object.assign({ sound: true, vibe: true, hints: true, showBacks: true, server: '', speed: 1 }, LS.get('eclipse.settings', {}));\n  const saveP = () => LS.set('eclipse.profile', P);\n  const saveS = () => LS.set('eclipse.settings', S);\n\n  // ── サウンド（WebAudioで合成。音声ファイル不要）──\n  const Snd = {\n    ctx: null, out: null, noiseBuf: null,\n    init() {\n      if (!this.ctx) {\n        try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }\n        const comp = this.ctx.createDynamicsCompressor();\n        comp.threshold.value = -14; comp.ratio.value = 4;\n        this.out = this.ctx.createGain(); this.out.gain.value = 0.9;\n        this.out.connect(comp).connect(this.ctx.destination);\n        const len = this.ctx.sampleRate * 0.5, buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = buf.getChannelData(0);\n        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;\n        this.noiseBuf = buf;\n      }\n      if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {});\n      if (!this.unlocked) {\n        // iPhone向け：最初のタップで無音を1回鳴らして音声を有効化する\n        try { const b = this.ctx.createBuffer(1, 1, 22050), src = this.ctx.createBufferSource(); src.buffer = b; src.connect(this.ctx.destination); src.start(0); } catch (e) { /* noop */ }\n        // iOS 17以降：消音（マナー）モードでも鳴るように再生用セッションにする\n        try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* noop */ }\n        // 古いiOS向け：無音のaudio要素を再生して再生用セッションに切り替える\n        try {\n          if (!this.silent) {\n            const n = 800, buf = new ArrayBuffer(44 + n), v = new DataView(buf);\n            const w = (o, str) => { for (let i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i)); };\n            w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);\n            v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);\n            for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);\n            this.silent = new Audio(URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })));\n            this.silent.setAttribute('playsinline', ''); this.silent.loop = true; this.silent.volume = 0.01;\n          }\n          const pr = this.silent.play(); if (pr) pr.catch(() => {});\n        } catch (e) { /* noop */ }\n        if (this.ctx.state === 'running') this.unlocked = true;\n      }\n    },\n    ok() {\n      if (!S.sound || !this.ctx) return false;\n      if (this.ctx.state !== 'running') { this.ctx.resume().catch(() => {}); return false; }\n      return true;\n    },\n    tone(f, d = 0.08, type = 'sine', v = 0.05, delay = 0, f2 = null) {\n      if (!this.ok()) return;\n      const t = this.ctx.currentTime + delay, o = this.ctx.createOscillator(), g = this.ctx.createGain();\n      o.type = type; o.frequency.setValueAtTime(f, t);\n      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);\n      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + d);\n      o.connect(g).connect(this.out); o.start(t); o.stop(t + d + 0.03);\n    },\n    noise(d = 0.08, v = 0.1, delay = 0, freq = 3000, q = 1, type = 'bandpass', f2 = null) {\n      if (!this.ok()) return;\n      const t = this.ctx.currentTime + delay, src = this.ctx.createBufferSource(), fl = this.ctx.createBiquadFilter(), g = this.ctx.createGain();\n      src.buffer = this.noiseBuf; fl.type = type; fl.frequency.setValueAtTime(freq, t); fl.Q.value = q;\n      if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d);\n      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);\n      src.connect(fl).connect(g).connect(this.out); src.start(t); src.stop(t + d + 0.02);\n    },\n    deal(i = 0) { this.noise(0.07, 0.16, i * 0.06, 2600, 0.8, 'bandpass', 5200); },\n    shuffle() { for (let i = 0; i < 6; i++) this.noise(0.05, 0.1, i * 0.035, 3500, 1.2); },\n    clink(delay = 0) { const f = 2400 + Math.random() * 1600; this.tone(f, 0.12, 'sine', 0.05, delay); this.tone(f * 1.5, 0.08, 'sine', 0.025, delay + 0.005); },\n    chip(n = 2) { for (let i = 0; i < n; i++) this.clink(i * 0.045); },\n    check() { this.noise(0.04, 0.2, 0, 700, 2); this.noise(0.04, 0.16, 0.1, 700, 2); },\n    fold() { this.noise(0.25, 0.08, 0, 1800, 0.6, 'bandpass', 400); },\n    turn() { this.tone(880, 0.18, 'triangle', 0.06); this.tone(1320, 0.28, 'triangle', 0.05, 0.11); this.tone(1760, 0.3, 'sine', 0.025, 0.2); },\n    allin() {\n      [0, 0.16, 0.32].forEach((d, i) => { this.tone(90 - i * 8, 0.35, 'sine', 0.22, d, 40); this.noise(0.12, 0.2, d, 180, 1, 'lowpass'); });\n      this.tone(220, 0.9, 'sawtooth', 0.04, 0.45, 880);\n      this.noise(0.9, 0.05, 0.45, 800, 0.7, 'bandpass', 6000);\n    },\n    sigil() {\n      this.tone(500, 0.45, 'sine', 0.05, 0, 1800);\n      [1568, 2093, 2637, 3136].forEach((f, i) => this.tone(f, 0.25, 'triangle', 0.022, 0.12 + i * 0.05));\n      this.noise(0.5, 0.04, 0, 4000, 2, 'highpass');\n    },\n    improve() { [659, 880, 1175].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.05, i * 0.06)); this.tone(2349, 0.4, 'sine', 0.02, 0.18); },\n    win(big) {\n      const notes = big ? [523, 659, 784, 1046, 1318, 1568] : [523, 659, 784, 1046];\n      notes.forEach((f, i) => { this.tone(f, 0.35, 'square', 0.022, i * 0.075); this.tone(f, 0.4, 'triangle', 0.045, i * 0.075); });\n      const end = notes.length * 0.075;\n      [523, 659, 784].forEach((f) => this.tone(f * 2, 0.9, 'triangle', 0.03, end));\n      this.tone(130, 0.6, 'sawtooth', 0.04, end);\n      for (let i = 0; i < (big ? 14 : 7); i++) this.clink(0.1 + i * 0.06);\n    },\n    jackpot() {\n      this.tone(150, 1.0, 'sawtooth', 0.05, 0, 1200);\n      this.noise(1.0, 0.06, 0, 400, 0.8, 'bandpass', 8000);\n      [523, 659, 784, 1046, 1318, 1568, 2093].forEach((f, i) => { this.tone(f, 0.5, 'square', 0.025, 0.9 + i * 0.06); this.tone(f, 0.6, 'triangle', 0.05, 0.9 + i * 0.06); });\n      [1046, 1318, 1568].forEach((f) => this.tone(f, 1.4, 'triangle', 0.04, 1.4));\n      for (let i = 0; i < 22; i++) this.clink(1.0 + i * 0.05);\n    },\n    lose() { [392, 349, 294].forEach((f, i) => this.tone(f, 0.28, 'triangle', 0.045, i * 0.13)); },\n    tap() { this.tone(700, 0.04, 'sine', 0.035); },\n    bad() { this.tone(160, 0.15, 'square', 0.035); },\n    levelup() { [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, 0.3, 'triangle', 0.05, i * 0.07)); },\n  };\n  ['pointerdown', 'touchend', 'click', 'keydown'].forEach((ev) => document.addEventListener(ev, () => Snd.init(), { capture: true, passive: true }));\n  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Snd.ctx) Snd.ctx.resume().catch(() => {}); });\n  const vibe = (ms) => { if (S.vibe && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) { /* iOSは非対応 */ } };\n\n  // ── エフェクト（紙吹雪・コイン・光・画面揺れ・大きな文字）──\n  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;\n  const FX = {\n    cv: null, ctx: null, parts: [], running: false,\n    init() {\n      this.cv = $('#fx'); this.ctx = this.cv.getContext('2d');\n      const size = () => { const d = Math.min(2, window.devicePixelRatio || 1); this.cv.width = innerWidth * d; this.cv.height = innerHeight * d; this.ctx.setTransform(d, 0, 0, d, 0, 0); };\n      size(); addEventListener('resize', size);\n    },\n    add(p) { if (reduced) return; this.parts.push(p); if (!this.running) { this.running = true; requestAnimationFrame(() => this.loop()); } },\n    burst(x, y, o = {}) {\n      const n = o.n || 30, cols = o.colors || ['#ffd79a', '#ffb35c', '#ff6b3d', '#fff'];\n      for (let i = 0; i < n; i++) {\n        const a = Math.random() * Math.PI * 2, sp = (o.speed || 6) * (0.4 + Math.random());\n        this.add({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (o.up || 2), g: o.g == null ? 0.18 : o.g, life: 0, max: (o.life || 60) * (0.7 + Math.random() * 0.6),\n          size: (o.size || 4) * (0.6 + Math.random()), color: cols[i % cols.length], shape: o.shape || (i % 3 ? 'circle' : 'star'), rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, glow: o.glow !== false });\n      }\n    },\n    confetti(n = 120) {\n      const cols = ['#ff5d73', '#ffb35c', '#ffe066', '#5fe0a0', '#9fe7ff', '#b18cff', '#ff7ad1', '#fff'];\n      for (let i = 0; i < n; i++) this.add({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * 0.5, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 4, g: 0.05, life: 0, max: 160 + Math.random() * 80,\n        size: 6 + Math.random() * 5, color: cols[i % cols.length], shape: 'rect', rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, wob: Math.random() * 6, glow: false });\n    },\n    coins(fromEl, toEl, n = 14) {\n      if (!fromEl || !toEl) return;\n      const a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();\n      const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + b.width / 2, y1 = b.top + b.height / 2;\n      for (let i = 0; i < n; i++) {\n        const delay = i * 3;\n        this.add({ coin: true, x0, y0, x1: x1 + (Math.random() - 0.5) * 30, y1: y1 + (Math.random() - 0.5) * 16, arc: 60 + Math.random() * 80, life: -delay, max: 46, size: 7, rot: 0, vr: 0.3 });\n      }\n    },\n    loop() {\n      const c = this.ctx; c.clearRect(0, 0, innerWidth, innerHeight);\n      this.parts = this.parts.filter((p) => p.life < p.max);\n      for (const p of this.parts) {\n        p.life++;\n        if (p.life < 0) continue;\n        let x, y, alpha;\n        if (p.coin) {\n          const t = Math.min(1, p.life / p.max), e = 1 - Math.pow(1 - t, 3);\n          x = p.x0 + (p.x1 - p.x0) * e; y = p.y0 + (p.y1 - p.y0) * e - Math.sin(Math.PI * t) * p.arc; alpha = t > 0.85 ? (1 - t) / 0.15 : 1;\n          p.rot += p.vr;\n          c.save(); c.globalAlpha = alpha; c.translate(x, y); c.scale(Math.abs(Math.cos(p.rot)) * 0.8 + 0.2, 1);\n          c.fillStyle = '#ffb35c'; c.beginPath(); c.arc(0, 0, p.size, 0, 7); c.fill();\n          c.fillStyle = '#ffe2a8'; c.beginPath(); c.arc(0, 0, p.size * 0.6, 0, 7); c.fill(); c.restore();\n          if (p.life === p.max - 1 && Math.random() < 0.5) Snd.clink();\n          continue;\n        }\n        p.vy += p.g; p.x += p.vx + (p.wob ? Math.sin(p.life / 8 + p.wob) * 0.8 : 0); p.y += p.vy; p.rot += p.vr; p.vx *= 0.985;\n        alpha = 1 - p.life / p.max;\n        c.save(); c.globalAlpha = Math.max(0, alpha); c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = p.color;\n        if (p.glow) { c.shadowColor = p.color; c.shadowBlur = 10; c.globalCompositeOperation = 'lighter'; }\n        if (p.shape === 'rect') c.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);\n        else if (p.shape === 'petal') { c.beginPath(); c.ellipse(0, 0, p.size / 2, p.size / 4, 0, 0, 7); c.fill(); }\n        else if (p.shape === 'coin') { c.scale(Math.abs(Math.cos(p.rot)) * 0.8 + 0.2, 1); c.beginPath(); c.arc(0, 0, p.size, 0, 7); c.fill(); c.fillStyle = '#ffe2a8'; c.beginPath(); c.arc(0, 0, p.size * 0.6, 0, 7); c.fill(); }\n        else if (p.shape === 'star') { c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? p.size * 0.45 : p.size * 1.2, a = (k * Math.PI) / 5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); }\n        else { c.beginPath(); c.arc(0, 0, p.size / 2, 0, 7); c.fill(); }\n        c.restore();\n      }\n      if (this.parts.length) requestAnimationFrame(() => this.loop());\n      else { this.running = false; c.clearRect(0, 0, innerWidth, innerHeight); }\n    },\n    win(kind = 'confetti', big = false) {\n      const W = innerWidth, H = innerHeight, k = big ? 1.6 : 1;\n      if (kind === 'fireworks') {\n        for (let i = 0; i < (big ? 7 : 4); i++) setTimeout(() => { const cols = [['#ff5d73', '#ffd79a'], ['#9fe7ff', '#fff'], ['#5fe0a0', '#ffe066'], ['#b18cff', '#ff7ad1']][i % 4]; this.burst(W * (0.2 + Math.random() * 0.6), H * (0.15 + Math.random() * 0.35), { n: 60, speed: 7, colors: cols, g: 0.06, life: 70, up: 0 }); Snd.noise(0.3, 0.15, 0, 300, 0.7, 'lowpass'); }, i * 260);\n      } else if (kind === 'sakura') {\n        for (let i = 0; i < 90 * k; i++) this.add({ x: Math.random() * W, y: -20 - Math.random() * H * 0.6, vx: 0.6 + Math.random(), vy: 1 + Math.random() * 1.5, g: 0.01, life: 0, max: 260, size: 9 + Math.random() * 5, color: ['#ffb7d5', '#ffd1e3', '#ff8fc0', '#fff0f6'][i % 4], shape: 'petal', rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.12, wob: Math.random() * 6, glow: false });\n      } else if (kind === 'coins') {\n        for (let i = 0; i < 60 * k; i++) this.add({ x: Math.random() * W, y: -20 - Math.random() * H * 0.7, vx: 0, vy: 3 + Math.random() * 3, g: 0.12, life: 0, max: 140, size: 9, color: '#ffb35c', shape: 'coin', rot: Math.random() * 6, vr: 0.25, glow: false });\n        for (let i = 0; i < 12; i++) Snd.clink(0.3 + i * 0.08);\n      } else if (kind === 'stars') {\n        for (let i = 0; i < 18 * k; i++) setTimeout(() => { const x = Math.random() * W * 0.7, y = Math.random() * H * 0.3; for (let j = 0; j < 8; j++) this.add({ x: x - j * 6, y: y - j * 4, vx: 7, vy: 4.5, g: 0, life: -j * 1.5, max: 60, size: 6 - j * 0.6, color: j ? '#9fe7ff' : '#fff', shape: 'star', rot: 0, vr: 0.2, glow: true }); }, i * 90);\n      } else this.confetti(big ? 180 : 90);\n    },\n    center(el) { const r = (el || document.body).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; },\n    shake(lv = 1) { if (reduced) return; const a = $('#app'); a.classList.remove('shake1', 'shake2'); void a.offsetWidth; a.classList.add('shake' + lv); setTimeout(() => a.classList.remove('shake' + lv), 700); },\n    flash(color = '#fff') { if (reduced) return; const d = document.createElement('div'); d.className = 'flash'; d.style.background = color; document.body.appendChild(d); setTimeout(() => d.remove(), 520); },\n    splash(text, sub = '', kind = '') {\n      const el = $('#splash'); el.className = ''; void el.offsetWidth;\n      el.innerHTML = `<div class=\"t\">${esc(text)}</div>${sub ? `<div class=\"s\">${esc(sub)}</div>` : ''}`;\n      el.className = 'go ' + kind;\n    },\n    pop(el, text, color = 'var(--good)') {\n      if (!el) return;\n      const [x, y] = this.center(el), d = document.createElement('div');\n      d.className = 'popnum num'; d.textContent = text; d.style.left = x + 'px'; d.style.top = y - 10 + 'px'; d.style.color = color;\n      document.body.appendChild(d); setTimeout(() => d.remove(), 1350);\n    },\n    countUp(el, from, to, ms = 900) {\n      if (!el || from === to) return;\n      const t0 = performance.now();\n      const step = (t) => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(from + (to - from) * e)); if (k < 1) requestAnimationFrame(step); };\n      requestAnimationFrame(step);\n    },\n  };\n\n  let toastT;\n  function toast(msg, ms = 2200) {\n    const t = $('#toast'); t.textContent = msg; t.classList.add('on');\n    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms);\n  }\n\n  // ── 描画パーツ ──\n  function cardHTML(c, cls = '', ecl = null, tag = '', backCls = null) {\n    if (c === undefined || c === null) return `<div class=\"card slot ${cls}\"></div>`;\n    if (c < 0) return `<div class=\"card back ${backCls || P.back || 'corona'} ${cls}\">${tag ? `<span class=\"tag\">${tag}</span>` : ''}</div>`;\n    const r = E.rankOf(c), s = E.suitOf(c);\n    let x = '';\n    if (ecl != null && ecl >= 0) { if (E.suitOf(ecl) === s) x += ' es'; if (E.rankOf(ecl) === r) x += ' er'; }\n    return `<div class=\"card s${s}${x} ${cls}\"><span class=\"r\">${E.RANK_LABEL[r]}</span><span class=\"su\">${E.SUIT_SYM[s]}</span><span class=\"big\">${E.SUIT_SYM[s]}</span>${tag ? `<span class=\"tag\">${tag}</span>` : ''}</div>`;\n  }\n  function emblem(ch, size = 28) {\n    const c = E.CHARACTERS[ch] || E.CHARACTERS.lumi, col = c.color;\n    let g = '';\n    if (ch === 'crow') g = `<path d=\"M25 9.5a11 11 0 1 0 0 21a8.5 8.5 0 1 1 0-21z\" fill=\"${col}\"/><circle cx=\"17\" cy=\"18\" r=\"1.8\" fill=\"#0b0a0d\"/>`;\n    else if (ch === 'nagi') g = `<path d=\"M8 16q4-4 8 0t8 0t8 0\" stroke=\"${col}\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M8 22q4-4 8 0t8 0t8 0\" stroke=\"${col}\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" opacity=\".7\"/><path d=\"M8 28q4-4 8 0t8 0t8 0\" stroke=\"${col}\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" opacity=\".4\"/>`;\n    else if (c.shape === 'swap') g = `<path d=\"M11 15h16l-4-4M29 25H13l4 4\" stroke=\"${col}\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>`;\n    else if (c.shape === 'eye') g = `<path d=\"M8 20q12-11 24 0q-12 11-24 0z\" fill=\"none\" stroke=\"${col}\" stroke-width=\"2.4\"/><circle cx=\"20\" cy=\"20\" r=\"4\" fill=\"${col}\"/>`;\n    else if (c.shape === 'bolt') g = `<path d=\"M22 8l-9 14h7l-2 10l9-14h-7z\" fill=\"${col}\"/>`;\n    else if (c.shape === 'shield') g = `<path d=\"M20 8l10 4v8c0 6-4 10-10 12c-6-2-10-6-10-12v-8z\" fill=\"${col}\" opacity=\".9\"/><path d=\"M15 20l4 4l7-8\" stroke=\"#1a1720\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/>`;\n    else if (c.shape === 'cross') g = `<path d=\"M12 12l16 16M28 12L12 28\" stroke=\"${col}\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>`;\n    else if (c.shape === 'star') g = `<path d=\"M20 8l3.5 7.6l8.3.9l-6.2 5.6l1.8 8.2L20 26.1l-7.4 4.2l1.8-8.2l-6.2-5.6l8.3-.9z\" fill=\"${col}\"/>`;\n    else if (ch === 'veil') g = `<circle cx=\"20\" cy=\"20\" r=\"11\" fill=\"${col}\" opacity=\".35\"/><circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"#0b0a0d\" stroke=\"${col}\" stroke-width=\"2.2\"/><circle cx=\"23\" cy=\"17\" r=\"7\" fill=\"#1a1720\"/>`;\n    else { g = `<circle cx=\"20\" cy=\"20\" r=\"6.5\" fill=\"${col}\"/>`; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g += `<line x1=\"${20 + Math.cos(a) * 9.5}\" y1=\"${20 + Math.sin(a) * 9.5}\" x2=\"${20 + Math.cos(a) * 13}\" y2=\"${20 + Math.sin(a) * 13}\" stroke=\"${col}\" stroke-width=\"2\" stroke-linecap=\"round\"/>`; } }\n    return `<svg class=\"em\" viewBox=\"0 0 40 40\" width=\"${size}\" height=\"${size}\" aria-hidden=\"true\"><circle cx=\"20\" cy=\"20\" r=\"19\" fill=\"#1a1720\" stroke=\"${col}\" stroke-opacity=\".55\"/>${g}</svg>`;\n  }\n  function avatar(ch, size = 28, frame = 'none') {\n    return `<span class=\"av f-${esc(frame || 'none')}\" style=\"--s:${size}px\">${emblem(ch, size)}</span>`;\n  }\n  const nameCls = (cos) => 'nc-' + esc((cos && cos.name) || 'white');\n  const pips = (n, cap) => `<div class=\"pips\">${Array.from({ length: cap }, (_, i) => `<i class=\"${i < n ? 'on' : ''}\"></i>`).join('')}</div>`;\n  const costPips = (n) => `<span class=\"cost\">${'<i></i>'.repeat(n)}</span>`;\n\n  // ── 画面切り替え ──\n  const TABS = [\n    ['home', 'ホーム', '<circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"14\" cy=\"10\" r=\"6\" fill=\"currentColor\" opacity=\".9\"/>'],\n    ['deck', 'デッキ', '<rect x=\"5\" y=\"4\" width=\"11\" height=\"15\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"9\" y=\"6\" width=\"11\" height=\"15\" rx=\"2\" fill=\"currentColor\" opacity=\".35\"/>'],\n    ['style', '着せかえ', '<path d=\"M8 4l4 3l4-3l4 4l-3 3v9H7v-9L4 8z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"/>'],\n    ['codex', '図鑑・実績', '<path d=\"M5 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5zM19 5h-4a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h4z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"/>'],\n    ['settings', '設定', '<circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/>'],\n  ];\n  let curTab = 'home', curScreen = 'home';\n  $('#tabs').innerHTML = TABS.map(([id, l, ic]) => `<button data-tab=\"${id}\"><svg viewBox=\"0 0 24 24\">${ic}</svg>${l}</button>`).join('');\n  $('#tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) { Snd.tap(); go(b.dataset.tab); } });\n  const RENDER = {};\n  function go(id) {\n    document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('on', s.id === id));\n    curScreen = id;\n    const isTab = TABS.some((t) => t[0] === id);\n    if (isTab) curTab = id;\n    $('#tabs').classList.toggle('hide', !isTab);\n    document.querySelectorAll('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === curTab));\n    if (RENDER[id]) RENDER[id]();\n  }\n  function openSub(title, html, onBack) {\n    $('#subTitle').textContent = title; $('#subBody').innerHTML = html;\n    subBack = onBack || null;\n    go('sub');\n  }\n  let subBack = null;\n  document.addEventListener('click', (e) => {\n    if (e.target.closest('[data-back]')) { Snd.tap(); if (subBack) subBack(); else go(curTab); }\n  });\n\n  // ── シート ──\n  function sheet(html, bind) {\n    $('#sheet').innerHTML = `<div class=\"grab\"></div>${html}`;\n    $('#sheetWrap').classList.add('on');\n    if (bind) bind($('#sheet'));\n  }\n  const closeSheet = () => $('#sheetWrap').classList.remove('on');\n  $('#sheetWrap').addEventListener('click', (e) => { if (e.target.id === 'sheetWrap') closeSheet(); });\n  function confirmSheet(title, body, okLabel, onOk, danger) {\n    sheet(`<h3>${title}</h3><p style=\"color:var(--dim);font-size:14px;line-height:1.6;margin-bottom:16px\">${body}</p>\n      <div class=\"row\"><button class=\"btn grow\" data-x>キャンセル</button><button class=\"btn grow ${danger ? '' : 'primary'}\" data-ok style=\"${danger ? 'background:#3a1c24;color:#ffb3bd' : ''}\">${okLabel}</button></div>`,\n    (el) => { el.querySelector('[data-x]').onclick = closeSheet; el.querySelector('[data-ok]').onclick = () => { closeSheet(); onOk(); }; });\n  }\n\n  // ── CPU・モード定義 ──\n  const CPU_NAMES = ['ソーン', 'イリス', 'ベガ', 'オルカ', 'ジン', 'ミズホ', 'リガ', 'セナ', 'トア', 'カイ'];\n  const ALL_SIGILS = Object.keys(E.SIGILS), ALL_CHARS = Object.keys(E.CHARACTERS);\n  const pick = (a) => a[rnd(a.length)];\n  function cpuOpps(n, level) {\n    const names = CPU_NAMES.slice().sort(() => Math.random() - 0.5);\n    return Array.from({ length: n }, (_, i) => {\n      const sg = ALL_SIGILS.slice().sort(() => Math.random() - 0.5).slice(0, 2);\n      return { name: names[i], char: pick(ALL_CHARS), level: level === 'mix' ? pick(['easy', 'normal', 'hard']) : level, sigils: sg };\n    });\n  }\n  const GAUNTLET = [\n    { name: 'ピオ（入門）', desc: '1対1の基本。肩慣らし', opps: [{ name: 'ピオ', cos: { frame: 'bronze', name: 'white' }, char: 'lumi', level: 'easy', sigils: ['redraw', 'peek'] }], rules: {} },\n    { name: 'カスとポル（2人）', desc: '2人を相手に優勝せよ', opps: [{ name: 'カス', cos: { frame: 'silver', name: 'white' }, char: 'crow', level: 'normal', sigils: ['peek', 'ward'] }, { name: 'ポル', cos: { frame: 'silver', name: 'white' }, char: 'nagi', level: 'normal', sigils: ['foresight', 'redraw'] }], rules: {} },\n    { name: 'ミラ', desc: '特殊ルール：ボーナスカードは必ず♠になる', opps: [{ name: 'ミラ', cos: { frame: 'neon', name: 'sapphire' }, char: 'nagi', level: 'normal', sigils: ['foresight', 'burn'] }], rules: { eclipseSuit: 0 } },\n    { name: 'アグニ', desc: '特殊ルール：3ハンドごとにブラインド上昇', opps: [{ name: 'アグニ', cos: { frame: 'flame', name: 'ruby' }, char: 'veil', level: 'hard', sigils: ['shift', 'peek'] }], rules: { blindEvery: 3 } },\n    { name: 'ニクス（ラスボス）', desc: 'ボス：エネルギー2倍回復・スキル3つ', opps: [{ name: 'ニクス', cos: { frame: 'crown', name: 'rainbow' }, char: 'veil', level: 'hard', sigils: ['peek', 'shift', 'burn'], overrides: { energyStart: 4, energyRegen: 2, sigilSlots: 3 } }], rules: {} },\n  ];\n  const CHALLENGES = [\n    { id: 'c1', name: 'ボーナス役で勝て', desc: '20ハンド以内に、ボーナス役のどれかでハンドに勝つ', opp: 2, level: 'normal', rules: { maxHands: 20 }, goal: 'eclipseWin' },\n    { id: 'c2', name: 'エネルギー3倍', desc: 'エネルギー回復3倍・最大9。スキルを使い倒して優勝', opp: 3, level: 'normal', rules: { energyRegen: 3, energyCap: 9 }, goal: 'win' },\n    { id: 'c3', name: '少ないチップ', desc: '全員300チップから始まる短期決戦で優勝', opp: 2, level: 'normal', rules: { startChips: 300 }, goal: 'win' },\n    { id: 'c4', name: 'ターボ', desc: '2ハンドごとにブラインドが上がる卓で優勝', opp: 3, level: 'normal', rules: { blindEvery: 2 }, goal: 'win' },\n    { id: 'c5', name: 'スキルなし', desc: 'スキルなし。「つよい」CPUに1対1で勝つ', opp: 1, level: 'hard', rules: { noSigils: true }, goal: 'win' },\n    { id: 'c6', name: '15ハンド生き残れ', desc: '5人のCPUを相手に15ハンド生き残る', opp: 5, level: 'normal', rules: { maxHands: 15 }, goal: 'survive' },\n  ];\n\n  // ── ホーム ──\n  RENDER.home = () => {\n    const li = PG.levelInfo(P.xp);\n    const cleared = Object.keys(P.challenges || {}).length;\n    $('#homeBody').innerHTML = `\n      <div class=\"logo\"><div class=\"sun\"><div class=\"ring\"></div><div class=\"disc\"></div></div><h1>ECLIPSE</h1><p>ボ ー ナ ス カ ー ド ・ ポ ー カ ー</p></div>\n      <div class=\"card-panel me-chip\">${avatar(P.char, 46, P.cos.frame)}<div class=\"grow\">\n        <div class=\"tt\">${P.title ? esc(PG.achName(P.title)) : E.CHARACTERS[P.char].title + 'の' + E.CHARACTERS[P.char].name}</div>\n        <div class=\"nm\"><span class=\"${nameCls(P.cos)}\">${esc(P.name)}</span> <span class=\"pill num\">Lv ${li.level}</span></div>\n        <div class=\"bar\"><i style=\"width:${(li.into / li.need) * 100}%\"></i></div></div></div>\n      <button class=\"big-btn hero\" data-go=\"quick\"><div class=\"ic\">♠</div><div><b>CPU対戦</b><small>1〜5人のCPUと自由に対戦</small></div></button>\n      <button class=\"big-btn\" data-go=\"online\"><div class=\"ic\" style=\"color:var(--ice)\">◎</div><div><b>オンライン対戦</b><small>ランダム・ランク・フレンドとルーム対戦</small></div></button>\n      <div class=\"grid2\">\n        <button class=\"big-btn\" data-go=\"gauntlet\" style=\"flex-direction:column;align-items:flex-start\"><div class=\"ic\">☾</div><div><b>ボス戦</b><small>${P.gauntlet}/${GAUNTLET.length} 制覇</small></div></button>\n        <button class=\"big-btn\" data-go=\"challenge\" style=\"flex-direction:column;align-items:flex-start\"><div class=\"ic\">✦</div><div><b>チャレンジ</b><small>${cleared}/${CHALLENGES.length} クリア</small></div></button>\n      </div>\n      <button class=\"big-btn\" data-go=\"rules\"><div class=\"ic\">?</div><div><b>遊び方（はじめてガイド）</b><small>1分でわかるポーカーの基本</small></div></button>\n      <div class=\"grid2\" style=\"margin-top:10px\"><button class=\"btn\" data-go=\"chart\">役の一覧</button><button class=\"btn\" data-go=\"detail\">くわしいルール</button></div>\n      <div class=\"sec-title\">戦績</div>\n      <div class=\"grid2\">\n        <div class=\"card-panel\"><div style=\"color:var(--dim);font-size:11px\">優勝 / 試合</div><div class=\"num\" style=\"font-size:22px\">${P.stats.wins} / ${P.stats.matches}</div></div>\n        <div class=\"card-panel\"><div style=\"color:var(--dim);font-size:11px\">最大ポット</div><div class=\"num\" style=\"font-size:22px\">${fmt(P.stats.biggestPot)}</div></div>\n      </div>`;\n  };\n  $('#homeBody').addEventListener('click', (e) => {\n    const b = e.target.closest('[data-go]'); if (!b) return; Snd.tap();\n    ({ quick: showQuick, online: Online.open, gauntlet: showGauntlet, challenge: showChallenges, rules: () => Guide.open(), chart: () => sheet(`<h3>役の強さ一覧</h3>${chartHTML(null)}`), detail: showRules })[b.dataset.go]();\n  });\n\n  function showQuick() {\n    let n = LS.get('eclipse.quickN', 3), lv = LS.get('eclipse.quickLv', 'normal');\n    const draw = () => {\n      openSub('CPU対戦', `\n        <div class=\"card-panel\"><div style=\"color:var(--dim);font-size:13px\">対戦するCPUの人数</div>\n          <div class=\"stepper\" style=\"margin:10px 0\"><button data-n=\"-1\">−</button><div class=\"v num\">${n}</div><button data-n=\"1\">＋</button><span style=\"color:var(--dim);font-size:13px\">人（${n + 1}人卓）</span></div>\n          <div style=\"color:var(--dim);font-size:13px;margin:12px 0 8px\">CPUの強さ</div>\n          <div class=\"seg\">${[['easy', 'やさしい'], ['normal', 'ふつう'], ['hard', 'つよい'], ['mix', 'まぜる']].map(([k, l]) => `<button data-lv=\"${k}\" class=\"${lv === k ? 'on' : ''}\">${l}</button>`).join('')}</div>\n        </div>\n        <div class=\"card-panel\" style=\"margin-top:12px;font-size:13px;color:var(--dim);line-height:1.7\">開始チップ1,000・6ハンドごとにブラインド上昇。<br>装備：${emblem(P.char, 18)} ${E.CHARACTERS[P.char].name}／${P.sigils.map((s) => E.SIGILS[s].name).join('・')}</div>\n        <button class=\"btn primary full\" style=\"margin-top:18px;height:56px\" data-start>対戦開始</button>`);\n      const b = $('#subBody');\n      b.querySelectorAll('[data-n]').forEach((x) => x.onclick = () => { n = Math.min(5, Math.max(1, n + Number(x.dataset.n))); LS.set('eclipse.quickN', n); draw(); });\n      b.querySelectorAll('[data-lv]').forEach((x) => x.onclick = () => { lv = x.dataset.lv; LS.set('eclipse.quickLv', lv); draw(); });\n      b.querySelector('[data-start]').onclick = () => startLocal({ mode: 'quick', title: 'CPU対戦', opps: cpuOpps(n, lv), rules: {} });\n    };\n    draw();\n  }\n  function showGauntlet() {\n    openSub('ボス戦', `<p style=\"color:var(--dim);font-size:13px;line-height:1.7;margin-bottom:12px\">5人のボスに順番に挑む。勝てば次へ進める。全制覇でカード裏面「赤い月」と称号を獲得。</p>` +\n      GAUNTLET.map((g, i) => {\n        const st = i < P.gauntlet ? '制覇' : i === P.gauntlet ? '挑戦可' : '未解放';\n        return `<button class=\"list-item ${i === P.gauntlet ? 'sel' : ''}\" style=\"width:100%;text-align:left;${i > P.gauntlet ? 'opacity:.45' : ''}\" data-g=\"${i}\">\n          ${emblem(g.opps[0].char, 40)}<div class=\"grow\"><b>STAGE ${i + 1}　${g.name}</b><small>${g.desc}</small></div><span class=\"pill\">${st}</span></button>`;\n      }).join(''));\n    $('#subBody').querySelectorAll('[data-g]').forEach((x) => x.onclick = () => {\n      const i = Number(x.dataset.g);\n      if (i > P.gauntlet) return toast('前のステージを制覇すると挑戦できます');\n      const g = GAUNTLET[i];\n      startLocal({ mode: 'gauntlet', stage: i, title: `STAGE ${i + 1} ${g.name}`, opps: JSON.parse(JSON.stringify(g.opps)), rules: g.rules, goal: 'win' });\n    });\n  }\n  function showChallenges() {\n    openSub('チャレンジ', CHALLENGES.map((c) => `<button class=\"list-item\" style=\"width:100%;text-align:left\" data-c=\"${c.id}\">\n      <div class=\"ic\" style=\"font-size:22px;width:36px;text-align:center;color:${P.challenges[c.id] ? 'var(--good)' : 'var(--corona2)'}\">${P.challenges[c.id] ? '✓' : '✦'}</div>\n      <div class=\"grow\"><b>${c.name}</b><small>${c.desc}</small></div></button>`).join(''));\n    $('#subBody').querySelectorAll('[data-c]').forEach((x) => x.onclick = () => {\n      const c = CHALLENGES.find((y) => y.id === x.dataset.c);\n      startLocal({ mode: 'challenge', challenge: c.id, title: c.name, opps: cpuOpps(c.opp, c.level), rules: c.rules, goal: c.goal });\n    });\n  }\n  function rulesHTML() {\n    const cats = E.CAT_NAME.map((n, i) => ({ n, i })).reverse();\n    return `<div class=\"rules\">\n      <p>ECLIPSE は<b>テキサスホールデム</b>を土台に、毎ハンド現れる<b style=\"color:var(--corona2)\">「ボーナスカード」</b>と、自分だけの<b style=\"color:var(--ice)\">「スキル」</b>で読み合いを深くしたポーカーです。</p>\n      <h4>基本の流れ</h4>\n      <p>手札2枚と場札5枚のうち、好きな5枚で役を作ります。場札は 3枚→1枚→1枚 の順に開き、そのたびにベットします。最後まで残るか、他の全員を降ろせばポットを獲得。チップが0になると脱落、最後の1人が優勝です。</p>\n      <h4>ボーナスカード（ハンドごとに1枚公開）</h4>\n      <p>ボーナスカードと<b>同じ数字のペア</b>は「ボーナスペア」としてツーペアより強くなり、ボーナスカードと<b>同じスート</b>のフラッシュは「ボーナスフラッシュ」としてフルハウスより強くなります。カード右上の◯はボーナスと同じスート、光る枠はボーナスと同じ数字の印です。ボーナスカードは山札から抜かれるので、その数字は残り3枚しかありません。</p>\n      <h4>スキルとエネルギー</h4>\n      <p>毎ハンド、エネルギーが1つたまります（最大5）。自分の手番に、装備した2つのスキルのうち1つを使えます（1ハンド1回、使っても手番は続きます）。</p>\n      ${Object.values(E.SIGILS).map((s) => `<p>・<b style=\"color:var(--ice)\">${s.name}</b>（エネルギー${s.cost}）— ${s.desc}</p>`).join('')}\n      <h4>キャラクター</h4>\n      ${Object.values(E.CHARACTERS).map((c) => `<p>${emblem(c.id, 18)} <b>${c.title}${c.name}</b> — ${c.passive}</p>`).join('')}\n      <h4>役の強さ（上ほど強い）</h4>\n      ${cats.map(({ n, i }) => `<p style=\"margin-bottom:4px\">${E.ECLIPSE_CATS.includes(i) ? '<b style=\"color:var(--corona2)\">' + n + '</b>' : n}<span style=\"color:var(--faint)\">　${E.CAT_DESC[i]}</span></p>`).join('')}\n    </div>`;\n  }\n  function showRules() { openSub('遊び方', rulesHTML()); }\n\n  // ── デッキ（キャラクター・スキル・裏面・称号） ──\n  // ── 自作のカード裏面（写真から作成・端末に保存）──\n  const Backs = {\n    MAX: 3,\n    list() { return LS.get('eclipse.backs', []); },\n    save(list) {\n      try { localStorage.setItem('eclipse.backs', JSON.stringify(list)); } catch (e) { toast('保存できませんでした（容量がいっぱいかもしれません）'); return false; }\n      this.apply(); return true;\n    },\n    add(dataUrl) { const l = this.list(); const id = 'my' + Date.now().toString(36); l.push({ id, img: dataUrl }); return this.save(l) ? id : null; },\n    remove(id) { this.save(this.list().filter((b) => b.id !== id)); },\n    // 相手に送るための小さい版（約5KB）\n    small(id) {\n      const b = this.list().find((x) => x.id === id);\n      if (!b) return Promise.resolve(null);\n      return new Promise((res) => {\n        const im = new Image();\n        im.onload = () => { try { const c = document.createElement('canvas'); c.width = 100; c.height = 140; c.getContext('2d').drawImage(im, 0, 0, 100, 140); res(c.toDataURL('image/jpeg', 0.72)); } catch (e) { res(null); } };\n        im.onerror = () => res(null);\n        im.src = b.img;\n      });\n    },\n    apply() {\n      let st = $('#backStyles'); if (!st) { st = document.createElement('style'); st.id = 'backStyles'; document.head.appendChild(st); }\n      st.textContent = this.list().map((b) => `.card.back.${b.id}{background:url(\"${b.img}\") center/cover no-repeat;box-shadow:0 3px 10px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.25)}`).join('\\n');\n    },\n  };\n  const BackEditor = {\n    W: 300, H: 420,\n    open() {\n      this.img = null; this.zoom = 1; this.ox = 0; this.oy = 0; this.frame = 'gold';\n      sheet(`<h3>写真からカード裏面を作る</h3>\n        <div class=\"be-wrap\"><canvas id=\"beCv\" width=\"${this.W}\" height=\"${this.H}\"></canvas>\n          <div class=\"be-empty\" id=\"beEmpty\">写真を選んでね</div></div>\n        <label class=\"btn full\" style=\"margin:12px 0 8px\">📷 写真を選ぶ<input type=\"file\" id=\"beFile\" accept=\"image/*\" style=\"display:none\"></label>\n        <div id=\"beCtl\" style=\"display:none\">\n          <div style=\"font-size:12px;color:var(--dim);margin-bottom:4px\">大きさ（写真は指で動かせます）</div>\n          <input type=\"range\" id=\"beZoom\" min=\"1\" max=\"4\" step=\"0.01\" value=\"1\">\n          <div style=\"font-size:12px;color:var(--dim);margin:8px 0 6px\">フチの飾り</div>\n          <div class=\"seg\" id=\"beFrame\">${[['none', 'なし'], ['gold', 'ゴールド'], ['ring', 'リング'], ['neon', 'ネオン']].map(([k, l]) => `<button data-f=\"${k}\" class=\"${k === 'gold' ? 'on' : ''}\">${l}</button>`).join('')}</div>\n          <button class=\"btn primary full\" id=\"beSave\" style=\"margin-top:14px;height:54px\">この裏面を保存して使う</button>\n        </div>`, (el) => this.bind(el));\n    },\n    bind(el) {\n      this.cv = el.querySelector('#beCv'); this.ctx = this.cv.getContext('2d');\n      this.draw();\n      el.querySelector('#beFile').onchange = (e) => {\n        const f = e.target.files && e.target.files[0]; if (!f) return;\n        const url = URL.createObjectURL(f), im = new Image();\n        im.onload = () => { this.img = im; this.zoom = 1; this.ox = 0; this.oy = 0; el.querySelector('#beZoom').value = 1; el.querySelector('#beCtl').style.display = ''; el.querySelector('#beEmpty').style.display = 'none'; this.draw(); };\n        im.onerror = () => toast('この画像は読み込めませんでした');\n        im.src = url;\n      };\n      el.querySelector('#beZoom').oninput = (e) => { this.zoom = Number(e.target.value); this.draw(); };\n      el.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { this.frame = b.dataset.f; el.querySelectorAll('[data-f]').forEach((x) => x.classList.toggle('on', x === b)); this.draw(); });\n      // 指でドラッグして位置調整\n      let drag = null;\n      this.cv.onpointerdown = (e) => { if (!this.img) return; drag = { x: e.clientX, y: e.clientY, ox: this.ox, oy: this.oy }; this.cv.setPointerCapture(e.pointerId); };\n      this.cv.onpointermove = (e) => { if (!drag) return; const k = this.W / this.cv.getBoundingClientRect().width; this.ox = drag.ox + (e.clientX - drag.x) * k; this.oy = drag.oy + (e.clientY - drag.y) * k; this.draw(); };\n      this.cv.onpointerup = this.cv.onpointercancel = () => { drag = null; };\n      el.querySelector('#beSave').onclick = () => {\n        const url = this.cv.toDataURL('image/jpeg', 0.82);\n        const id = Backs.add(url); if (!id) return;\n        P.back = id; saveP(); closeSheet(); Online.syncProfile(); Snd.levelup(); FX.confetti(70); toast('マイ裏面を保存しました！');\n        if (curScreen === 'deck') RENDER.deck();\n      };\n    },\n    draw() {\n      const c = this.ctx, W = this.W, H = this.H;\n      c.fillStyle = '#17141b'; c.fillRect(0, 0, W, H);\n      if (this.img) {\n        const im = this.img, base = Math.max(W / im.width, H / im.height), s = base * this.zoom;\n        const w = im.width * s, h = im.height * s;\n        // はみ出しすぎないよう位置を制限\n        this.ox = Math.max(-(w - W) / 2, Math.min((w - W) / 2, this.ox)); this.oy = Math.max(-(h - H) / 2, Math.min((h - H) / 2, this.oy));\n        c.drawImage(im, (W - w) / 2 + this.ox, (H - h) / 2 + this.oy, w, h);\n      }\n      const f = this.frame;\n      if (f === 'gold') {\n        c.lineWidth = 14; c.strokeStyle = '#d8a54a'; c.strokeRect(7, 7, W - 14, H - 14);\n        c.lineWidth = 2; c.strokeStyle = '#fff1c9'; c.strokeRect(18, 18, W - 36, H - 36);\n      } else if (f === 'ring') {\n        c.lineWidth = 8; c.strokeStyle = 'rgba(255,255,255,.9)'; c.strokeRect(4, 4, W - 8, H - 8);\n        const g = c.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 70); g.addColorStop(0, 'rgba(255,179,92,0)'); g.addColorStop(.6, 'rgba(255,107,61,.9)'); g.addColorStop(1, 'rgba(255,107,61,0)');\n        c.fillStyle = g; c.beginPath(); c.arc(W / 2, H / 2, 70, 0, 7); c.fill();\n        c.lineWidth = 3; c.strokeStyle = '#ffd79a'; c.beginPath(); c.arc(W / 2, H / 2, 48, 0, 7); c.stroke();\n      } else if (f === 'neon') {\n        c.shadowColor = '#ff7ad1'; c.shadowBlur = 18; c.lineWidth = 6; c.strokeStyle = '#ff7ad1'; c.strokeRect(10, 10, W - 20, H - 20);\n        c.shadowColor = '#9fe7ff'; c.strokeStyle = '#9fe7ff'; c.lineWidth = 3; c.strokeRect(20, 20, W - 40, H - 40); c.shadowBlur = 0;\n      }\n    },\n  };\n  Backs.apply();\n\n  let deckCat = 'rec';\n  RENDER.deck = () => {\n    const chars = PG.unlockedChars(P), sigs = PG.unlockedSigils(P), backs = PG.unlockedBacks(P);\n    $('#deckBody').innerHTML = `<h2 style=\"font-size:22px;margin:4px 0 2px\">デッキ</h2><p style=\"color:var(--dim);font-size:12px\">キャラクター${Object.keys(E.CHARACTERS).length}人・スキル${Object.keys(E.SIGILS).length}種類から自由に選べます。スキルは2つまで装備。</p>\n      <div class=\"sec-title\">キャラクター</div>\n      ${Object.values(E.CHARACTERS).map((c) => {\n        const ok = chars.includes(c.id);\n        return `<button class=\"list-item ${P.char === c.id ? 'sel' : ''}\" style=\"width:100%;text-align:left;${ok ? '' : 'opacity:.45'}\" data-char=\"${c.id}\">${emblem(c.id, 44)}\n        <div class=\"grow\"><b>${c.title}　${c.name}</b><small>${c.passive}</small></div></button>`;\n      }).join('')}\n      <div class=\"sec-title\">スキル（タップで装備・もう一度で外す）</div>\n      <div class=\"sslots\">${[0, 1].map((k) => { const id = P.sigils[k]; return id\n        ? `<button class=\"sslot on\" data-unsig=\"${id}\"><span class=\"no\">${k + 1}</span><b>${E.SIGILS[id].name}</b><span class=\"x\">✕</span></button>`\n        : `<div class=\"sslot\"><span class=\"no\">${k + 1}</span><span>空き</span></div>`; }).join('')}</div>\n      <p class=\"sslot-note\">${P.sigils.length >= 2 ? '2つ選び済み。入れ替えたい時は、外してから選んでね' : `あと${2 - P.sigils.length}つ選べます`}</p>\n      <div class=\"tabs2\">${[['rec', '初心者おすすめ', E.BEGINNER_SIGILS], ...E.SIGIL_CATS, ['all', 'すべて', Object.keys(E.SIGILS)]].map(([k, l]) => `<button data-cat=\"${k}\" class=\"${deckCat === k ? 'on' : ''}\">${l}</button>`).join('')}</div>\n      ${([['rec', '', E.BEGINNER_SIGILS], ...E.SIGIL_CATS, ['all', '', Object.keys(E.SIGILS)]].find((c) => c[0] === deckCat) || [0, 0, []])[2].map((id) => E.SIGILS[id]).map((s) => {\n        const on = P.sigils.includes(s.id), full = !on && P.sigils.length >= 2;\n        return `<button class=\"list-item sk ${on ? 'sel' : ''} ${full ? 'full' : ''}\" style=\"width:100%;text-align:left\" data-sig=\"${s.id}\">\n        <div class=\"grow\"><b style=\"color:var(--ice)\">${s.name}${E.BEGINNER_SIGILS.includes(s.id) ? '<span class=\"rec\">おすすめ</span>' : ''}</b><small style=\"color:var(--bone)\">${s.desc}</small><small>エネルギー${E.sigilCost(P.char, s.id)}${E.sigilCost(P.char, s.id) < s.cost ? '（キャラ割引）' : ''}</small></div></button>`;\n      }).join('')}\n      <div class=\"sec-title\">カード裏面</div>\n      <div class=\"back-sample\">${PG.CARD_BACKS.map((b) => `<button data-cback=\"${b.id}\" class=\"${P.back === b.id ? 'on' : ''} ${backs.includes(b.id) ? '' : 'lock'}\"><div class=\"card back ${b.id}\"></div>${b.name}</button>`).join('')}\n        ${Backs.list().map((b) => `<button data-cback=\"${b.id}\" class=\"${P.back === b.id ? 'on' : ''}\" style=\"position:relative\"><div class=\"card back ${b.id}\"></div>マイ裏面<span class=\"del\" data-delback=\"${b.id}\">✕</span></button>`).join('')}\n        ${Backs.list().length < Backs.MAX ? `<button data-newback=\"1\" class=\"newback\"><div class=\"card nb\">＋<small>写真から<br>作る</small></div>新しく作る</button>` : ''}</div>\n      <p class=\"sslot-note\" style=\"margin-top:6px\">写真から自分だけの裏面を${Backs.MAX}枚まで作れます（この端末に保存されます）</p>\n      <div class=\"sec-title\">称号</div>\n      <div style=\"display:flex;flex-wrap:wrap;gap:6px\">${['', ...Object.keys(P.ach)].map((id) => `<button class=\"pill\" data-title=\"${id}\" style=\"padding:8px 12px;font-size:12px;${P.title === id ? 'background:var(--corona);color:#1b0d06' : ''}\">${id ? esc(PG.achName(id)) : 'なし'}</button>`).join('')}</div>\n      ${Object.keys(P.ach).length ? '' : '<p class=\"empty\">実績を解除すると称号として付けられます</p>'}`;\n  };\n  $('#deckBody').addEventListener('click', (e) => {\n    const t = e.target.closest('button'); if (!t) return;\n    Snd.tap();\n    if (t.dataset.cat) { deckCat = t.dataset.cat; return RENDER.deck(); }\n    if (t.dataset.char) {\n      P.char = t.dataset.char;\n    } else if (t.dataset.unsig) {\n      P.sigils = P.sigils.filter((x) => x !== t.dataset.unsig);\n    } else if (t.dataset.sig) {\n      const id = t.dataset.sig;\n      if (P.sigils.includes(id)) P.sigils = P.sigils.filter((x) => x !== id);\n      else if (P.sigils.length >= 2) { Snd.bad(); return toast('スキルは2つまで。上の枠の ✕ で外してから選んでね'); }\n      else P.sigils = P.sigils.concat(id);\n    } else if (e.target.closest('[data-delback]')) {\n      const id = e.target.closest('[data-delback]').dataset.delback;\n      return confirmSheet('裏面を削除', 'この自作の裏面を削除しますか？', '削除する', () => { Backs.remove(id); if (P.back === id) P.back = 'corona'; saveP(); RENDER.deck(); }, true);\n    } else if (t.dataset.newback) {\n      return BackEditor.open();\n    } else if (t.dataset.cback) {\n      P.back = t.dataset.cback;\n    } else if (t.dataset.title !== undefined) P.title = t.dataset.title;\n    else return;\n    saveP(); RENDER.deck(); Online.syncProfile();\n  });\n\n  // ── 図鑑 ──\n  let codexSeg = 'hands';\n  RENDER.codex = () => {\n    if (codexSeg === 'ach') { RENDER.ach(); return; }\n    const got = Object.keys(P.collection).filter((k) => P.collection[k] > 0).length;\n    $('#codexBody').innerHTML = `${codexTabs()}<h2 style=\"font-size:22px;margin:4px 0 2px\">役の図鑑</h2><p style=\"color:var(--dim);font-size:12px\">その役でハンドに勝つと記録されます。　<b style=\"color:var(--corona2)\">${got} / 12</b></p>\n      <div style=\"margin-top:14px\">${E.CAT_NAME.map((n, i) => ({ n, i })).reverse().map(({ n, i }) => {\n        const c = P.collection[i] || 0, ec = E.ECLIPSE_CATS.includes(i);\n        return `<div class=\"codex-card ${c ? '' : 'locked'} ${ec ? 'ec' : ''}\"><div class=\"lv\">${12 - i}</div><div class=\"grow\"><b style=\"${ec ? 'color:var(--corona2)' : ''}\">${c ? n : (ec ? n : n)}</b><small>${E.CAT_DESC[i]}</small></div><div class=\"cnt num\">${c ? '×' + c : '—'}</div></div>`;\n      }).join('')}</div>`;\n  };\n  const codexTabs = () => `<div class=\"seg\" style=\"margin:4px 0 14px\"><button data-cseg=\"hands\" class=\"${codexSeg === 'hands' ? 'on' : ''}\">役の図鑑</button><button data-cseg=\"ach\" class=\"${codexSeg === 'ach' ? 'on' : ''}\">実績</button></div>`;\n  $('#codexBody').addEventListener('click', (e) => { const b = e.target.closest('[data-cseg]'); if (!b) return; Snd.tap(); codexSeg = b.dataset.cseg; RENDER.codex(); });\n  // ── 実績 ──\n  RENDER.ach = () => {\n    const n = Object.keys(P.ach).length;\n    $('#codexBody').innerHTML = `${codexTabs()}<h2 style=\"font-size:22px;margin:4px 0 2px\">実績と称号</h2><p style=\"color:var(--dim);font-size:12px\">解除した実績は称号として名前の上に表示できます。　<b style=\"color:var(--corona2)\">${n} / ${PG.ACHIEVEMENTS.length}</b></p>\n      <div style=\"margin-top:14px\">${PG.ACHIEVEMENTS.map((a) => `<div class=\"codex-card ${P.ach[a.id] ? 'ec' : 'locked'}\"><div class=\"lv\" style=\"font-size:18px\">${P.ach[a.id] ? '★' : '☆'}</div><div class=\"grow\"><b>${a.name}</b><small>${a.desc}</small></div></div>`).join('')}</div>`;\n  };\n  // ── 着せかえ ──\n  const COS_KINDS = [['frame', 'アイコンフレーム'], ['name', '名前の色'], ['table', 'テーブル'], ['win', '勝利演出']];\n  let styleSeg = 'frame';\n  function cosPreview(kind, it) {\n    if (kind === 'frame') return avatar(P.char, 44, it.id);\n    if (kind === 'name') return `<b class=\"nc-${it.id}\" style=\"font-size:16px\">${esc(P.name)}</b>`;\n    if (kind === 'table') return `<span class=\"tsw th-${it.id}\"></span>`;\n    return `<span style=\"font-size:28px\">${{ confetti: '🎊', fireworks: '🎆', sakura: '🌸', coins: '🪙', stars: '🌠' }[it.id]}</span>`;\n  }\n  RENDER.style = () => {\n    const list = PG.COSMETICS[styleSeg];\n    const total = Object.values(PG.COSMETICS).reduce((a, l) => a + l.length, 0), got = PG.unlockedCos(P).length;\n    $('#styleBody').innerHTML = `<h2 style=\"font-size:22px;margin:4px 0 2px\">着せかえ</h2>\n      <p style=\"color:var(--dim);font-size:12px\">遊ぶほど解放される見た目の装飾です。対戦の強さには影響しません。　<b style=\"color:var(--corona2)\">${got} / ${total}</b></p>\n      <div class=\"card-panel me-chip style-hero th-${P.cos.table}\">${avatar(P.char, 56, P.cos.frame)}<div class=\"grow\"><div class=\"tt\">${P.title ? esc(PG.achName(P.title)) : '称号なし'}</div><div class=\"nm\"><span class=\"${nameCls(P.cos)}\" style=\"font-size:19px\">${esc(P.name)}</span></div><div style=\"font-size:11px;color:var(--dim);margin-top:3px\">勝利演出：${PG.COSMETICS.win.find((w) => w.id === P.cos.win).name}</div></div></div>\n      <div class=\"tabs2\" style=\"margin-top:14px\">${COS_KINDS.map(([k, l]) => `<button data-sseg=\"${k}\" class=\"${styleSeg === k ? 'on' : ''}\">${l}</button>`).join('')}</div>\n      <div class=\"cos-grid\">${list.map((it) => {\n        const ok = PG.isUnlocked(P, it), on = P.cos[styleSeg] === it.id;\n        let prog = '';\n        if (!ok) { const [a, b] = it.need(P); prog = `<div class=\"cos-req\">🔒 ${it.req}</div><div class=\"bar\"><i style=\"width:${Math.min(100, (a / b) * 100)}%\"></i></div><div class=\"cos-n num\">${fmt(Math.min(a, b))} / ${fmt(b)}</div>`; }\n        return `<button class=\"cos ${on ? 'on' : ''} ${ok ? '' : 'locked'}\" data-cos=\"${it.id}\"><div class=\"cos-pv\">${cosPreview(styleSeg, it)}</div><b>${it.name}</b>${ok ? (on ? '<div class=\"cos-req\" style=\"color:var(--ice)\">使用中</div>' : '<div class=\"cos-req\">タップで使う</div>') : prog}</button>`;\n      }).join('')}</div>`;\n  };\n  $('#styleBody').addEventListener('click', (e) => {\n    const sg = e.target.closest('[data-sseg]');\n    if (sg) { Snd.tap(); styleSeg = sg.dataset.sseg; return RENDER.style(); }\n    const b = e.target.closest('[data-cos]'); if (!b) return;\n    const it = PG.COSMETICS[styleSeg].find((x) => x.id === b.dataset.cos);\n    if (!PG.isUnlocked(P, it)) { Snd.bad(); return toast(`🔒 解放条件：${it.req}`); }\n    P.cos[styleSeg] = it.id; saveP(); Snd.tap(); RENDER.style(); Online.syncProfile();\n    if (styleSeg === 'win') FX.win(it.id);\n  });\n  function newCosmetics(before) {\n    return PG.unlockedCos(P).filter((x) => !before.includes(x)).map((x) => { const [k, id] = x.split(':'); return PG.COSMETICS[k].find((c) => c.id === id).name + '（' + COS_KINDS.find((c) => c[0] === k)[1] + '）'; });\n  }\n\n  // ── 設定 ──\n  RENDER.settings = () => {\n    const same = window.ECLIPSE_SERVER === 'same';\n    $('#settingsBody').innerHTML = `<h2 style=\"font-size:22px;margin:4px 0 14px\">設定</h2>\n      <div class=\"sec-title\">プレイヤー名</div><div class=\"row\"><input id=\"sName\" maxlength=\"12\" value=\"${esc(P.name)}\"><button class=\"btn\" id=\"sNameOk\">保存</button></div>\n      <div class=\"sec-title\">サウンド・振動</div>\n      <div class=\"seg\" style=\"margin-bottom:8px\"><button data-s=\"sound\" class=\"${S.sound ? 'on' : ''}\">サウンド ${S.sound ? 'ON' : 'OFF'}</button><button data-s=\"vibe\" class=\"${S.vibe ? 'on' : ''}\">振動 ${S.vibe ? 'ON' : 'OFF'}</button></div>\n      <button class=\"btn full\" id=\"sTest\" style=\"margin-bottom:6px\">🔊 音のテスト</button>\n      <p style=\"font-size:11.5px;color:var(--dim);line-height:1.6\">鳴らない時は、iPhoneの<b>音量ボタン</b>と<b>消音（マナー）モード</b>を確認してください。古いiPhoneでは消音モード中は鳴りません。</p>\n      <div class=\"sec-title\">初心者サポート</div>\n      <div class=\"seg\" style=\"margin-bottom:8px\"><button data-s=\"hints\" class=\"${S.hints ? 'on' : ''}\">勝率ヒント ${S.hints ? 'ON' : 'OFF'}</button><button data-s=\"showBacks\" class=\"${S.showBacks ? 'on' : ''}\">みんなの裏面 ${S.showBacks ? 'ON' : 'OFF'}</button><button id=\"sGuide\">はじめてガイドを見る</button></div>\n      <div class=\"sec-title\">オンラインサーバー</div>\n      ${same ? '<p style=\"color:var(--dim);font-size:13px\">このページを配信しているサーバーに自動で接続します。</p>' : window.ECLIPSE_SERVER === 'none' ? '<p style=\"color:var(--dim);font-size:13px;line-height:1.6\">プレビュー版のため外部サーバーに接続できません。サーバーから配信されたページで遊んでください。</p>' : `\n      <p style=\"color:var(--dim);font-size:12.5px;line-height:1.6;margin-bottom:8px\">オンライン対戦には、同梱のサーバーを起動してそのURLを入力してください（例: wss://example.onrender.com）。</p>\n      <div class=\"row\"><input id=\"sServer\" placeholder=\"wss://...\" value=\"${esc(S.server)}\" autocapitalize=\"off\" autocorrect=\"off\"><button class=\"btn\" id=\"sServerOk\">保存</button></div>`}\n      <div class=\"sec-title\">データ</div>\n      <button class=\"btn full\" id=\"sReset\" style=\"background:#2a1c22;color:#ffb3bd\">ソロのデータを初期化</button>\n      <p style=\"color:var(--faint);font-size:11px;margin-top:20px;line-height:1.6\">ECLIPSE HOLD'EM v1.0 ／ ソロの進行はこの端末に、オンラインの戦績・レートはサーバーに保存されます。</p>`;\n    const b = $('#settingsBody');\n    b.querySelector('#sNameOk').onclick = () => { P.name = b.querySelector('#sName').value.replace(/[<>&\"'`]/g, '').trim().slice(0, 12) || 'あなた'; saveP(); Online.syncProfile(); toast('保存しました'); };\n    b.querySelectorAll('[data-s]').forEach((x) => x.onclick = () => { S[x.dataset.s] = !S[x.dataset.s]; saveS(); RENDER.settings(); });\n    b.querySelector('#sGuide').onclick = () => Guide.open();\n    b.querySelector('#sTest').onclick = () => {\n      Snd.init();\n      setTimeout(() => {\n        if (!S.sound) return toast('サウンドがOFFになっています');\n        if (!Snd.ctx || Snd.ctx.state !== 'running') return toast('音声を準備できませんでした。もう一度押してみてください');\n        Snd.win(true); FX.confetti(60); toast('鳴っていればOK！');\n      }, 120);\n    };\n    const so = b.querySelector('#sServerOk');\n    if (so) so.onclick = () => { S.server = b.querySelector('#sServer').value.trim(); saveS(); Net.reset(); toast('保存しました'); };\n    b.querySelector('#sReset').onclick = () => confirmSheet('データを初期化', 'レベル・図鑑・実績・ボス戦進行がすべて消えます。元に戻せません。', '初期化する', () => {\n      P = PG.newProfile('あなた'); saveP(); RENDER.settings(); toast('初期化しました');\n    }, true);\n  };\n\n  // ── CPU対戦コントローラー（ブラウザ内でエンジンを動かす） ──\n  class LocalCtrl {\n    constructor(cfg) {\n      this.cfg = cfg; this.kind = 'local'; this.alive = true; this.levels = {};\n      const me = { id: 'me', name: P.name, char: P.char, sigils: P.sigils, level: P.level, cos: Object.assign({}, P.cos, { back: P.back }) };\n      const players = [me].concat(cfg.opps.map((o, i) => {\n        const id = 'cpu' + i; this.levels[id] = o.level;\n        return { id, name: o.name, char: o.char, sigils: o.sigils, isCpu: true, overrides: o.overrides, cos: Object.assign({ frame: pick(['none', 'none', 'bronze', 'silver', 'gold']), name: 'white' }, o.cos || {}, { back: ['tide', 'nyx', 'aurora', 'corona'][i % 4] }) };\n      }));\n      this.m = new E.Match({ players, rules: cfg.rules, rand: rnd });\n    }\n    start() { this.m.start(); this.flush(); }\n    flush() {\n      const ev = this.m.drain();\n      this.view = this.m.viewFor('me');\n      if (this.onUpdate) this.onUpdate(this.view, ev.filter((e) => !e.to || e.to === 'me'));\n      this.loop(ev);\n    }\n    loop(ev) {\n      clearTimeout(this.t); if (!this.alive) return;\n      const s = this.m.s;\n      if (this.cfg.goal === 'eclipseWin' && ev.some((e) => e.t === 'handEnd' && e.result.won.me && e.result.hands.me && E.ECLIPSE_CATS.includes(e.result.hands.me.cat))) this.goalDone = true;\n      if (s.phase === 'play') {\n        const p = this.m.players[s.toAct];\n        if (p.isCpu) this.t = setTimeout(() => this.cpu(p), 600 + Math.random() * 700);\n      } else if (s.phase === 'handOver') {\n        if (this.goalDone || this.m.players[0].out) { this.t = setTimeout(() => this.end(), 2600); return; }\n        this.t = setTimeout(() => { if (!this.alive) return; this.m.nextHand(); this.flush(); }, 3800);\n      } else if (s.phase === 'matchOver') this.t = setTimeout(() => this.end(), 2600);\n    }\n    cpu(p) {\n      if (!this.alive) return;\n      const lvl = this.levels[p.id];\n      const v = this.m.viewFor(p.id);\n      const sg = AI.chooseSigil(v, lvl);\n      if (sg) { try { this.m.useSigil(p.id, sg.id, sg.params); this.flush(); return; } catch (e) { /* 使えなければ通常行動 */ } }\n      let a = AI.chooseAction(v, lvl);\n      try { this.m.act(p.id, a); } catch (e) { this.m.act(p.id, { type: v.legal.check ? 'check' : 'fold' }); }\n      this.flush();\n    }\n    act(a) { try { this.m.act('me', a); } catch (e) { Snd.bad(); toast(e.message); return; } this.flush(); }\n    sigil(id, params) { try { this.m.useSigil('me', id, params); } catch (e) { Snd.bad(); toast(e.message); return; } Snd.sigil(); this.flush(); }\n    quit() { this.alive = false; clearTimeout(this.t); }\n    end() {\n      if (!this.alive) return;\n      this.alive = false;\n      const m = this.m, me = m.players[0], n = m.players.length, cfg = this.cfg;\n      const place = m.s.standings ? m.s.standings.find((s) => s.id === 'me').place : m.players.filter((p) => !p.out).length + 1;\n      let success = place === 1;\n      if (cfg.goal === 'eclipseWin') success = !!this.goalDone;\n      if (cfg.goal === 'survive') success = !me.out;\n      let bonus = 0;\n      const extraAch = [];\n      if (success && cfg.mode === 'gauntlet' && cfg.stage === P.gauntlet) {\n        P.gauntlet++; bonus += 60 + cfg.stage * 30;\n        if (P.gauntlet >= GAUNTLET.length && !P.ach.gauntlet) { P.ach.gauntlet = Date.now(); extraAch.push('gauntlet'); }\n      }\n      if (success && cfg.mode === 'challenge' && !P.challenges[cfg.challenge]) {\n        P.challenges[cfg.challenge] = Date.now(); bonus += 80;\n        if (Object.keys(P.challenges).length >= CHALLENGES.length && !P.ach.challenge_all) { P.ach.challenge_all = Date.now(); extraAch.push('challenge_all'); }\n      }\n      const cosBefore = PG.unlockedCos(P);\n      P.streak = place === 1 ? (P.streak || 0) + 1 : 0; P.bestStreak = Math.max(P.bestStreak || 0, P.streak);\n      const res = PG.applyMatch(P, { place, players: n, stats: me.stats, hardCpu: cfg.opps.some((o) => o.level === 'hard'), bonusXp: bonus });\n      saveP();\n      showResult({\n        place, success, goalMode: cfg.goal && cfg.goal !== 'win' || cfg.mode !== 'quick', title: cfg.title, standings: m.s.standings,\n        xp: res.xp, levelUp: res.levelUp, level: res.level, achievements: res.achievements.concat(extraAch), cosmetics: newCosmetics(cosBefore),\n        buttons: [['もう一度', () => startLocal(Object.assign({}, cfg, { opps: cfg.mode === 'quick' || cfg.mode === 'challenge' ? cpuOpps(cfg.opps.length, cfg.opps[0].level) : cfg.opps }))], ['ホームへ', () => go('home')]],\n      });\n    }\n  }\n  function startLocal(cfg) {\n    if (cfg.mode === 'challenge') { const c = CHALLENGES.find((x) => x.id === cfg.challenge); cfg.opps = cpuOpps(c.opp, c.level); }\n    const ctrl = new LocalCtrl(cfg);\n    Table.open(ctrl, cfg.title);\n    ctrl.start();\n  }\n\n  // ── 結果画面 ──\n  function showResult(r) {\n    const ov = $('#overlay');\n    const head = r.goalMode\n      ? (r.success ? `<div class=\"place\">CLEAR</div><h2>${esc(r.title)}</h2>` : `<div class=\"place\" style=\"font-size:44px\">FAILED</div><h2>${esc(r.title)}</h2>`)\n      : `<div class=\"place num\">${r.place}<span style=\"font-size:24px\">位</span></div><h2>${r.place === 1 ? '優勝！' : '対戦終了'}</h2>`;\n    $('#overlayBody').innerHTML = `${head}\n      ${r.standings ? `<div class=\"rows\">${r.standings.map((s) => `<div><span>${s.place}位　${esc(s.name)}</span><span class=\"num\">${fmt(s.chips)}</span></div>`).join('')}</div>` : '<div style=\"height:16px\"></div>'}\n      ${r.xp != null ? `<div class=\"gain\">＋${r.xp} XP${r.levelUp ? `　<b>レベルアップ！ Lv${r.level}</b>` : ''}</div>` : ''}\n      ${r.rating ? `<div class=\"gain\" style=\"color:${r.rating > 0 ? 'var(--good)' : 'var(--bad)'}\">レート ${r.rating > 0 ? '+' : ''}${r.rating}</div>` : ''}\n      <div>${(r.achievements || []).map((a) => `<span class=\"ach\">★ ${esc(PG.achName(a))}</span>`).join('')}</div>\n      ${(r.cosmetics || []).length ? `<div class=\"cos-new\"><b>✨ 新しい着せかえが解放！</b>${r.cosmetics.map((c) => `<span class=\"ach\" style=\"border-color:var(--ice);color:var(--ice);background:rgba(159,231,255,.1)\">${esc(c)}</span>`).join('')}</div>` : ''}\n      <div class=\"row\" style=\"margin-top:20px\">${r.buttons.map((b, i) => `<button class=\"btn grow ${i === 0 ? 'primary' : ''}\" data-rb=\"${i}\">${b[0]}</button>`).join('')}</div>`;\n    ov.classList.add('on');\n    if (r.place === 1 || r.success) { Snd.win(true); FX.win(P.cos.win, true); } else Snd.lose();\n    if ((r.cosmetics || []).length) setTimeout(() => { Snd.levelup(); FX.splash('NEW!', r.cosmetics[0], 'ice'); }, 1700);\n    if (r.levelUp) setTimeout(() => { Snd.levelup(); FX.splash('LEVEL UP!', 'Lv' + r.level, ''); }, 900);\n    $('#overlayBody').querySelectorAll('[data-rb]').forEach((x) => x.onclick = () => { ov.classList.remove('on'); r.buttons[Number(x.dataset.rb)][1](); });\n  }\n\n  // ── テーブル画面 ──\n  const EMOTES = ['👍', '😮', '😏', '🔥', '🙏', '😭', 'GG', '⏳'];\n  const STREET = ['プリフロップ', 'フロップ', 'ターン', 'リバー'];\n  const STREET_HELP = ['手札2枚だけ', '場札3枚オープン', '場札4枚目', '最後の5枚目'];\n  const RN = (r) => E.RANK_LABEL[r];\n  // 役の名前・中身の説明・役に使っているカードを返す\n  function describe(cards, ecl) {\n    if (!cards || cards.length < 2) return null;\n    const C = E.CAT;\n    let h, five;\n    if (cards.length >= 5) { h = E.bestHand(cards, ecl); five = h.cards; } else { h = E.partialHand(cards, ecl); five = cards; }\n    const cat = h.cat, cnt = {};\n    five.forEach((c) => (cnt[E.rankOf(c)] = (cnt[E.rankOf(c)] || 0) + 1));\n    const groups = Object.keys(cnt).map(Number).sort((a, b) => cnt[b] - cnt[a] || b - a);\n    let detail = '', used = five;\n    if (cat === C.HIGH) { const hi = Math.max(...five.map(E.rankOf)); detail = `役なし（${RN(hi)}が一番強いカード）`; used = []; }\n    else if (cat === C.PAIR) { detail = `${RN(groups[0])}が2枚`; used = five.filter((c) => E.rankOf(c) === groups[0]); }\n    else if (cat === C.ECLIPSE_PAIR) { const r = E.rankOf(ecl); detail = `${RN(r)}が2枚・ボーナスで強化！`; used = five.filter((c) => cnt[E.rankOf(c)] === 2); }\n    else if (cat === C.TWO_PAIR) { detail = `${RN(groups[0])}と${RN(groups[1])}が2枚ずつ`; used = five.filter((c) => cnt[E.rankOf(c)] === 2); }\n    else if (cat === C.TRIPS) { detail = `${RN(groups[0])}が3枚`; used = five.filter((c) => E.rankOf(c) === groups[0]); }\n    else if (cat === C.QUADS) { detail = `${RN(groups[0])}が4枚`; used = five.filter((c) => E.rankOf(c) === groups[0]); }\n    else if (cat === C.FULL_HOUSE) detail = `${RN(groups[0])}が3枚＋${RN(groups[1])}が2枚`;\n    else if (cat === C.FLUSH || cat === C.TOTALITY) detail = `${E.SUIT_SYM[E.suitOf(five[0])]}が5枚${cat === C.TOTALITY ? '・ボーナスで強化！' : ''}`;\n    else { const hi = h.high; detail = `${hi === 3 ? 'A' : RN(hi - 4)}〜${RN(hi)}の連番${cat !== C.STRAIGHT ? '・同じスート' : ''}${cat === C.CORONA ? '・ボーナス！' : ''}`; }\n    return { cat, name: E.handName(h) || E.CAT_NAME[cat], detail, used };\n  }\n  // 役一覧の見本カード（ボーナスカードに合わせて作る）\n  function exampleHand(cat, ecl) {\n    const eR = E.rankOf(ecl), eS = E.suitOf(ecl), oS = (eS + 1) % 4, oS2 = (eS + 2) % 4;\n    const c = (r, su) => su * 13 + r;\n    const ex = {\n      0: [c(12, 0), c(9, 1), c(6, 2), c(3, 3), c(1, 0)], 1: [c(11, 0), c(11, 1), c(7, 2), c(4, 3), c(0, 0)],\n      2: [c(10, 0), c(10, 1), c(6, 2), c(6, 3), c(2, 0)], 3: [c(eR, oS), c(eR, oS2), c((eR + 5) % 13, eS), c((eR + 8) % 13, oS), c((eR + 3) % 13, oS2)],\n      4: [c(7, 0), c(7, 1), c(7, 2), c(11, 3), c(0, 0)], 5: [c(3, 0), c(4, 1), c(5, 2), c(6, 3), c(7, 0)],\n      6: [c(0, oS), c(4, oS), c(7, oS), c(9, oS), c(11, oS)], 7: [c(9, 0), c(9, 1), c(9, 2), c(2, 3), c(2, 0)],\n      8: [c(1, eS), c(5, eS), c(8, eS), c(10, eS), c(12, eS)], 9: [c(6, 0), c(6, 1), c(6, 2), c(6, 3), c(11, 0)],\n      10: [c(3, oS), c(4, oS), c(5, oS), c(6, oS), c(7, oS)], 11: [c(7, eS), c(8, eS), c(9, eS), c(10, eS), c(11, eS)],\n    };\n    return ex[cat];\n  }\n  function chartHTML(v) {\n    const ecl = v ? v.eclipse : 3 * 13 + 5;\n    const me = v && v.players[v.me];\n    const mine = me && me.hole.length && !me.out ? describe(me.hole.concat(v.board), ecl) : null;\n    return `<p style=\"font-size:13px;line-height:1.65;color:var(--dim);margin-bottom:10px\">手札2枚＋場札5枚のうち、<b style=\"color:var(--bone)\">好きな5枚</b>で一番強い役を作ります。上ほど強い役です。${v ? `今のボーナスカードは <b style=\"color:var(--corona2)\">${E.cardStr(ecl)}</b>。` : ''}</p>` +\n      E.CAT_NAME.map((n, i) => ({ n, i })).reverse().map(({ n, i }) => {\n        const ec = E.ECLIPSE_CATS.includes(i);\n        return `<div class=\"chart-row ${ec ? 'ecl' : ''} ${mine && mine.cat === i ? 'now' : ''}\"><div class=\"rk\">${12 - i}</div>\n          <div class=\"nm\"><b style=\"${ec ? 'color:var(--corona2)' : ''}\">${n}${mine && mine.cat === i ? '　←今のあなた' : ''}</b><small>${E.CAT_DESC[i].replace('【独自役】', '★')}</small></div>\n          <div class=\"ex\">${exampleHand(i, ecl).map((c) => cardHTML(c, 'mini', ecl)).join('')}</div></div>`;\n      }).join('');\n  }\n\n  const Table = {\n    ctrl: null, v: null, hand: -1, boardSeen: 0, log: [], prevCat: null, hintKey: null, hintHTML: '',\n    open(ctrl, title) {\n      if (this.ctrl && this.ctrl !== ctrl) this.ctrl.quit && this.ctrl.kind === 'local' && this.ctrl.quit();\n      this.ctrl = ctrl; this.title = title; this.hand = -1; this.boardSeen = 0; this.v = null; this.log = []; this.prevCat = null;\n      ctrl.onUpdate = (v, ev) => this.update(v, ev);\n      $('#overlay').classList.remove('on'); closeSheet();\n      ['#seats', '#board', '#meBox', '#actions', '#sigils', '#hint', '#streets', '#ecl'].forEach((q) => ($(q).innerHTML = ''));\n      this.addLog(title);\n      go('table');\n      if (!LS.get('eclipse.guided', false)) setTimeout(() => Guide.open(), 400);\n    },\n    addLog(t, hl) { this.log.push({ t, hl }); if (this.log.length > 80) this.log.shift(); this.renderFeed(); },\n    renderFeed() {\n      const a = this.log.slice(-2).reverse();\n      $('#feed').innerHTML = `<span class=\"l1\">${esc(a[0] ? a[0].t : '')}</span><span class=\"l2\">${esc(a[1] ? a[1].t : '')}</span>`;\n    },\n    name(id) { const p = this.v && this.v.players.find((x) => x.id === id); return p ? (p.id === (this.v.players[this.v.me] || {}).id ? 'あなた' : p.name) : '?'; },\n    seatEl(id) { return id === this.myId() ? $('#meBox .hc') : document.querySelector(`.seat[data-pid=\"${CSS.escape(id)}\"]`); },\n    myId() { return this.v ? this.v.players[this.v.me].id : null; },\n    customBacks: {},\n    backClass(p) {\n      const presets = ['corona', 'tide', 'nyx', 'aurora'];\n      const b = p.cos && p.cos.back;\n      if (b === 'custom' && S.showBacks !== false && this.customBacks[p.id]) return this.customBacks[p.id];\n      return presets.includes(b) ? b : 'corona';\n    },\n    setSharedBacks(backs) {\n      let st = $('#sharedBacks'); if (!st) { st = document.createElement('style'); st.id = 'sharedBacks'; document.head.appendChild(st); }\n      const re = /^data:image\\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;\n      this.customBacks = {}; let css = '', n = 0;\n      for (const [uid, img] of Object.entries(backs || {})) {\n        if (typeof img !== 'string' || img.length > 40000 || !re.test(img)) continue;\n        const cls = 'ob' + n++;\n        this.customBacks[uid] = cls;\n        css += `.card.back.${cls}{background:url(\"${img}\") center/cover no-repeat;box-shadow:0 1px 4px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.25)}\\n`;\n      }\n      st.textContent = css;\n    },\n    update(v, ev) {\n      const newHand = v.handNo !== this.hand;\n      const prevV = this.v;\n      this.v = v;\n      for (const e of ev) this.effect(e, v, prevV);\n      this.render(v, newHand);\n      this.checkImprove(v, newHand);\n      if (newHand) this.hand = v.handNo;\n      this.boardSeen = v.board.length;\n    },\n    checkImprove(v, newHand) {\n      const me = v.players[v.me];\n      if (!me.hole.length || me.out || me.folded || v.phase !== 'play') { if (newHand) this.prevCat = null; return; }\n      const d = describe(me.hole.concat(v.board), v.eclipse);\n      if (!d) return;\n      if (!newHand && this.prevCat != null && d.cat > this.prevCat && d.cat >= 1) {\n        const big = d.cat >= 4 || E.ECLIPSE_CATS.includes(d.cat);\n        Snd.improve(); vibe(30);\n        const [x, y] = FX.center($('#meBox .hc'));\n        FX.burst(x, y, { n: big ? 50 : 24, speed: big ? 7 : 5 });\n        FX.pop($('#meBox .hc'), `${d.name} 完成！`, big ? '#ffd79a' : '#9fe7ff');\n        if (big) { FX.shake(1); FX.splash(d.name + '!', d.detail, E.ECLIPSE_CATS.includes(d.cat) ? 'rainbow' : ''); }\n      }\n      this.prevCat = d.cat;\n    },\n    effect(e, v) {\n      const nm = (id) => this.name(id), me = this.myId();\n      switch (e.t) {\n        case 'handStart':\n          this.addLog(`── ハンド ${e.handNo} 開始（ボーナスカード ${E.cardStr(e.eclipse)}） ──`);\n          Snd.shuffle(); for (let k = 0; k < Math.min(12, v.players.filter((p) => !p.out).length * 2); k++) Snd.deal(k + 3);\n          break;\n        case 'action': {\n          const el = this.seatEl(e.pid);\n          const txt = `${nm(e.pid)}：${e.label}${e.action === 'call' || e.action === 'raise' ? ' ' + fmt(e.amount) : ''}`;\n          this.addLog(txt);\n          if (e.label === 'オールイン') {\n            FX.splash('ALL IN!', nm(e.pid), 'red'); FX.shake(2); Snd.allin(); vibe([30, 30, 60]);\n            const [x, y] = FX.center(el); FX.burst(x, y, { n: 60, colors: ['#ff3d5e', '#ff6b3d', '#ffd79a', '#fff'], speed: 8 });\n          } else if (e.action === 'raise') {\n            Snd.chip(5); FX.pop(el, `${e.label} ${fmt(e.amount)}`, '#ffb08f');\n            if (e.amount >= v.pot * 0.45) FX.shake(1);\n          } else if (e.action === 'call') { Snd.chip(2); FX.pop(el, `コール ${fmt(e.amount)}`, '#9fe7ff'); }\n          else if (e.action === 'check') Snd.check();\n          else if (e.action === 'fold') Snd.fold();\n          const pot = $('#pot'); pot.classList.remove('bump'); void pot.offsetWidth; pot.classList.add('bump'); setTimeout(() => pot.classList.remove('bump'), 220);\n          break;\n        }\n        case 'street':\n          this.addLog(`${STREET[e.street]}：場札 ${e.cards.map(E.cardStr).join(' ')}`);\n          e.cards.forEach((c, k) => Snd.deal(k * 1.5));\n          break;\n        case 'sigil': {\n          const sk = E.SIGILS[e.sigil];\n          this.addLog(`${nm(e.pid)} がスキル「${sk.name}」${e.target ? '→ ' + nm(e.target) : ''}${e.countered ? '（カウンターで無効！）' : ''}`);\n          const el = this.seatEl(e.pid), [x, y] = FX.center(el);\n          if (e.countered) { FX.splash('カウンター！', `${nm(e.target)} が ${nm(e.pid)} の「${sk.name}」をはね返した`, 'red'); FX.shake(1); Snd.bad(); break; }\n          FX.splash(sk.name, `${nm(e.pid)}${e.target ? ' → ' + nm(e.target) : ''}`, 'ice');\n          FX.burst(x, y, { n: 36, colors: ['#9fe7ff', '#6fb6ff', '#fff', '#b18cff'], speed: 6, up: 1 });\n          Snd.sigil();\n          if (e.eclipse != null) { toast(`ボーナスカードが ${E.cardStr(e.eclipse)} に変わった`); this.addLog(`ボーナスカード → ${E.cardStr(e.eclipse)}`); }\n          if (e.sigil === 'boardSwap') toast(`場札 ${E.cardStr(e.old)} が ${E.cardStr(e.card)} に変わった`);\n          if (e.sigil === 'expose') toast(`${nm(e.target)} の手札 ${E.cardStr(e.card)} が公開された`);\n          if (e.sigil === 'drain') toast(`${nm(e.pid)} が ${nm(e.target)} のエネルギーを${e.amount}つ奪った`);\n          if (e.sigil === 'steal') { toast(`${nm(e.pid)} が ${nm(e.target)} から ${fmt(e.amount)} チップ奪った！`); FX.coins(this.seatEl(e.target), el, 8); }\n          if (e.sigil === 'potUp') toast(`全員がポットに追加（合計 ${fmt(e.amount)}）`);\n          if (e.sigil === 'seal' && e.target === me) toast('このハンドはスキルを封じられた！');\n          break;\n        }\n        case 'peekResult': this.peekMsgs = (this.peekMsgs || []).concat(`${nm(e.target)}：${E.cardStr(e.card)}`); clearTimeout(this.peekT); this.peekT = setTimeout(() => { toast('見えた手札　' + this.peekMsgs.join('／'), 3600); this.addLog('見えた手札 ' + this.peekMsgs.join('／')); this.peekMsgs = []; }, 30); break;\n        case 'handResult': toast(`手札を引き直し：${e.old.map(E.cardStr).join(' ')} → ${e.cards.map(E.cardStr).join(' ')}`, 3000); break;\n        case 'tradeResult': toast(`手札トレード：${E.cardStr(e.gave)} を渡して ${nm(e.target)} から ${E.cardStr(e.got)} をもらった`, 3600); break;\n        case 'tradedAway': toast(`${nm(e.by)} に手札トレードされた！ ${E.cardStr(e.lost)} → ${E.cardStr(e.got)}`, 3600); vibe(40); break;\n        case 'deepSightResult': toast(`3枚先読み：${e.cards.map(E.cardStr).join(' → ')}`, 4000); this.addLog('3枚先読み ' + e.cards.map(E.cardStr).join(' → ')); break;\n        case 'foresightResult': toast(`先読み：次の場札は ${E.cardStr(e.card)}`, 3200); break;\n        case 'redrawResult': toast(`カード交換：${E.cardStr(e.old)} → ${E.cardStr(e.card)}`, 2600); break;\n        case 'luckyResult': toast(`ラッキードロー：${e.drawn.map(E.cardStr).join(' と ')} から ${E.cardStr(e.kept)} を選んだ`, 3400); break;\n        case 'oracleResult': {\n          FX.splash(`勝率 ${e.pct}%`, '相手の本当の手札で計算', e.pct >= 50 ? '' : 'ice');\n          this.addLog(`勝率予報：今の勝率は ${e.pct}%`, true);\n          break;\n        }\n        case 'ward': this.addLog(`${nm(e.pid)} の保険で ${fmt(e.amount)} が戻った`); break;\n        case 'turn': if (e.pid === me) { Snd.turn(); vibe(25); } break;\n        case 'timeout':\n          this.addLog(`${nm(e.pid)} は時間切れでフォールド`, true);\n          if (e.pid === me) { FX.splash('時間切れ…', '自動でフォールドしました', 'red'); Snd.bad(); vibe(80); } else toast(`${nm(e.pid)} は時間切れでフォールド`);\n          break;\n        case 'handEnd': this.handEnd(e.result, v); break;\n        case 'eliminated': toast(`${nm(e.pid)} が脱落`); this.addLog(`${nm(e.pid)} が脱落`); if (e.pid === me) FX.shake(2); break;\n      }\n    },\n    handEnd(r, v) {\n      const ids = Object.keys(r.won);\n      if (!ids.length) return;\n      const top = ids.slice().sort((a, b) => r.won[b] - r.won[a])[0];\n      const meId = this.myId();\n      const h = r.hands[top];\n      const d = h ? describe(h.cards, v.eclipse) : null;\n      const ecl = h && E.ECLIPSE_CATS.includes(h.cat);\n      const mine = r.hands[meId];\n      const iWon = !!r.won[meId];\n      const b = $('#banner');\n      b.className = ''; void b.offsetWidth;\n      b.innerHTML = `<div class=\"hn${h && h.name.length > 8 ? ' long' : ''}\">${h ? esc(h.name) : '全員が降りた'}</div>\n        <div class=\"who\">${esc(this.name(top))}${ids.length > 1 ? ' ほか' : ''} の勝ち${d ? '　' + esc(d.detail) : ''}</div><div class=\"gain num\">+${fmt(r.won[top])}</div>\n        ${mine && !iWon ? `<div class=\"who\">あなた：${esc(mine.name)}</div>` : ''}`;\n      b.className = 'show' + (ecl ? ' ecl' : '');\n      this.addLog(`${this.name(top)} の勝ち（${h ? h.name : '全員フォールド'}）+${fmt(r.won[top])}`, true);\n      if (ecl) {\n        setTimeout(() => { FX.splash('BONUS HAND!!', h.name, 'rainbow'); FX.flash('#ffb35c'); Snd.jackpot(); FX.shake(2);\n          const [x, y] = FX.center($('#board')); FX.burst(x, y, { n: 110, speed: 10, colors: ['#ff5d73', '#ffb35c', '#ffe066', '#5fe0a0', '#9fe7ff', '#b18cff'] }); }, 200);\n      }\n      (r.jackpots || []).forEach((j) => setTimeout(() => { FX.splash('ボーナス倍増！', `${this.name(j.pid)} +${fmt(j.amount)}`, 'rainbow'); }, 1500));\n      if (iWon) {\n        const big = r.won[meId] >= 1000 || ecl;\n        if (!ecl) Snd.win(big);\n        FX.win(P.cos.win, big); vibe([20, 40, 20]);\n        if (big && !ecl) FX.splash('BIG WIN!', `+${fmt(r.won[meId])}`);\n      } else if (mine) Snd.lose(); else Snd.chip(3);\n      setTimeout(() => {\n        ids.forEach((id) => FX.coins($('#pot'), this.seatEl(id), Math.min(24, 8 + Math.floor(r.won[id] / 100))));\n        if (iWon) { const el = $('#meBox .chips b'); const me = v.players[v.me]; if (el) FX.countUp(el, me.chips - r.won[meId], me.chips, 1100); }\n      }, 80);\n    },\n    countdown(deadline) {\n      clearInterval(this.cdT); this.lastSec = null;\n      if (!deadline) return;\n      const tick = () => {\n        const el = $('#cdown'); if (!el) return clearInterval(this.cdT);\n        const sec = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));\n        el.textContent = `⏱ ${sec}秒`;\n        el.classList.toggle('hurry', sec <= 5);\n        if (sec <= 5 && sec > 0 && sec !== this.lastSec) { Snd.tone(sec <= 3 ? 1320 : 990, 0.08, 'square', 0.03); if (sec <= 3) vibe(15); }\n        this.lastSec = sec;\n      };\n      tick(); this.cdT = setInterval(tick, 200);\n    },\n    // 画面が小さい・人数が多い時、場札とポットが重ならないようにカードを縮める\n    fit() {\n      const key = innerWidth + 'x' + innerHeight + ':' + this.v.players.length;\n      const t = $('#table'), c = $('.center');\n      if (this.fitKey !== key) { t.style.removeProperty('--cw'); t.style.removeProperty('--hw'); this.fitKey = key; }\n      const need = () => { const cs = getComputedStyle(c); let h = parseFloat(cs.paddingTop) || 0; const kids = [...c.children]; kids.forEach((k) => (h += k.offsetHeight)); return h + (parseFloat(cs.rowGap) || 0) * (kids.length - 1); };\n      let w = ($('#board .card') || {}).offsetWidth || 60, hw = ($('#meBox .hc .card') || {}).offsetWidth || 80, guard = 0;\n      while (need() > c.clientHeight + 1 && guard++ < 40) {\n        if (w > 36) { w -= 2; t.style.setProperty('--cw', w + 'px'); }\n        else if (hw > 52) { hw -= 3; t.style.setProperty('--hw', hw + 'px'); }\n        else break;\n      }\n    },\n    hint(v, me, myTurn) {\n      const box = $('#hint');\n      if (!S.hints) { box.style.display = 'none'; return; }\n      box.style.display = '';\n      if (!myTurn || !v.legal) {\n        let t = '';\n        if (me.out) t = '脱落しました。観戦中です';\n        else if (v.phase === 'handOver') t = '次のハンドまで少し待ってね';\n        else if (v.phase === 'matchOver') t = '対戦終了！';\n        else if (me.folded) t = '今回は降りました。次のハンドを待とう';\n        else if (me.allIn) t = 'オールイン中！あとは場札の運しだい';\n        else if (v.toActId) t = `${esc(this.name(v.toActId))} が考え中…`;\n        box.className = 'hint idle'; box.innerHTML = t; this.hintKey = null; return;\n      }\n      const key = v.nonce + ':' + v.handNo;\n      if (this.hintKey !== key) {\n        const opps = v.players.filter((p, i) => i !== v.me && !p.folded && !p.out);\n        const dead = []; Object.values(v.peeks || {}).forEach((cs) => dead.push(...cs));\n        const eq = AI.equity(me.hole, v.board, v.eclipse, Math.max(1, opps.length), dead, 260);\n        const pct = Math.round(eq * 100), fair = 1 / (opps.length + 1);\n        const lv = eq >= Math.min(0.75, fair * 1.6) ? 2 : eq >= fair * 1.05 ? 1 : 0;\n        const col = ['var(--bad)', 'var(--ice)', 'var(--good)'][lv];\n        const lg = v.legal, toCall = lg.call, need = Math.round((toCall / (v.pot + toCall || 1)) * 100);\n        let adv;\n        if (toCall === 0) adv = ['弱め。<b>チェック</b>なら無料で次のカードが見られるよ', 'まずまず。<b>チェック</b>で様子見か、小さく<b>ベット</b>', '強い手！<b>ベット</b>してチップを増やそう'][lv];\n        else if (lv === 2) adv = `強い！<b>レイズ</b>のチャンス（コールに必要な勝率は${need}%）`;\n        else if (eq * 100 >= need) adv = `<b>コール</b>してもお得。必要な勝率${need}% ＜ 今の${pct}%`;\n        else adv = `<b>フォールド</b>が無難。コールには勝率${need}%が必要`;\n        this.hintHTML = `<div class=\"meter\"><b class=\"num\" style=\"color:${col}\">${pct}%</b><i><span style=\"width:${pct}%;background:${col}\"></span></i><small>勝てる確率</small></div><div class=\"adv\">${adv}</div>`;\n        this.hintKey = key;\n      }\n      box.className = 'hint turn'; box.innerHTML = this.hintHTML;\n    },\n    render(v, newHand) {\n      const n = v.players.length, me = v.players[v.me];\n      const myTurn = v.phase === 'play' && v.toAct === v.me;\n      const result = v.phase !== 'play' ? v.lastResult : null;\n      const pending = this.ctrl.pending;\n      $('#table').classList.toggle('crowd', n >= 5);\n      ['default', 'crimson', 'ocean', 'forest', 'royal', 'space'].forEach((t) => $('#table').classList.toggle('th-' + t, t === (P.cos.table || 'default')));\n      $('#table').classList.toggle('tiny', n >= 5 && innerHeight < 760);\n      const deadline = this.ctrl.deadline || 0;\n      const remain = deadline ? Math.max(0, deadline - Date.now()) : 0;\n      const total = (this.ctrl.turnSeconds || 25) * 1000;\n      $('#tInfo').innerHTML = `<b>${esc(this.title || '')}</b><br>ハンド ${v.handNo}${v.rules.maxHands ? '/' + v.rules.maxHands : ''}　ブラインド <b class=\"num\">${v.sb}/${v.bb}</b>`;\n      $('#streets').innerHTML = STREET.map((t, i) => `<span class=\"${i < v.street || v.phase !== 'play' && i <= v.street ? 'done' : i === v.street && v.phase === 'play' ? 'on' : ''}\">${t}</span>`).join('');\n      // 相手の席（自分の次から時計回り）\n      let seats = '';\n      for (let k = 1; k < n; k++) {\n        const i = (v.me + k) % n, p = v.players[i];\n        const won = result && result.won[p.id];\n        const known = (v.peeks && v.peeks[p.id]) || [];\n        const mc = p.out ? '' : p.hole.map((c, j) => {\n          if (c >= 0) return cardHTML(c, 'mini' + (newHand ? '' : ' flip'), v.eclipse);\n          const pk = known[j] != null ? known[j] : null;\n          return pk != null ? cardHTML(pk, 'mini', v.eclipse, '見') : cardHTML(-1, 'mini' + (newHand ? ' deal' : ''), null, '', this.backClass(p));\n        }).join('');\n        let st = ['', ''];\n        if (p.out) st = ['fold', '脱落'];\n        else if (result) st = won ? ['win', `勝ち +${fmt(won)}`] : result.hands[p.id] ? ['hand', result.hands[p.id].name] : p.folded ? ['fold', 'フォールド'] : ['', ''];\n        else if (v.toAct === i && v.phase === 'play') st = ['think', '考え中…'];\n        else if (p.folded) st = ['fold', 'フォールド'];\n        else if (p.allIn) st = ['allin', 'オールイン'];\n        else if (p.lastAction) st = [{ 'チェック': 'check', 'コール': 'call', 'ベット': 'raise', 'レイズ': 'raise' }[p.lastAction] || '', p.lastAction];\n        const tm = v.toAct === i && v.phase === 'play' && remain ? `<div class=\"timer\" style=\"--f:${remain / total};animation:tmr ${remain}ms linear forwards\"></div>` : '';\n        seats += `<div class=\"seat ${v.toAct === i && v.phase === 'play' ? 'turn' : ''} ${p.folded && !p.out && !result ? 'fold' : ''} ${p.out ? 'out' : ''} ${won ? 'win' : ''}\" data-pid=\"${esc(p.id)}\" data-idx=\"${i}\">\n          ${v.dealer === i ? '<div class=\"dealer\">D</div>' : ''}<div class=\"flags\">${p.ward ? '🛡' : ''}${p.hidden ? '🎭' : ''}${p.sealed ? '🔒' : ''}${p.jackpot ? '💰' : ''}${p.counter ? '⚡' : ''}${p.connected === false ? '📡' : ''}</div>\n          <div class=\"top\">${avatar(p.char, 24, p.cos && p.cos.frame)}<div class=\"nm ${nameCls(p.cos)}\">${esc(p.name)}</div></div>\n          <div class=\"row2\"><span class=\"ch num\">${p.out ? '' : fmt(p.chips)}</span>${p.out ? '' : pips(p.energy, p.energyCap)}</div>\n          <div class=\"mc\">${mc}</div>\n          ${st[1] ? `<span class=\"st ${st[0]}\">${esc(st[1])}</span>` : '<span class=\"st\" style=\"visibility:hidden\">-</span>'}\n          ${p.bet && !result ? `<div class=\"betTag num\">${fmt(p.bet)}</div>` : ''}${tm}</div>`;\n      }\n      $('#seats').innerHTML = seats;\n      // ポット・場札・ボーナス\n      $('#pot').textContent = fmt(v.pot || (result ? result.total : 0));\n      const mineD = me.hole.length && !me.out && !me.folded ? describe(me.hole.concat(v.board), v.eclipse) : null;\n      const usedSet = !result && mineD ? mineD.used : [];\n      const win5 = result && result.showdown ? Object.keys(result.won).flatMap((id) => (result.hands[id] ? result.hands[id].cards : [])) : [];\n      let bd = '';\n      for (let i = 0; i < 5; i++) {\n        const c = v.board[i];\n        if (c != null) bd += cardHTML(c, (i >= this.boardSeen || newHand ? 'deal' : '') + (win5.length ? (win5.includes(c) ? ' win' : ' dim') : usedSet.includes(c) ? ' mine' : ''), v.eclipse);\n        else if (i === v.board.length && v.foresight != null && v.phase === 'play') bd += v.foresight >= 0 ? cardHTML(v.foresight, 'ghost', v.eclipse, '先読み') : cardHTML(-1, 'ghost', null, 'スキップ');\n        else bd += cardHTML(null);\n      }\n      $('#board').innerHTML = bd;\n      $('#board').querySelectorAll('.card.deal').forEach((c, i) => { c.style.animationDelay = i * 110 + 'ms'; });\n      const eR = E.rankOf(v.eclipse), eS = E.suitOf(v.eclipse);\n      const rel = me.hole.some((c) => c >= 0 && (E.rankOf(c) === eR || E.suitOf(c) === eS));\n      $('#ecl').className = 'bonus-row' + (rel && !me.folded && v.phase === 'play' ? ' mine' : '');\n      $('#ecl').innerHTML = `${cardHTML(v.eclipse, 'mini', v.eclipse)}<span>ボーナス：<b>${RN(eR)}のペア</b>と<b>${E.SUIT_SYM[eS]}のフラッシュ</b>が強くなる</span>${rel && !me.folded && v.phase === 'play' ? '<span class=\"tag2\">関係あり！</span>' : ''}`;\n      // 自分\n      let label = '', detail = '', lc = '';\n      if (me.hole.length && !me.out) {\n        const d = result && result.hands[me.id] ? describe(result.hands[me.id].cards, v.eclipse) : describe(me.hole.concat(v.board), v.eclipse);\n        if (d) { label = d.name; detail = d.detail; if (E.ECLIPSE_CATS.includes(d.cat)) lc = 'ecl'; if (label.length > 10) lc += ' long'; }\n      }\n      const myWin = result && result.won[me.id];\n      $('#meBox').className = 'me-box' + (myTurn ? ' turn' : '');\n      $('#meBox').innerHTML = `${v.dealer === v.me ? '<div class=\"dealer\">D</div>' : ''}\n        <div class=\"hc ${me.folded && !me.out ? 'fold' : ''}\">${me.out ? '' : me.hole.map((c) => cardHTML(c, 'hole' + (newHand ? ' deal' : '') + (win5.length ? (win5.includes(c) ? ' win' : ' dim') : usedSet.includes(c) ? ' mine' : ''), v.eclipse)).join('')}</div>\n        <div class=\"stat\"><div class=\"nm\">${avatar(me.char, 20, me.cos && me.cos.frame)} <span class=\"${nameCls(me.cos)}\">${esc(me.name)}</span> ${me.ward ? '🛡' : ''}${me.hidden ? '🎭' : ''}${me.sealed ? '🔒' : ''}${me.jackpot ? '💰' : ''}${me.counter ? '⚡' : ''}</div>\n          <div class=\"chips num\"><b>${me.out ? '脱落' : fmt(me.chips)}</b>${myWin ? ` <span style=\"color:var(--good);font-size:15px\">+${fmt(myWin)}</span>` : ''}</div>\n          ${pips(me.energy, me.energyCap)}\n          <div class=\"hand ${lc}\">${esc(label)}${me.folded && !me.out ? '（降りた）' : ''}<small>${esc(detail)}</small></div>\n          <div class=\"bet\">${me.bet && !result ? 'このラウンドに出した額 ' + fmt(me.bet) : ''}</div></div>\n        ${myTurn && remain ? `<div class=\"timer\" style=\"--f:${remain / total};animation:tmr ${remain}ms linear forwards\"></div><div class=\"cdown num\" id=\"cdown\"></div>` : ''}`;\n      this.countdown(myTurn && deadline ? deadline : 0);\n      $('#meBox').querySelectorAll('.card.deal').forEach((c, i) => { c.style.animationDelay = (n + i) * 80 + 'ms'; });\n      this.hint(v, me, myTurn);\n      this.fit();\n      // スキル\n      let sg = '';\n      if (v.rules.noSigils) sg = `<button class=\"sigil\" disabled>このルールではスキルなし</button>`;\n      else sg = (v.sigils || []).map((s) => `<button class=\"sigil\" data-sigil=\"${s.id}\" ${s.usable && !pending ? '' : 'disabled'}>${s.name}${costPips(s.cost)}</button>`).join('');\n      if (this.ctrl.kind === 'online') sg += `<button class=\"sigil emo\" id=\"emoBtn\">☺</button>`;\n      $('#sigils').innerHTML = sg;\n      // アクション（初心者向けに意味を添える）\n      const lg = v.legal;\n      let ac;\n      if (myTurn && lg) {\n        const dis = pending ? 'disabled' : '';\n        const allin = lg.call >= me.chips;\n        ac = `<button class=\"btn fold\" data-a=\"fold\" ${dis}>フォールド<span class=\"sub\">降りる</span></button>\n          ${lg.check ? `<button class=\"btn call\" data-a=\"check\" ${dis}>チェック<span class=\"sub\">0枚でパス</span></button>` : `<button class=\"btn call\" data-a=\"call\" ${dis}>${allin ? 'オールイン' : 'コール'} <small class=\"num\">${fmt(lg.call)}</small><span class=\"sub\">${allin ? '全部出す' : '同じ額を出す'}</span></button>`}\n          <button class=\"btn primary\" data-a=\"raise\" ${lg.raise && !pending ? '' : 'disabled'}>${v.currentBet ? 'レイズ' : 'ベット'}<span class=\"sub\">${v.currentBet ? '額を上げる' : 'チップを出す'}</span></button>`;\n      } else {\n        let t = '相手の番です';\n        if (me.out) t = '脱落（観戦中）';\n        else if (v.phase === 'handOver') t = '次のハンドへ…';\n        else if (v.phase === 'matchOver') t = '対戦終了';\n        else if (me.folded) t = '降りました';\n        else if (me.allIn) t = 'オールイン中';\n        ac = `<button class=\"btn full\" disabled style=\"opacity:.55\">${t}</button>`;\n      }\n      $('#actions').innerHTML = ac;\n    },\n  };\n  $('#feed').onclick = () => {\n    Snd.tap();\n    sheet(`<h3>出来事の記録</h3>${Table.log.slice().reverse().map((l) => `<div style=\"font-size:13px;padding:7px 2px;border-bottom:1px solid var(--line);${l.hl ? 'color:var(--corona2);font-weight:700' : l.t.startsWith('──') ? 'color:var(--faint)' : ''}\">${esc(l.t)}</div>`).join('')}`);\n  };\n\n  // ── はじめてガイド ──\n  const Guide = {\n    i: 0,\n    pages() {\n      const c = (r, su) => su * 13 + r;\n      const bigBtn = (cls, t, sub) => `<span class=\"gbtn btn ${cls}\" style=\"height:auto\">${t}<small>${sub}</small></span>`;\n      return [\n        ['ポーカーへようこそ！', `<div class=\"sun\" style=\"width:90px;height:90px\"><div class=\"ring\"></div><div class=\"disc\"></div></div>`,\n          '目的はかんたん。<b>チップを増やして、最後まで残った人が優勝</b>です。毎回「ハンド」という勝負をくり返し、勝つと真ん中の<b>ポット</b>（みんなが出したチップ）をもらえます。'],\n        ['カードと役', `${[c(12, 0), c(12, 1)].map((x) => cardHTML(x, '', null)).join('')}<span style=\"font-size:22px;color:var(--dim)\">＋</span>${[c(12, 2), c(5, 1), c(9, 3)].map((x) => cardHTML(x, 'mini')).join('')}`,\n          '自分だけの<b>手札2枚</b>と、みんな共通の<b>場札5枚</b>（3枚→1枚→1枚の順に開く）から、好きな5枚で<b>役</b>を作ります。強い役の人が勝ち！ 役は画面右上の「<b>役</b>」ボタンでいつでも見られます。'],\n        ['あなたの番でやること', `<div style=\"display:flex;flex-direction:column;gap:6px;width:100%\">${bigBtn('fold', 'フォールド', '降りる。出したチップはあきらめる')}${bigBtn('call', 'チェック / コール', 'パス、または相手と同じ額を出す')}${bigBtn('primary', 'ベット / レイズ', 'チップを上乗せして勝負！')}</div>`,\n          '弱い手なら降りて損を小さく、強い手ならチップを上乗せ。<b>相手を全員降ろせば</b>、役が弱くても勝てます。これがポーカーの駆け引きです。'],\n        ['迷ったらヒントを見よう', `<div class=\"hint turn\" style=\"width:100%;margin:0\"><div class=\"meter\"><b class=\"num\" style=\"color:var(--good)\">68%</b><i><span style=\"width:68%;background:var(--good)\"></span></i><small>勝てる確率</small></div><div class=\"adv\">強い手！<b>ベット</b>してチップを増やそう</div></div>`,\n          '自分の番になると、ボタンの上に<b>勝てる確率</b>と<b>おすすめの行動</b>が出ます。慣れるまではこれに従うだけでOK！（設定でオフにもできます）'],\n        ['ボーナスカード', `${cardHTML(c(5, 0), '', c(5, 0))}<span style=\"font-size:13px;color:var(--dim);line-height:1.6;text-align:left\">ボーナスが 7♠ なら<br><b style=\"color:var(--corona2)\">7のペア</b> → ツーペアより強い<br><b style=\"color:var(--corona2)\">♠のフラッシュ</b> → フルハウスより強い</span>`,\n          'このゲームだけの特別ルール。毎ハンド1枚の<b>ボーナスカード</b>が出て、それと同じ数字・スートの役が強くなります。手札が関係あると「<b>関係あり！</b>」と光ります。'],\n        ['スキルで逆転', `<span class=\"sigil\" style=\"flex:none;padding:0 14px\">のぞき見<span class=\"cost\"><i></i><i></i><i></i></span></span><span class=\"sigil\" style=\"flex:none;padding:0 14px\">勝率予報<span class=\"cost\"><i></i><i></i><i></i></span></span>`,\n          'エネルギー（青い点）を使って<b>スキル</b>を発動できます。相手の手札をのぞいたり、カードを替えたり…全30種類。<b>デッキ</b>画面で好きな2つを装備しよう。さあ、勝負！'],\n      ];\n    },\n    open(i = 0) { this.i = i; this.draw(); $('#guide').classList.add('on'); },\n    close() { $('#guide').classList.remove('on'); LS.set('eclipse.guided', true); },\n    draw() {\n      const ps = this.pages(), [t, vis, body] = ps[this.i], last = this.i === ps.length - 1;\n      $('#guideBody').innerHTML = `<div class=\"pg\">はじめてガイド ${this.i + 1} / ${ps.length}</div><h2>${t}</h2><div class=\"vis\">${vis}</div><p>${body}</p>\n        <div class=\"dots\">${ps.map((_, k) => `<i class=\"${k === this.i ? 'on' : ''}\"></i>`).join('')}</div>\n        <div class=\"row\">${this.i ? '<button class=\"btn grow\" data-g=\"-1\">もどる</button>' : '<button class=\"btn ghost grow\" data-g=\"skip\">スキップ</button>'}<button class=\"btn primary grow\" data-g=\"1\">${last ? 'はじめる！' : 'つぎへ'}</button></div>`;\n    },\n  };\n  $('#guideBody').addEventListener('click', (e) => {\n    const b = e.target.closest('[data-g]'); if (!b) return; Snd.tap();\n    const g = b.dataset.g;\n    if (g === 'skip') return Guide.close();\n    const n = Guide.pages().length;\n    Guide.i += Number(g);\n    if (Guide.i >= n) return Guide.close();\n    Guide.i = Math.max(0, Guide.i); Guide.draw();\n  });\n  // キーフレーム（タイマー）\n  const st = document.createElement('style'); st.textContent = '@keyframes tmr{from{transform:scaleX(var(--f))}to{transform:scaleX(0)}}'; document.head.appendChild(st);\n\n  $('#actions').addEventListener('click', (e) => {\n    const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;\n    const v = Table.v, a = b.dataset.a;\n    if (a === 'raise') return raiseSheet(v);\n    Table.ctrl.act({ type: a });\n  });\n  function raiseSheet(v) {\n    const lg = v.legal, me = v.players[v.me];\n    const min = lg.raise.min, max = lg.raise.max;\n    let amt = min;\n    const step = Math.max(1, Math.floor(v.bb / 2));\n    const pre = (f) => Math.max(min, Math.min(max, Math.round((v.currentBet + f * (v.pot + lg.call)) / step) * step));\n    sheet(`<h3>${v.currentBet ? 'レイズ' : 'ベット'}額</h3>\n      <div class=\"raise-amt num\" id=\"rAmt\">${fmt(amt)}</div>\n      <input type=\"range\" id=\"rSl\" min=\"${min}\" max=\"${max}\" step=\"${step}\" value=\"${min}\">\n      <div class=\"presets\"><button data-p=\"min\">最小</button><button data-p=\"0.5\">½ポット</button><button data-p=\"1\">ポット</button><button data-p=\"max\">オールイン</button></div>\n      <div style=\"color:var(--dim);font-size:12px;text-align:center;margin-bottom:10px\">ポット ${fmt(v.pot)}　手持ち ${fmt(me.chips + me.bet)}</div>\n      <button class=\"btn primary full\" id=\"rOk\" style=\"height:56px\"></button>`, (el) => {\n      const sl = el.querySelector('#rSl');\n      const set = (x) => { amt = Math.max(min, Math.min(max, Math.round(x))); sl.value = amt; el.querySelector('#rAmt').textContent = fmt(amt); el.querySelector('#rOk').textContent = amt >= max ? `オールイン ${fmt(amt)}` : `${v.currentBet ? 'レイズ' : 'ベット'} ${fmt(amt)} にする`; };\n      set(min);\n      sl.oninput = () => set(Number(sl.value) >= max - step / 2 ? max : Number(sl.value));\n      el.querySelectorAll('[data-p]').forEach((x) => x.onclick = () => { Snd.tap(); const p = x.dataset.p; set(p === 'min' ? min : p === 'max' ? max : pre(Number(p))); });\n      el.querySelector('#rOk').onclick = () => { closeSheet(); Table.ctrl.act(amt >= max ? { type: 'allin' } : { type: 'raise', amount: amt }); };\n    });\n  }\n  $('#sigils').addEventListener('click', (e) => {\n    if (e.target.closest('#emoBtn')) return emoteSheet();\n    const b = e.target.closest('[data-sigil]'); if (!b || b.disabled) return;\n    const v = Table.v, id = b.dataset.sigil, def = E.SIGILS[id], me = v.players[v.me];\n    const cost = v.sigils.find((s) => s.id === id).cost;\n    const head = `<h3 style=\"color:var(--ice)\">スキル「${def.name}」<span style=\"color:var(--dim);font-size:13px;font-weight:400\">　エネルギー${cost}</span></h3><p style=\"color:var(--dim);font-size:13.5px;line-height:1.6;margin-bottom:14px\">${def.desc}</p>`;\n    const use = (params) => { closeSheet(); Table.ctrl.sigil(id, params); };\n    const ownPicker = (title, done) => `${title ? `<p style=\"font-size:13px;margin-bottom:10px\">${title}</p>` : ''}<div class=\"row\" style=\"justify-content:center;gap:18px;margin-bottom:8px\">${me.hole.map((c, i) => `<button data-c=\"${i}\" style=\"display:flex;flex-direction:column;align-items:center;gap:6px\">${cardHTML(c, 'hole', v.eclipse)}<span style=\"font-size:12px;color:var(--dim)\">${done}</span></button>`).join('')}</div>`;\n    const oppList = () => {\n      const blocked = E.HIDE_BLOCKS.includes(id);\n      const opts = v.players.filter((p, i) => i !== v.me && !p.folded && !p.out);\n      return opts.length ? opts.map((p) => {\n        const off = blocked && p.hidden;\n        return `<button class=\"list-item\" style=\"width:100%;text-align:left;${off ? 'opacity:.4' : ''}\" data-t=\"${esc(p.id)}\" ${off ? 'disabled' : ''}>${emblem(p.char, 36)}<div class=\"grow\"><b>${esc(p.name)}</b><small>チップ ${fmt(p.chips)}　エネルギー ${p.energy}${off ? '　🎭ポーカーフェイス中' : ''}</small></div></button>`;\n      }).join('') : '<p class=\"empty\">対象にできる相手がいません</p>';\n    };\n    const tgt = def.target;\n    if (tgt === 'opponent') {\n      sheet(head + oppList(), (el) => el.querySelectorAll('[data-t]').forEach((x) => x.onclick = () => use({ target: x.dataset.t })));\n    } else if (tgt === 'own') {\n      const label = id === 'redraw' ? 'これを捨てる' : 'このカードに合わせる';\n      sheet(head + ownPicker('', label), (el) => el.querySelectorAll('[data-c]').forEach((x) => x.onclick = () => use({ card: Number(x.dataset.c) })));\n    } else if (tgt === 'board') {\n      sheet(head + `<div class=\"row\" style=\"justify-content:center;gap:6px;flex-wrap:wrap\">${v.board.map((c, i) => `<button data-c=\"${i}\">${cardHTML(c, '', v.eclipse)}</button>`).join('')}</div><p style=\"text-align:center;color:var(--dim);font-size:12px;margin-top:8px\">替える場札をタップ</p>`,\n        (el) => el.querySelectorAll('[data-c]').forEach((x) => x.onclick = () => use({ card: Number(x.dataset.c) })));\n    } else if (tgt === 'opponentOwn') {\n      sheet(head + '<p style=\"font-size:13px;margin-bottom:10px\">① トレードする相手を選ぶ</p>' + oppList(), (el) => el.querySelectorAll('[data-t]').forEach((x) => x.onclick = () => {\n        const target = x.dataset.t;\n        sheet(head + ownPicker('② 渡す自分のカードを選ぶ', 'これを渡す'), (el2) => el2.querySelectorAll('[data-c]').forEach((y) => y.onclick = () => use({ target, card: Number(y.dataset.c) })));\n      }));\n    } else {\n      sheet(head + `<button class=\"btn primary full\" id=\"sgOk\" style=\"height:54px\">使う</button>`, (el) => el.querySelector('#sgOk').onclick = () => use({}));\n    }\n  });\n  function emoteSheet() {\n    sheet(`<h3>スタンプ</h3><div class=\"grid2\" style=\"grid-template-columns:repeat(4,1fr)\">${EMOTES.map((e, i) => `<button class=\"btn\" data-e=\"${i}\" style=\"font-size:34px;height:68px\">${e}</button>`).join('')}</div>`,\n      (el) => el.querySelectorAll('[data-e]').forEach((x) => x.onclick = () => { closeSheet(); Net.send({ t: 'emote', id: Number(x.dataset.e) }); }));\n  }\n  function showEmote(from, id) {\n    const v = Table.v; if (!v || curScreen !== 'table') return;\n    const el = from === v.players[v.me].id ? $('#meBox') : document.querySelector(`.seat[data-pid=\"${CSS.escape(from)}\"]`);\n    if (!el) return;\n    const d = document.createElement('div'); d.className = 'emote'; d.textContent = EMOTES[id] || '';\n    el.appendChild(d); setTimeout(() => d.remove(), 2600);\n    Snd.tone(880, 0.1, 'sine', 0.05); Snd.tone(1320, 0.14, 'sine', 0.04, 0.07);\n  }\n  $('#tQuit').onclick = () => {\n    const c = Table.ctrl;\n    confirmSheet('対戦をやめる', c.kind === 'online' ? 'ルームから退出します。対戦中の場合は降参扱いになります。' : 'この試合の報酬は得られません。', 'やめる', () => {\n      c.quit(); Table.ctrl = null;\n      if (c.kind === 'online') Online.open(); else go('home');\n    }, true);\n  };\n  $('#tHelp').onclick = () => { Snd.tap(); sheet(`<h3>役の強さ一覧</h3>${chartHTML(Table.v)}<button class=\"btn full\" style=\"margin-top:8px\" id=\"hGuide\">はじめてガイドを見る</button>`, (el) => { el.querySelector('#hGuide').onclick = () => { closeSheet(); Guide.open(); }; }); };\n\n  // ── オンライン ──\n  const Net = {\n    ws: null, status: 'off', want: false, retry: 600, me: null,\n    url() {\n      if (window.ECLIPSE_SERVER === 'same') return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws';\n      let u = (S.server || '').trim();\n      if (!u) return null;\n      u = u.replace(/^http/, 'ws');\n      if (!/^wss?:\\/\\//.test(u)) u = 'wss://' + u;\n      if (!/\\/ws$/.test(u)) u = u.replace(/\\/$/, '') + '/ws';\n      return u;\n    },\n    setStatus(s) { this.status = s; Online.renderStatus(); },\n    connect() {\n      this.want = true;\n      if (this.ws && this.ws.readyState < 2) return;\n      const u = this.url();\n      if (!u) return this.setStatus('nourl');\n      this.setStatus('connecting');\n      let ws;\n      try { ws = new WebSocket(u); } catch (e) { return this.setStatus('error'); }\n      this.ws = ws;\n      ws.onopen = () => { const cred = LS.get('eclipse.cred', null); ws.send(JSON.stringify(Object.assign({ t: 'hello', name: P.name }, cred || {}))); };\n      ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } this.onMsg(m); };\n      ws.onclose = () => {\n        if (this.ws !== ws) return;\n        this.ws = null; this.setStatus(this.status === 'online' ? 'reconnecting' : 'error');\n        if (this.want) { this.retry = Math.min(this.retry * 1.6, 8000); setTimeout(() => this.connect(), this.retry); }\n      };\n    },\n    reset() { this.want = false; if (this.ws) { const w = this.ws; this.ws = null; w.close(); } this.setStatus('off'); },\n    onMsg(m) {\n      if (m.t === 'welcome') {\n        if (m.token) LS.set('eclipse.cred', { userId: m.userId, token: m.token });\n        this.me = m.me; this.turnSeconds = m.turnSeconds; this.retry = 600; this.setStatus('online');\n        Online.syncProfile();\n      }\n      if (m.t === 'me') { this.me = m.me; Online.renderStatus(); }\n      Online.onMsg(m);\n    },\n    send(o) {\n      if (this.ws && this.ws.readyState === 1) { this.ws.send(JSON.stringify(o)); return true; }\n      toast('サーバーに接続していません'); return false;\n    },\n  };\n  document.addEventListener('visibilitychange', () => {\n    if (document.visibilityState !== 'visible' || !Net.want) return;\n    if (!Net.ws || Net.ws.readyState > 1) { Net.retry = 600; Net.connect(); }\n    else Net.send({ t: 'resync' });\n  });\n\n  class OnlineCtrl {\n    constructor() { this.kind = 'online'; this.pending = false; this.turnSeconds = Net.turnSeconds || 25; }\n    feed(m) {\n      this.view = m.view; this.pending = false;\n      this.deadline = m.deadline ? Date.now() + (m.deadline - m.serverNow) : 0;\n      if (this.onUpdate) this.onUpdate(m.view, m.events || []);\n    }\n    act(a) { if (this.pending) return; if (Net.send(Object.assign({ t: 'action', nonce: this.view.nonce }, a))) { this.pending = true; Table.render(this.view, false); } }\n    sigil(id, params) { if (this.pending) return; if (Net.send(Object.assign({ t: 'sigil', nonce: this.view.nonce, id }, params))) { Snd.sigil(); this.pending = true; Table.render(this.view, false); } }\n    quit() { Net.send({ t: 'leaveRoom' }); Online.room = null; Online.ctrl = null; }\n  }\n\n  const Online = {\n    room: null, ctrl: null, page: 'lobby', queue: null, rooms: [],\n    open() { Online.page = 'lobby'; Net.connect(); Online.renderLobby(); },\n    async syncProfile() {\n      if (Net.status !== 'online') return;\n      const custom = String(P.back || '').startsWith('my');\n      const backImg = custom ? await Backs.small(P.back) : null;\n      Net.send({ t: 'profile', name: P.name, char: P.char, sigils: P.sigils, back: P.back, title: P.title,\n        cos: { frame: P.cos.frame, name: P.cos.name, back: custom && backImg ? 'custom' : P.back }, backImg });\n    },\n    statusHTML() {\n      const s = Net.status, me = Net.me;\n      const txt = { online: 'オンライン', connecting: '接続中…', reconnecting: '再接続中…', error: '接続できません', off: '未接続', nourl: 'サーバー未設定' }[s];\n      return `<div class=\"card-panel\"><div class=\"row\"><span class=\"dot ${s === 'online' ? 'on' : ''}\"></span><b style=\"font-size:14px\">${txt}</b>\n        ${me && s === 'online' ? `<span class=\"grow\"></span><span class=\"pill num\">Lv${me.profile.level}</span><span class=\"pill num\" style=\"color:var(--corona2)\">レート ${me.rating}</span>` : ''}</div>\n        ${me && s === 'online' ? `<div style=\"font-size:12px;color:var(--dim);margin-top:8px\">${esc(me.profile.name)}　オンライン戦績 ${me.profile.stats.wins}勝 / ${me.profile.stats.matches}戦　ランク戦 ${me.ranked}回</div>` : ''}\n        ${s === 'nourl' && window.ECLIPSE_SERVER === 'none' ? `<p style=\"font-size:12.5px;color:var(--dim);line-height:1.7;margin-top:10px\">このページは Claude 上のプレビュー版で、外部サーバーとの通信が禁止されているためオンライン対戦はできません（CPU対戦・ボス戦・チャレンジは遊べます）。<br>オンラインで遊ぶには、同梱のサーバーを起動（またはRender等に公開）し、そのURLを iPhone の Safari で開いてください。</p>` : ''}\n        ${s === 'nourl' && window.ECLIPSE_SERVER !== 'none' ? `<p style=\"font-size:12.5px;color:var(--dim);line-height:1.65;margin-top:10px\">オンライン対戦はサーバーが必要です。このページ単体では対戦できません。同梱のサーバーを起動し、そのサーバーのURLを開くか、下にURLを入力してください。</p>\n          <div class=\"row\" style=\"margin-top:8px\"><input id=\"oUrl\" placeholder=\"wss://your-server.example.com\" autocapitalize=\"off\" autocorrect=\"off\"><button class=\"btn\" id=\"oUrlOk\">接続</button></div>` : ''}\n        ${s === 'error' ? `<p style=\"font-size:12.5px;color:var(--dim);line-height:1.6;margin-top:8px\">サーバーに接続できません。URL・サーバーの起動状況・通信環境を確認してください。自動で再試行しています。</p>` : ''}</div>`;\n    },\n    renderStatus() {\n      if (curScreen !== 'sub' || !$('#oStatus')) return;\n      $('#oStatus').innerHTML = Online.statusHTML();\n      const ok = $('#oUrlOk');\n      if (ok) ok.onclick = () => { S.server = $('#oUrl').value.trim(); saveS(); Net.reset(); Net.connect(); };\n      document.querySelectorAll('[data-need-online]').forEach((b) => (b.disabled = Net.status !== 'online'));\n    },\n    renderLobby() {\n      Online.page = 'lobby';\n      openSub('オンライン対戦', `<div id=\"oStatus\"></div>\n        <button class=\"big-btn hero\" data-o=\"casual\" data-need-online><div class=\"ic\">⚄</div><div><b>ランダムマッチ</b><small>2〜6人。集まり次第すぐ開始</small></div></button>\n        <button class=\"big-btn\" data-o=\"ranked\" data-need-online><div class=\"ic\" style=\"color:var(--corona2)\">♛</div><div><b>ランクマッチ</b><small>1対1・勝敗でレートが変動</small></div></button>\n        <div class=\"grid2\">\n          <button class=\"big-btn\" data-o=\"create\" data-need-online style=\"flex-direction:column;align-items:flex-start\"><div class=\"ic\">＋</div><div><b>ルームを作る</b><small>友達を招待</small></div></button>\n          <button class=\"big-btn\" data-o=\"join\" data-need-online style=\"flex-direction:column;align-items:flex-start\"><div class=\"ic\">#</div><div><b>コードで参加</b><small>招待コード6文字</small></div></button>\n        </div>\n        <div class=\"sec-title\" style=\"display:flex;justify-content:space-between\">公開ルーム<button data-o=\"list\" data-need-online style=\"color:var(--ice);font-size:12px;letter-spacing:0\">更新</button></div>\n        <div id=\"oRooms\"><p class=\"empty\">「更新」で公開ルームを探します</p></div>\n        <div class=\"grid2\" style=\"margin-top:6px\">\n          <button class=\"btn\" data-o=\"lb\" data-need-online>ランキング</button><button class=\"btn\" data-o=\"hist\" data-need-online>戦績</button>\n        </div>`, () => { go('home'); });\n      Online.renderStatus();\n      if (Net.status === 'online') Net.send({ t: 'listRooms' });\n      $('#subBody').onclick = (e) => {\n        const b = e.target.closest('[data-o]'); if (!b || b.disabled) return; Snd.tap();\n        const o = b.dataset.o;\n        if (o === 'casual' || o === 'ranked') { Net.send({ t: 'queue', mode: o }); Online.searching(o); }\n        else if (o === 'create') Online.createSheet();\n        else if (o === 'join') sheet(`<h3>招待コードで参加</h3><input id=\"jc\" maxlength=\"6\" placeholder=\"ABC123\" style=\"text-transform:uppercase;letter-spacing:.3em;text-align:center;font-size:22px\" autocapitalize=\"characters\" autocorrect=\"off\"><button class=\"btn primary full\" style=\"margin-top:12px\" id=\"jok\">参加する</button>`,\n          (el) => { const i = el.querySelector('#jc'); setTimeout(() => i.focus(), 300); el.querySelector('#jok').onclick = () => { closeSheet(); Net.send({ t: 'joinRoom', code: i.value }); }; });\n        else if (o === 'list') Net.send({ t: 'listRooms' });\n        else if (o === 'lb') Net.send({ t: 'leaderboard' });\n        else if (o === 'hist') Online.history();\n        else if (o === 'jr') Net.send({ t: 'joinRoom', code: b.dataset.code });\n      };\n    },\n    createSheet() {\n      let max = 4, pub = false;\n      const draw = () => sheet(`<h3>ルームを作る</h3>\n        <div style=\"color:var(--dim);font-size:13px\">最大人数</div>\n        <div class=\"stepper\" style=\"margin:8px 0 14px\"><button data-m=\"-1\">−</button><div class=\"v num\">${max}</div><button data-m=\"1\">＋</button></div>\n        <div class=\"seg\" style=\"margin-bottom:16px\"><button data-p=\"0\" class=\"${pub ? '' : 'on'}\">フレンドのみ</button><button data-p=\"1\" class=\"${pub ? 'on' : ''}\">公開ルーム</button></div>\n        <button class=\"btn primary full\" id=\"crok\" style=\"height:54px\">作成する</button>`, (el) => {\n        el.querySelectorAll('[data-m]').forEach((x) => x.onclick = () => { max = Math.min(6, Math.max(2, max + Number(x.dataset.m))); draw(); });\n        el.querySelectorAll('[data-p]').forEach((x) => x.onclick = () => { pub = x.dataset.p === '1'; draw(); });\n        el.querySelector('#crok').onclick = () => { closeSheet(); Net.send({ t: 'createRoom', max, public: pub }); };\n      });\n      draw();\n    },\n    searching(mode) {\n      Online.queue = mode;\n      $('#overlayBody').innerHTML = `<div class=\"searching\"></div><h2 style=\"font-size:18px\">${mode === 'ranked' ? 'ランクマッチ' : 'ランダムマッチ'}</h2>\n        <p style=\"color:var(--dim);font-size:13px;margin:8px 0 20px\" id=\"qInfo\">対戦相手を探しています…</p><button class=\"btn full\" id=\"qCancel\">キャンセル</button>`;\n      $('#overlay').classList.add('on');\n      $('#qCancel').onclick = () => { Net.send({ t: 'cancelQueue' }); $('#overlay').classList.remove('on'); Online.queue = null; };\n    },\n    history() {\n      const me = Net.me; if (!me) return;\n      sheet(`<h3>オンライン戦績</h3>${me.history.length ? me.history.map((h) => `<div class=\"list-item\"><div class=\"grow\"><b>${h.place}位 / ${h.players}人</b><small>${{ ranked: 'ランク', casual: 'ランダム', friend: 'フレンド', public: '公開ルーム' }[h.mode] || h.mode}　${new Date(h.at).toLocaleString('ja-JP')}</small></div>${h.rating ? `<span class=\"num\" style=\"color:${h.rating > 0 ? 'var(--good)' : 'var(--bad)'}\">${h.rating > 0 ? '+' : ''}${h.rating}</span>` : ''}</div>`).join('') : '<p class=\"empty\">まだ対戦記録がありません</p>'}`);\n    },\n    renderRoom() {\n      const r = Online.room; if (!r) return;\n      Online.page = 'room';\n      const meId = Net.me && Net.me.id;\n      const isHost = r.hostId === meId;\n      openSub(r.mode === 'casual' || r.mode === 'ranked' ? '対戦ルーム' : 'ルーム', `\n        <div class=\"card-panel\" style=\"text-align:center\"><div style=\"color:var(--dim);font-size:12px\">招待コード</div><div class=\"codebox num\">${esc(r.code)}</div>\n          <button class=\"btn\" id=\"rmCopy\" style=\"height:40px;font-size:13px\">コードをコピー</button>\n          <div style=\"color:var(--dim);font-size:12px;margin-top:10px\">${r.public ? '公開ルーム' : 'フレンドのみ'}　${r.members.length} / ${r.max}人</div></div>\n        <div class=\"sec-title\">メンバー</div>\n        ${r.members.map((m) => `<div class=\"list-item\">${emblem(m.char, 36)}<div class=\"grow\"><b>${esc(m.name)}${m.id === r.hostId ? ' <span class=\"pill\" style=\"color:var(--corona2)\">ホスト</span>' : ''}${m.id === meId ? ' <span class=\"pill\">あなた</span>' : ''}</b><small>Lv${m.level}　レート${m.rating}${m.ready ? '　<b style=\"color:var(--good)\">再戦OK</b>' : ''}</small></div><span class=\"dot ${m.online ? 'on' : ''}\"></span></div>`).join('')}\n        ${r.lastResult ? '' : ''}\n        <div style=\"height:12px\"></div>\n        ${isHost ? `<button class=\"btn primary full\" id=\"rmStart\" style=\"height:56px\" ${r.members.length < 2 ? 'disabled' : ''}>${r.members.length < 2 ? 'あと1人以上で開始できます' : '対戦開始'}</button>` : `<p class=\"empty\">ホストの開始を待っています…</p>`}\n        ${Online.finished ? `<button class=\"btn full\" id=\"rmRe\" style=\"margin-top:8px\">再戦する（全員の同意で開始）</button>` : ''}\n        <button class=\"btn ghost full\" id=\"rmLeave\" style=\"margin-top:8px;color:#ffb3bd\">ルームを出る</button>`, () => { Net.send({ t: 'leaveRoom' }); });\n      const b = $('#subBody');\n      b.querySelector('#rmCopy').onclick = () => {\n        const text = `ECLIPSE HOLD'EM で対戦しよう！ 招待コード: ${r.code}${window.ECLIPSE_SERVER === 'same' ? ' ' + location.origin : ''}`;\n        if (navigator.share) navigator.share({ text }).catch(() => {});\n        else if (navigator.clipboard) navigator.clipboard.writeText(r.code).then(() => toast('コピーしました'), () => toast(r.code));\n        else toast(r.code);\n      };\n      const s = b.querySelector('#rmStart'); if (s) s.onclick = () => Net.send({ t: 'start' });\n      const re = b.querySelector('#rmRe'); if (re) re.onclick = () => Net.send({ t: 'rematch' });\n      b.querySelector('#rmLeave').onclick = () => Net.send({ t: 'leaveRoom' });\n    },\n    onMsg(m) {\n      switch (m.t) {\n        case 'room':\n          Online.room = m.room;\n          if (m.room.status === 'waiting' && curScreen !== 'table' && !$('#overlay').classList.contains('on')) Online.renderRoom();\n          else if (m.room.status === 'waiting' && Online.page === 'room' && curScreen === 'sub') Online.renderRoom();\n          break;\n        case 'state':\n          if (!Online.ctrl) {\n            Online.queue = null; Online.finished = false;\n            $('#overlay').classList.remove('on');\n            Online.ctrl = new OnlineCtrl();\n            Table.open(Online.ctrl, Online.room ? ({ ranked: 'ランクマッチ', casual: 'ランダムマッチ' }[Online.room.mode] || 'ルーム ' + Online.room.code) : 'オンライン');\n          } else if (curScreen !== 'table') { $('#overlay').classList.remove('on'); go('table'); }\n          Online.ctrl.feed(m);\n          break;\n        case 'matched': toast('対戦相手が見つかりました！'); Snd.turn(); break;\n        case 'queue': if (m.waiting && $('#qInfo')) $('#qInfo').textContent = `対戦相手を探しています…（待機 ${m.size}人）`; break;\n        case 'rooms': {\n          const el = $('#oRooms'); if (!el) break;\n          el.innerHTML = m.rooms.length ? m.rooms.map((r) => `<button class=\"list-item\" style=\"width:100%;text-align:left\" data-o=\"jr\" data-code=\"${esc(r.code)}\"><div class=\"grow\"><b>${esc(r.host)} のルーム</b><small>${r.count} / ${r.max}人　コード ${esc(r.code)}</small></div><span class=\"pill\" style=\"color:var(--ice)\">参加</span></button>`).join('') : '<p class=\"empty\">参加できる公開ルームはありません</p>';\n          break;\n        }\n        case 'leaderboard':\n          sheet(`<h3>ランキング（レート）</h3>${m.list.length ? m.list.map((r) => `<div class=\"list-item\" style=\"${r.me ? 'border-color:var(--corona)' : ''}\"><b class=\"num\" style=\"width:28px\">${r.rank}</b><div class=\"grow\"><b>${esc(r.name)}</b><small>Lv${r.level}</small></div><span class=\"num\" style=\"color:var(--corona2)\">${r.rating}</span></div>`).join('') : '<p class=\"empty\">まだランク戦の記録がありません</p>'}`);\n          break;\n        case 'matchResult': {\n          Net.me = m.me; Online.finished = true;\n          const cosBefore = PG.unlockedCos(P);\n          P.online.matches++; if (m.place === 1) P.online.wins++;\n          P.streak = m.place === 1 ? (P.streak || 0) + 1 : 0; P.bestStreak = Math.max(P.bestStreak || 0, P.streak);\n          saveP();\n          const cosNew = newCosmetics(cosBefore);\n          const ctrl = Online.ctrl;\n          setTimeout(() => {\n            Online.ctrl = null;\n            if (Table.ctrl === ctrl) Table.ctrl = null;\n            showResult({\n              place: m.place, standings: m.standings, xp: m.xp, levelUp: m.levelUp, level: m.me.profile.level,\n              achievements: m.achievements, rating: m.ratingDelta, title: 'オンライン', cosmetics: cosNew,\n              buttons: [['再戦する', () => { Net.send({ t: 'rematch' }); Online.renderRoom(); }], ['ルームへ', () => Online.renderRoom()]],\n            });\n          }, 2400);\n          break;\n        }\n        case 'left':\n          Online.room = null; Online.finished = false;\n          if (Online.ctrl) { Online.ctrl = null; }\n          if (curScreen === 'table' && Table.ctrl && Table.ctrl.kind === 'online') Table.ctrl = null;\n          if (curScreen === 'sub' || curScreen === 'table') Online.renderLobby();\n          break;\n        case 'emote': showEmote(m.from, m.id); break;\n        case 'backs': Table.setSharedBacks(m.backs); if (Online.ctrl && Online.ctrl.view && curScreen === 'table') Table.render(Online.ctrl.view, false); break;\n        case 'error':\n          if (m.code !== 'stale') { Snd.bad(); toast(m.message); }\n          if (Online.ctrl) { Online.ctrl.pending = false; if (Online.ctrl.view && curScreen === 'table') Table.render(Online.ctrl.view, false); }\n          break;\n      }\n    },\n  };\n\n  // 起動\n  FX.init();\n  go('home');\n  if (window.ECLIPSE_SERVER === 'same' || S.server) {\n    // 対戦途中で閉じた場合に備えて、保存済みの認証情報があれば裏で再接続して復帰する\n    if (LS.get('eclipse.cred', null)) Net.connect();\n  }\n  window.__eclipse = { Table, Online, Net, P: () => P };\n})();\n\n</script>\n</body>\n</html>\n";
const __path = require('path'); const __mods = {}; const __cache = {};
function __req(n) { if (__cache[n]) return __cache[n].exports; const m = { exports: {} }; __cache[n] = m; __mods[n](m, m.exports, (p) => p.startsWith('.') ? __req(__path.basename(p)) : require(p)); return m.exports; }
__mods["engine.js"] = function (module, exports, require) {
/*
 * ECLIPSE HOLD'EM — 共通ゲームエンジン
 * クライアント（CPU戦）とサーバー（オンライン戦）の両方で同じルールを使う。
 * 乱数は外から rand(n) を渡す（サーバーは crypto.randomInt）。
 * 状態 this.s はプレーンなオブジェクトなので JSON で保存・復元できる。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EclipseEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const RANK_CH = '23456789TJQKA';
  const RANK_LABEL = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const SUIT_SYM = ['♠', '♥', '♦', '♣'];
  const rankOf = (c) => c % 13;
  const suitOf = (c) => (c / 13) | 0;
  const cardStr = (c) => (c == null || c < 0 ? '??' : RANK_LABEL[rankOf(c)] + SUIT_SYM[suitOf(c)]);

  // ── 役（下から順）。3・8・11 が独自役 ──
  const CAT = {
    HIGH: 0, PAIR: 1, TWO_PAIR: 2, ECLIPSE_PAIR: 3, TRIPS: 4, STRAIGHT: 5, FLUSH: 6,
    FULL_HOUSE: 7, TOTALITY: 8, QUADS: 9, STRAIGHT_FLUSH: 10, CORONA: 11,
  };
  const CAT_NAME = [
    'ハイカード', 'ワンペア', 'ツーペア', 'ボーナスペア', 'スリーカード', 'ストレート', 'フラッシュ',
    'フルハウス', 'ボーナスフラッシュ', 'フォーカード', 'ストレートフラッシュ', 'ボーナスストレートフラッシュ',
  ];
  const CAT_DESC = [
    '役なし。一番高いカードで勝負',
    '同じ数字2枚',
    'ペアが2組',
    '【独自役】ボーナスカードと同じ数字のペア。ツーペアより強い',
    '同じ数字3枚',
    '数字が5枚連続（A-2-3-4-5も可）',
    '同じスート5枚',
    'スリーカード＋ペア',
    '【独自役】ボーナスカードと同じスートのフラッシュ。フルハウスより強い',
    '同じ数字4枚',
    '同じスートで5枚連続',
    '【独自役】ボーナスカードと同じスートのストレートフラッシュ。最強',
  ];
  const ECLIPSE_CATS = [CAT.ECLIPSE_PAIR, CAT.TOTALITY, CAT.CORONA];

  // 高速版の5枚評価（CPU思考で大量に呼ぶため、配列の生成を避けている）
  const R5 = [0, 0, 0, 0, 0], CNT = new Int8Array(13), G = [0, 0, 0, 0, 0], GC = [0, 0, 0, 0, 0], TB = [0, 0, 0, 0, 0];
  function score5(a, eR, eS) {
    for (let i = 0; i < 5; i++) {
      const v = a[i] % 13; let j = i - 1;
      while (j >= 0 && R5[j] < v) { R5[j + 1] = R5[j]; j--; }
      R5[j + 1] = v;
    }
    const s0 = (a[0] / 13) | 0;
    const flush = ((a[1] / 13) | 0) === s0 && ((a[2] / 13) | 0) === s0 && ((a[3] / 13) | 0) === s0 && ((a[4] / 13) | 0) === s0;
    for (let i = 0; i < 5; i++) CNT[R5[i]] = 0;
    for (let i = 0; i < 5; i++) CNT[R5[i]]++;
    let g = 0;
    for (let i = 0; i < 5; i++) {
      const v = R5[i];
      if (i > 0 && R5[i - 1] === v) continue;
      const c = CNT[v]; let j = g - 1;
      while (j >= 0 && GC[j] < c) { G[j + 1] = G[j]; GC[j + 1] = GC[j]; j--; }
      G[j + 1] = v; GC[j + 1] = c; g++;
    }
    let sh = -1;
    if (g === 5) {
      if (R5[0] - R5[4] === 4) sh = R5[0];
      else if (R5[0] === 12 && R5[1] === 3) sh = 3;
    }
    let cat, n = 0;
    const c0 = GC[0], c1 = g > 1 ? GC[1] : 0;
    if (sh >= 0 && flush) { cat = s0 === eS ? 11 : 10; TB[0] = sh; n = 1; }
    else if (c0 === 4) { cat = 9; TB[0] = G[0]; TB[1] = G[1]; n = 2; }
    else if (flush && s0 === eS) { cat = 8; for (let i = 0; i < 5; i++) TB[i] = R5[i]; n = 5; }
    else if (c0 === 3 && c1 === 2) { cat = 7; TB[0] = G[0]; TB[1] = G[1]; n = 2; }
    else if (flush) { cat = 6; for (let i = 0; i < 5; i++) TB[i] = R5[i]; n = 5; }
    else if (sh >= 0) { cat = 5; TB[0] = sh; n = 1; }
    else if (c0 === 3) { cat = 4; for (let i = 0; i < g; i++) TB[i] = G[i]; n = g; }
    else if (c0 === 2 && c1 === 2) {
      if (G[0] === eR || G[1] === eR) {
        const o = G[0] === eR ? G[1] : G[0];
        cat = 3; TB[0] = eR; TB[1] = 1; TB[2] = o; TB[3] = o; TB[4] = G[2]; n = 5;
      } else { cat = 2; for (let i = 0; i < g; i++) TB[i] = G[i]; n = g; }
    } else if (c0 === 2) {
      if (G[0] === eR) { cat = 3; TB[0] = eR; TB[1] = 0; TB[2] = G[1]; TB[3] = G[2]; TB[4] = G[3]; n = 5; }
      else { cat = 1; for (let i = 0; i < g; i++) TB[i] = G[i]; n = g; }
    } else { cat = 0; for (let i = 0; i < 5; i++) TB[i] = R5[i]; n = 5; }
    let score = cat;
    for (let i = 0; i < 5; i++) score = score * 13 + (i < n ? TB[i] : 0);
    return score;
  }
  const P13_4 = 13 * 13 * 13 * 13, P13_5 = P13_4 * 13;
  const catOf = (score) => Math.floor(score / P13_5);
  const highOf = (score) => Math.floor(score / P13_4) % 13;

  function eval5(cs, ecl) {
    const sc = score5(cs, ecl == null ? -1 : rankOf(ecl), ecl == null ? -1 : suitOf(ecl));
    return { score: sc, cat: catOf(sc), high: highOf(sc) };
  }

  const COMBOS = {};
  function combos(n) {
    if (COMBOS[n]) return COMBOS[n];
    const out = [];
    const rec = (start, acc) => {
      if (acc.length === 5) { out.push(acc.slice()); return; }
      for (let i = start; i < n; i++) { acc.push(i); rec(i + 1, acc); acc.pop(); }
    };
    rec(0, []);
    return (COMBOS[n] = out);
  }

  // 7枚（5〜7枚）から最良の5枚を選ぶ。独自役で順位が変わるため全組み合わせを評価する
  const F5 = [0, 0, 0, 0, 0];
  function bestScore(cards, ecl) {
    const eR = ecl == null ? -1 : rankOf(ecl), eS = ecl == null ? -1 : suitOf(ecl);
    let best = -1, bi = null;
    for (const idx of combos(cards.length)) {
      for (let k = 0; k < 5; k++) F5[k] = cards[idx[k]];
      const sc = score5(F5, eR, eS);
      if (sc > best) { best = sc; bi = idx; }
    }
    return { score: best, idx: bi };
  }
  function bestHand(cards, ecl) {
    if (cards.length < 5) return null;
    const b = bestScore(cards, ecl);
    return { score: b.score, cat: catOf(b.score), high: highOf(b.score), cards: b.idx.map((i) => cards[i]) };
  }

  function handName(h) {
    if (!h) return '';
    if (h.cat === CAT.STRAIGHT_FLUSH && h.high === 12) return 'ロイヤルフラッシュ';
    if (h.cat === CAT.CORONA && h.high === 12) return 'ボーナスロイヤル';
    return CAT_NAME[h.cat];
  }

  // 現在の手札＋場札で成立している役（5枚未満でもペア等を判定）
  function partialHand(cards, ecl) {
    if (cards.length >= 5) return bestHand(cards, ecl);
    const cnt = {};
    cards.forEach((c) => (cnt[rankOf(c)] = (cnt[rankOf(c)] || 0) + 1));
    const eR = ecl == null ? -1 : rankOf(ecl);
    const pairs = Object.keys(cnt).filter((k) => cnt[k] === 2).map(Number);
    if (Object.values(cnt).some((v) => v === 3)) return { cat: CAT.TRIPS };
    if (pairs.includes(eR)) return { cat: CAT.ECLIPSE_PAIR };
    if (pairs.length >= 2) return { cat: CAT.TWO_PAIR };
    if (pairs.length === 1) return { cat: CAT.PAIR };
    return { cat: CAT.HIGH };
  }

  // ── スキル（シジル）。各ハンドで1回、自分の手番に使える ──
  // target: opponent=相手を選ぶ / own=自分の手札を選ぶ / board=場札を選ぶ / opponentOwn=相手→自分の手札の順に選ぶ
  const SIGILS = {
    peek: { id: 'peek', name: 'のぞき見', cost: 3, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人の手札を1枚だけ、自分だけが見る' },
    deepPeek: { id: 'deepPeek', name: 'じっくり見る', cost: 5, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人の手札を2枚とも、自分だけが見る' },
    xray: { id: 'xray', name: '全員スキャン', cost: 5, streets: [0, 1, 2, 3], desc: '相手全員の手札を1枚ずつ、自分だけが見る' },
    expose: { id: 'expose', name: '公開させる', cost: 2, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人の手札1枚を、全員に見えるように表にする' },
    redraw: { id: 'redraw', name: 'カード交換', cost: 2, streets: [0, 1], target: 'own', desc: '自分の手札1枚を捨てて引き直す（フロップまで）' },
    double: { id: 'double', name: 'ダブル交換', cost: 3, streets: [0], desc: '自分の手札を2枚とも引き直す（最初の手番だけ）' },
    trade: { id: 'trade', name: '手札トレード', cost: 4, streets: [0, 1], target: 'opponentOwn', desc: '自分の手札1枚と、相手の手札1枚（ランダム）を入れ替える' },
    foresight: { id: 'foresight', name: '先読み', cost: 2, streets: [0, 1, 2], desc: '次に開く場札を、自分だけ先に見る' },
    deepSight: { id: 'deepSight', name: '3枚先読み', cost: 4, streets: [0, 1], desc: '山札の上から3枚を、自分だけ先に見る' },
    burn: { id: 'burn', name: '場札スキップ', cost: 3, streets: [0, 1, 2], desc: '次に開く場札を誰にも見せずに捨て、1枚先へ進める' },
    boardSwap: { id: 'boardSwap', name: '場札チェンジ', cost: 4, streets: [1, 2], target: 'board', desc: '開いている場札1枚を、山札の新しいカードに替える' },
    shift: { id: 'shift', name: 'ボーナス変更', cost: 4, streets: [0, 1, 2, 3], desc: 'ボーナスカードを引き直す。全員のボーナス役の条件が変わる' },
    pickRank: { id: 'pickRank', name: 'ボーナス指定', cost: 5, streets: [0, 1, 2], target: 'own', desc: 'ボーナスカードを、自分の手札1枚と同じ数字のカードに変える' },
    pickSuit: { id: 'pickSuit', name: 'スート指定', cost: 4, streets: [0, 1, 2], target: 'own', desc: 'ボーナスカードを、自分の手札1枚と同じスートのカードに変える' },
    ward: { id: 'ward', name: '保険', cost: 3, streets: [0, 1, 2, 3], desc: 'このハンドで降りた時、出したチップの半分が戻る' },
    hide: { id: 'hide', name: 'ポーカーフェイス', cost: 2, streets: [0, 1, 2, 3], desc: 'このハンドの間、のぞき見・公開・トレードなどの対象にならない' },
    seal: { id: 'seal', name: '封じ', cost: 2, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人は、このハンドでスキルを使えなくなる' },
    drain: { id: 'drain', name: 'エネルギー吸収', cost: 1, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人のエネルギーを2つ奪う' },
    charge: { id: 'charge', name: '充電', cost: 1, streets: [0, 1, 2, 3], desc: 'エネルギーを3つ回復する（実質+2）' },
    potUp: { id: 'potUp', name: 'ポット増額', cost: 2, streets: [0, 1, 2, 3], desc: '自分を含む残っている全員が、ビッグブラインド1回分をポットに追加で入れる' },
    oracle: { id: 'oracle', name: '勝率予報', cost: 3, streets: [0, 1, 2, 3], desc: '相手の本当の手札をもとに、今の自分の勝率（％）を教えてくれる' },
    luckyDraw: { id: 'luckyDraw', name: 'ラッキードロー', cost: 4, streets: [0, 1, 2], target: 'own', desc: '山札から2枚引き、良い方を選んだ手札1枚と自動で入れ替える' },
    pairUp: { id: 'pairUp', name: 'ペアメイク', cost: 6, streets: [0], target: 'own', desc: '選んだ手札1枚を、もう1枚と同じ数字に変えてペアにする（最初の手番だけ）' },
    suitUp: { id: 'suitUp', name: 'スートそろえ', cost: 4, streets: [0, 1], target: 'own', desc: '選んだ手札1枚を、もう1枚と同じスートのカードに変える' },
    reroll: { id: 'reroll', name: '山札シャッフル', cost: 2, streets: [0, 1, 2], desc: 'まだ開いていない場札を混ぜ直す。誰かの先読みも無効になる' },
    steal: { id: 'steal', name: 'チップ強奪', cost: 4, streets: [0, 1, 2, 3], target: 'opponent', desc: '相手1人の手持ちチップから、ビッグブラインド1回分を奪う' },
    jackpot: { id: 'jackpot', name: 'ボーナス倍増', cost: 3, streets: [0, 1, 2, 3], desc: 'このハンドをボーナス役で勝つと、他の全員からビッグブラインド2回分ずつもらえる' },
    counter: { id: 'counter', name: 'カウンター', cost: 2, streets: [0, 1, 2, 3], desc: '次に自分を狙った相手のスキルを1回無効にし、相手のエネルギーも1つ減らす' },
    combo: { id: 'combo', name: 'スキル連打', cost: 3, streets: [0, 1, 2, 3], desc: 'このハンドで、もう1つの装備スキルも続けて使えるようになる' },
    comeback: { id: 'comeback', name: '逆転のチャンス', cost: 1, streets: [0], desc: 'チップが最下位の時だけ使える。手札2枚を引き直し、エネルギーを満タンにする' },
  };
  const SIGIL_CATS = [
    ['look', '見る', ['peek', 'deepPeek', 'xray', 'expose', 'foresight', 'deepSight', 'oracle']],
    ['card', '手札・場札', ['redraw', 'double', 'luckyDraw', 'pairUp', 'suitUp', 'trade', 'boardSwap', 'burn', 'reroll', 'comeback']],
    ['bonus', 'ボーナス', ['shift', 'pickRank', 'pickSuit', 'jackpot']],
    ['guard', '守り・妨害', ['ward', 'hide', 'counter', 'seal', 'drain', 'steal']],
    ['boost', '強化', ['charge', 'combo', 'potUp']],
  ];
  const BEGINNER_SIGILS = ['oracle', 'peek', 'redraw', 'ward', 'luckyDraw'];
  // 相手を対象にするスキルのうち、ポーカーフェイス中の相手には効かないもの
  const HIDE_BLOCKS = ['peek', 'deepPeek', 'xray', 'expose', 'trade', 'seal', 'drain', 'steal'];

  const CHARACTERS = {
    lumi: { id: 'lumi', name: 'ルミ', title: 'エネルギー型', color: '#ffb35c', shape: 'sun', passive: '開始エネルギー+1、最大エネルギー6' },
    crow: { id: 'crow', name: 'クロウ', title: 'のぞき見型', color: '#9b8cff', shape: 'moon', passive: 'のぞき見・じっくり見るのコスト-1', discount: ['peek', 'deepPeek'] },
    nagi: { id: 'nagi', name: 'ナギ', title: '先読み型', color: '#3fd0c0', shape: 'wave', passive: '先読み・3枚先読み・カード交換のコスト-1', discount: ['foresight', 'deepSight', 'redraw'] },
    veil: { id: 'veil', name: 'ヴェイル', title: 'ボーナス型', color: '#ff5d73', shape: 'ring', passive: 'ボーナス役で勝つとエネルギー+2' },
    mika: { id: 'mika', name: 'ミカ', title: '交換型', color: '#7ee081', shape: 'swap', passive: 'ダブル交換・手札トレード・場札チェンジのコスト-1', discount: ['double', 'trade', 'boardSwap'] },
    ren: { id: 'ren', name: 'レン', title: 'スキャン型', color: '#6fb6ff', shape: 'eye', passive: '全員スキャン・公開させるのコスト-1', discount: ['xray', 'expose'] },
    sora: { id: 'sora', name: 'ソラ', title: '充電型', color: '#ffe066', shape: 'bolt', passive: '毎ハンドのエネルギー回復+1' },
    kaito: { id: 'kaito', name: 'カイト', title: '守り型', color: '#c9a27a', shape: 'shield', passive: '保険で戻るチップが半分→4分の3に増える' },
    yuzu: { id: 'yuzu', name: 'ユズ', title: '妨害型', color: '#ff8fd0', shape: 'cross', passive: '封じ・エネルギー吸収・ポーカーフェイスのコスト-1', discount: ['seal', 'drain', 'hide'] },
    rio: { id: 'rio', name: 'リオ', title: 'ボーナス操作型', color: '#ff9f43', shape: 'star', passive: 'ボーナス変更・ボーナス指定・スート指定のコスト-1', discount: ['shift', 'pickRank', 'pickSuit'] },
  };

  function sigilCost(charId, sigilId, rules) {
    let c = SIGILS[sigilId].cost;
    const ch = CHARACTERS[charId];
    if (ch && ch.discount && ch.discount.includes(sigilId)) c -= 1;
    if (rules && rules.sigilCostMod) c += rules.sigilCostMod;
    return Math.max(1, c);
  }
  const energyCap = (p, rules) => (rules.energyCap || 5) + (p.char === 'lumi' ? 1 : 0);

  const BLINDS = [[10, 20], [15, 30], [25, 50], [40, 80], [60, 120], [100, 200], [150, 300],
    [250, 500], [400, 800], [600, 1200], [1000, 2000], [1500, 3000], [2500, 5000]];

  const DEFAULT_RULES = {
    startChips: 1000, blindEvery: 6, maxHands: 0, energyStart: 1, energyRegen: 1, energyCap: 5,
    noSigils: false, eclipseSuit: null, sigilCostMod: 0,
  };

  function shuffle(a, rand) {
    for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  class Match {
    constructor(opts) {
      this.rand = opts.rand;
      this.ev = [];
      if (opts.state) { this.s = opts.state; return; }
      const rules = Object.assign({}, DEFAULT_RULES, opts.rules || {});
      this.s = {
        rules, handNo: 0, dealer: -1, street: -1, board: [], eclipse: null, deck: [],
        toAct: -1, currentBet: 0, minRaise: 0, sb: 0, bb: 0, phase: 'idle', nonce: 0,
        lastResult: null, standings: null, elimOrder: [], showdown: false,
        players: opts.players.map((p) => {
          const o = p.overrides || {};
          return {
            id: p.id, name: p.name, char: CHARACTERS[p.char] ? p.char : 'lumi',
            cos: { frame: String((p.cos && p.cos.frame) || 'none').slice(0, 16), name: String((p.cos && p.cos.name) || 'white').slice(0, 16), back: String((p.cos && p.cos.back) || 'corona').slice(0, 16) },
            sigils: (p.sigils || []).filter((x) => SIGILS[x]).slice(0, o.sigilSlots || 2),
            isCpu: !!p.isCpu, level: p.level || 1,
            chips: o.chips || rules.startChips,
            energy: (o.energyStart != null ? o.energyStart : rules.energyStart) + (p.char === 'lumi' ? 1 : 0),
            regen: o.energyRegen != null ? o.energyRegen : rules.energyRegen,
            hole: [], bet: 0, contrib: 0, folded: false, allIn: false, acted: false, out: false,
            usedSigil: false, ward: false, peeks: {}, foresight: null, lastAction: '', leaving: false,
            stats: { handsPlayed: 0, handsWon: 0, catWins: {}, sigilsUsed: 0, biggestPot: 0, wardSaved: 0, peeks: 0 },
          };
        }),
      };
    }

    get players() { return this.s.players; }
    idxOf(id) { return this.s.players.findIndex((p) => p.id === id); }
    emit(e) { this.ev.push(e); }
    drain() { const e = this.ev; this.ev = []; return e; }
    _draw() { return this.s.deck.pop(); }
    _nextActive(i) {
      const n = this.players.length;
      for (let k = 1; k <= n; k++) { const j = (i + k + n) % n; if (!this.players[j].out) return j; }
      return -1;
    }
    _needsAct(p) { return !p.folded && !p.out && !p.allIn && (!p.acted || p.bet < this.s.currentBet); }
    _findNext(from) {
      const n = this.players.length;
      for (let k = 1; k <= n; k++) { const j = (from + k) % n; if (this._needsAct(this.players[j])) return j; }
      return -1;
    }
    _ableCount() { return this.players.filter((p) => !p.folded && !p.out && !p.allIn).length; }
    _liveCount() { return this.players.filter((p) => !p.folded && !p.out).length; }

    start() { this.s.dealer = this.rand(this.players.length) - 1; this.startHand(); }

    startHand() {
      const s = this.s, R = s.rules;
      s.handNo++; s.phase = 'play'; s.showdown = false; s.lastResult = null; s.board = []; s.revealed = {};
      const lvl = Math.min(Math.floor((s.handNo - 1) / R.blindEvery), BLINDS.length - 1);
      s.sb = BLINDS[lvl][0]; s.bb = BLINDS[lvl][1];
      s.dealer = this._nextActive(s.dealer);
      for (const p of this.players) {
        Object.assign(p, { hole: [], bet: 0, contrib: 0, folded: p.out, allIn: false, acted: false,
          usedSigil: false, ward: false, peeks: {}, foresight: null, lastAction: '', sealed: false, hidden: false, jackpot: false, counter: false, comboUsed: false });
        if (!p.out) {
          if (s.handNo > 1) p.energy = Math.min(energyCap(p, R), p.energy + p.regen + (p.char === 'sora' ? 1 : 0));
          p.stats.handsPlayed++;
        }
      }
      s.deck = shuffle([...Array(52).keys()], this.rand);
      if (R.eclipseSuit != null) {
        const cand = s.deck.filter((c) => suitOf(c) === R.eclipseSuit);
        s.eclipse = cand[this.rand(cand.length)];
        s.deck.splice(s.deck.indexOf(s.eclipse), 1);
      } else s.eclipse = this._draw();
      const active = this.players.map((p, i) => i).filter((i) => !this.players[i].out);
      for (let r = 0; r < 2; r++) {
        let i = s.dealer;
        for (let k = 0; k < active.length; k++) { i = this._nextActive(i); this.players[i].hole.push(this._draw()); }
      }
      let sbI, bbI;
      if (active.length === 2) { sbI = s.dealer; bbI = this._nextActive(s.dealer); }
      else { sbI = this._nextActive(s.dealer); bbI = this._nextActive(sbI); }
      this._put(this.players[sbI], Math.min(s.sb, this.players[sbI].chips));
      this._put(this.players[bbI], Math.min(s.bb, this.players[bbI].chips));
      this.players[sbI].lastAction = 'SB'; this.players[bbI].lastAction = 'BB';
      s.currentBet = s.bb; s.minRaise = s.bb; s.street = 0; s.toAct = bbI;
      s.nonce++;
      this.emit({ t: 'handStart', handNo: s.handNo, dealer: s.dealer, sb: s.sb, bb: s.bb, eclipse: s.eclipse });
      this._advance(true);
    }

    _put(p, amt) {
      p.chips -= amt; p.bet += amt; p.contrib += amt;
      if (p.chips === 0) p.allIn = true;
    }

    legal(pid) {
      const s = this.s, i = this.idxOf(pid), p = this.players[i];
      if (s.phase !== 'play' || i !== s.toAct) return null;
      const toCall = Math.min(s.currentBet - p.bet, p.chips);
      const max = p.bet + p.chips;
      const canRaise = p.chips > s.currentBet - p.bet;
      return {
        fold: true, check: toCall === 0, call: toCall,
        raise: canRaise ? { min: Math.min(s.currentBet + s.minRaise, max), max } : null,
        pot: this.pot(),
      };
    }

    pot() { return this.players.reduce((a, p) => a + p.contrib, 0); }

    act(pid, a) {
      const s = this.s, i = this.idxOf(pid);
      if (s.phase !== 'play') throw new Error('ハンド進行中ではありません');
      if (i !== s.toAct) throw new Error('あなたの手番ではありません');
      const p = this.players[i];
      const toCall = s.currentBet - p.bet;
      let type = a.type;
      if (type === 'allin') type = p.bet + p.chips > s.currentBet ? 'raise' : 'call';
      if (type === 'call' && toCall <= 0) type = 'check';
      let label = '';
      if (type === 'fold') {
        p.folded = true; label = 'フォールド';
        if (p.ward && p.contrib > 0) {
          const back = Math.floor(p.contrib * (p.char === 'kaito' ? 0.75 : 0.5));
          p.contrib -= back; p.chips += back; p.stats.wardSaved += back;
          this.emit({ t: 'ward', pid, amount: back });
        }
      } else if (type === 'check') {
        if (toCall > 0) throw new Error('チェックできません');
        label = 'チェック';
      } else if (type === 'call') {
        const amt = Math.min(toCall, p.chips);
        this._put(p, amt); label = p.allIn ? 'オールイン' : 'コール';
      } else if (type === 'raise') {
        const max = p.bet + p.chips;
        let to = Math.floor(a.type === 'allin' ? max : Number(a.amount));
        if (!Number.isFinite(to)) throw new Error('金額が不正です');
        to = Math.min(to, max);
        if (to <= s.currentBet) throw new Error('レイズ額が足りません');
        if (to < s.currentBet + s.minRaise && to < max) throw new Error('最低レイズ額に届いていません');
        const inc = to - s.currentBet;
        this._put(p, to - p.bet);
        if (inc >= s.minRaise) {
          s.minRaise = inc;
          for (const q of this.players) if (q !== p) q.acted = false;
        }
        s.currentBet = to;
        label = p.allIn ? 'オールイン' : (s.currentBet === inc ? 'ベット' : 'レイズ');
      } else throw new Error('不明なアクション');
      p.acted = true; p.lastAction = label;
      s.nonce++;
      this.emit({ t: 'action', pid, action: type, label, amount: p.bet, pot: this.pot() });
      this._advance(false);
    }

    useSigil(pid, sigilId, params) {
      params = params || {};
      const s = this.s, i = this.idxOf(pid), p = this.players[i], R = s.rules;
      if (s.phase !== 'play' || i !== s.toAct) throw new Error('自分の手番にだけ使えます');
      if (R.noSigils) throw new Error('このルールではスキルを使えません');
      if (p.sealed) throw new Error('このハンドはスキルを封じられています');
      if (p.usedSigil) throw new Error('スキルは1ハンドに1回までです');
      if (sigilId === 'combo' && p.comboUsed) throw new Error('スキル連打はもう使いました');
      if (sigilId === 'comeback' && !this._isLowest(p)) throw new Error('チップが最下位の時だけ使えます');
      if (!p.sigils.includes(sigilId)) throw new Error('そのスキルを装備していません');
      const def = SIGILS[sigilId];
      if (!def.streets.includes(s.street)) throw new Error('今は使えません');
      const cost = sigilCost(p.char, sigilId, R);
      if (p.energy < cost) throw new Error('エネルギーが足りません');
      const pub = { t: 'sigil', pid, sigil: sigilId };
      const card = Number.isInteger(params.card) ? params.card : 0;
      const ownIdx = card === 1 ? 1 : 0;
      // 相手を選ぶスキルの共通チェック
      let t = null;
      if (def.target === 'opponent' || def.target === 'opponentOwn') {
        const ti = this.idxOf(params.target);
        t = this.players[ti];
        if (!t || ti === i || t.folded || t.out) throw new Error('対象が不正です');
        if (t.hidden && HIDE_BLOCKS.includes(sigilId)) throw new Error('その相手はポーカーフェイス中です');
        pub.target = t.id;
        if (t.counter && HIDE_BLOCKS.includes(sigilId)) { // カウンター発動：スキルは不発、使った側のエネルギーも減る
          t.counter = false;
          p.energy = Math.max(0, p.energy - cost - 1);
          p.usedSigil = true; p.stats.sigilsUsed++; s.nonce++;
          pub.countered = true;
          this.emit(pub);
          return;
        }
      }
      const forget = (cards) => { // 動いたカードの「見えている情報」を消す
        for (const q of this.players) for (const k of Object.keys(q.peeks)) q.peeks[k] = q.peeks[k].filter((c) => !cards.includes(c));
        for (const k of Object.keys(s.revealed)) s.revealed[k] = s.revealed[k].filter((c) => !cards.includes(c));
      };
      const peekOne = (tg) => {
        const known = p.peeks[tg.id] || [];
        const unseen = tg.hole.filter((c) => !known.includes(c));
        if (!unseen.length) return false;
        const c = unseen[this.rand(unseen.length)];
        p.peeks[tg.id] = known.concat([c]); p.stats.peeks++;
        this.emit({ t: 'peekResult', to: pid, target: tg.id, card: c });
        return true;
      };
      const pickInto = (k, pred) => {
        const cand = s.deck.filter(pred);
        if (!cand.length) throw new Error('条件に合うカードが山札に残っていません');
        const c = cand[this.rand(cand.length)];
        s.deck.splice(s.deck.indexOf(c), 1);
        const old = p.hole[k]; p.hole[k] = c; forget([old]);
        this.emit({ t: 'redrawResult', to: pid, index: k, old, card: c });
      };
      const pickBonus = (pred) => {
        const cand = s.deck.filter(pred);
        if (!cand.length) throw new Error('条件に合うカードが山札に残っていません');
        const c = cand[this.rand(cand.length)];
        s.deck.splice(s.deck.indexOf(c), 1);
        s.eclipse = c; pub.eclipse = c;
      };
      switch (sigilId) {
        case 'peek': if (!peekOne(t)) throw new Error('もう全部見えています'); break;
        case 'deepPeek': { let n = 0; while (peekOne(t)) n++; if (!n) throw new Error('もう全部見えています'); break; }
        case 'xray': {
          const opp = this.players.filter((q, k) => k !== i && !q.folded && !q.out && !q.hidden);
          let n = 0; for (const q of opp) if (peekOne(q)) n++;
          if (!n) throw new Error('見られる相手がいません');
          break;
        }
        case 'expose': {
          const shown = s.revealed[t.id] || [];
          const rest = t.hole.filter((c) => !shown.includes(c));
          if (!rest.length) throw new Error('もう全部表になっています');
          const c = rest[this.rand(rest.length)];
          s.revealed[t.id] = shown.concat([c]); pub.card = c;
          break;
        }
        case 'redraw': {
          const old = p.hole[ownIdx];
          p.hole[ownIdx] = this._draw(); forget([old]);
          this.emit({ t: 'redrawResult', to: pid, index: ownIdx, old, card: p.hole[ownIdx] });
          break;
        }
        case 'double': {
          const old = p.hole.slice();
          p.hole = [this._draw(), this._draw()]; forget(old);
          this.emit({ t: 'handResult', to: pid, old, cards: p.hole.slice() });
          break;
        }
        case 'trade': {
          const k = this.rand(t.hole.length);
          const mine = p.hole[ownIdx], theirs = t.hole[k];
          p.hole[ownIdx] = theirs; t.hole[k] = mine; forget([mine, theirs]);
          this.emit({ t: 'tradeResult', to: pid, target: t.id, gave: mine, got: theirs });
          this.emit({ t: 'tradedAway', to: t.id, by: pid, lost: theirs, got: mine });
          break;
        }
        case 'foresight': p.foresight = s.deck[s.deck.length - 1]; this.emit({ t: 'foresightResult', to: pid, card: p.foresight }); break;
        case 'deepSight': {
          const cards = s.deck.slice(-3).reverse();
          p.foresight = cards[0];
          this.emit({ t: 'deepSightResult', to: pid, cards });
          break;
        }
        case 'burn':
          this._draw();
          for (const q of this.players) if (q.foresight != null) q.foresight = -1; // 見た札は消えた
          break;
        case 'boardSwap': {
          if (!(card >= 0 && card < s.board.length)) throw new Error('場札を選んでください');
          const old = s.board[card];
          s.board[card] = this._draw();
          for (const q of this.players) if (q.foresight != null) q.foresight = -1;
          pub.index = card; pub.old = old; pub.card = s.board[card];
          break;
        }
        case 'shift': s.eclipse = this._draw(); pub.eclipse = s.eclipse; break;
        case 'pickRank': pickBonus((c) => rankOf(c) === rankOf(p.hole[ownIdx])); break;
        case 'pickSuit': pickBonus((c) => suitOf(c) === suitOf(p.hole[ownIdx])); break;
        case 'ward': p.ward = true; break;
        case 'hide': p.hidden = true; break;
        case 'seal': t.sealed = true; break;
        case 'drain': {
          const n = Math.min(2, t.energy);
          t.energy -= n; p.energy = Math.min(energyCap(p, R) + cost, p.energy + n); pub.amount = n;
          break;
        }
        case 'charge': p.energy = Math.min(energyCap(p, R) + cost, p.energy + 3); break;
        case 'potUp': {
          let total = 0;
          for (const q of this.players) {
            if (q.folded || q.out || q.allIn) continue;
            const a = Math.min(s.bb, q.chips);
            q.chips -= a; q.contrib += a; total += a;
            if (q.chips === 0) q.allIn = true;
          }
          pub.amount = total;
          break;
        }
        case 'oracle': {
          const pct = this._trueEquity(i, 400);
          pub.done = true;
          this.emit({ t: 'oracleResult', to: pid, pct });
          break;
        }
        case 'luckyDraw': {
          const old = p.hole[ownIdx];
          const a = this._draw(), b = this._draw();
          const val = (c) => { const h = p.hole.slice(); h[ownIdx] = c; return this._handValue(h); };
          const kept = val(a) >= val(b) ? a : b;
          p.hole[ownIdx] = kept; forget([old]);
          this.emit({ t: 'luckyResult', to: pid, old, drawn: [a, b], kept });
          break;
        }
        case 'pairUp': pickInto(ownIdx, (c) => rankOf(c) === rankOf(p.hole[1 - ownIdx])); break;
        case 'suitUp': pickInto(ownIdx, (c) => suitOf(c) === suitOf(p.hole[1 - ownIdx])); break;
        case 'reroll':
          shuffle(s.deck, this.rand);
          for (const q of this.players) if (q.foresight != null) q.foresight = -1;
          break;
        case 'steal': {
          const n = Math.min(s.bb, t.chips);
          if (n <= 0) throw new Error('その相手はチップを持っていません');
          t.chips -= n; p.chips += n; pub.amount = n;
          if (t.chips === 0) { t.allIn = true; t.acted = true; }
          break;
        }
        case 'jackpot': p.jackpot = true; break;
        case 'counter': p.counter = true; break;
        case 'combo': break;
        case 'comeback': {
          const old = p.hole.slice();
          p.hole = [this._draw(), this._draw()]; forget(old);
          this.emit({ t: 'handResult', to: pid, old, cards: p.hole.slice() });
          break;
        }
        default: throw new Error('不明なスキル');
      }
      p.energy = Math.max(0, Math.min(energyCap(p, R), p.energy - cost));
      if (sigilId === 'comeback') p.energy = energyCap(p, R);
      p.usedSigil = true; p.stats.sigilsUsed++;
      if (sigilId === 'combo') { p.usedSigil = false; p.comboUsed = true; }
      s.nonce++;
      this.emit(pub);
      // ポット増額で自分がオールインになった場合は手番を進める
      if (p.allIn) { p.acted = true; this._advance(false); }
    }

    _isLowest(p) {
      const alive = this.players.filter((q) => !q.out);
      const mine = p.chips + p.contrib;
      return alive.every((q) => q === p || q.chips + q.contrib >= mine);
    }
    _handValue(hole) {
      const cards = hole.concat(this.s.board);
      if (cards.length >= 5) return bestScore(cards, this.s.eclipse).score;
      const h = partialHand(cards, this.s.eclipse);
      return h.cat * 100 + Math.max(...hole.map(rankOf));
    }
    // 相手の実際の手札を使った勝率（サーバー側で計算し、本人にだけ％を伝える）
    _trueEquity(i, sims) {
      const s = this.s, me = this.players[i];
      const opps = this.players.filter((q, k) => k !== i && !q.folded && !q.out);
      const known = new Set(s.board.concat(me.hole, s.eclipse != null ? [s.eclipse] : []));
      opps.forEach((q) => q.hole.forEach((c) => known.add(c)));
      const rest = []; for (let c = 0; c < 52; c++) if (!known.has(c)) rest.push(c);
      const need = 5 - s.board.length;
      let win = 0;
      for (let n = 0; n < sims; n++) {
        for (let k = 0; k < need; k++) { const j = k + this.rand(rest.length - k); const t = rest[k]; rest[k] = rest[j]; rest[j] = t; }
        const board = s.board.concat(rest.slice(0, need));
        const mine = bestScore(me.hole.concat(board), s.eclipse).score;
        let best = 0, ties = 0, lose = false;
        for (const q of opps) {
          const sc = bestScore(q.hole.concat(board), s.eclipse).score;
          if (sc > mine) { lose = true; break; }
          if (sc === mine) ties++;
          best = Math.max(best, sc);
        }
        if (!lose) win += 1 / (ties + 1);
      }
      return Math.round((win / sims) * 100);
    }

    // 退出・切断が確定したプレイヤー
    forfeit(pid) {
      const i = this.idxOf(pid), p = this.players[i];
      if (!p || p.out) return;
      p.leaving = true;
      if (this.s.phase === 'play' && this.s.toAct === i) this.act(pid, { type: 'fold' });
      else if (this.s.phase === 'play' && !p.folded) {
        p.folded = true; p.lastAction = '退出'; this.s.nonce++;
        if (this._liveCount() <= 1) this._settle(false);
      }
      else if (this.s.phase !== 'play') { p.out = true; this._checkMatchOver(); }
    }

    _advance(fromStart) {
      const s = this.s;
      if (this._liveCount() <= 1) return this._settle(false);
      const from = s.toAct;
      const nx = this._findNext(from);
      if (nx !== -1 && !(this._ableCount() === 1 && this.players[nx].bet >= s.currentBet && !fromStart)) {
        s.toAct = nx;
        this.emit({ t: 'turn', pid: this.players[nx].id });
        return;
      }
      // ストリート終了
      while (true) {
        if (s.street === 3) return this._settle(true);
        this._nextStreet();
        if (this._ableCount() <= 1) continue; // 全員オールイン → 自動で最後まで開く
        const n = this._findNext(s.dealer);
        if (n === -1) continue;
        s.toAct = n;
        this.emit({ t: 'turn', pid: this.players[n].id });
        return;
      }
    }

    _nextStreet() {
      const s = this.s;
      s.street++;
      for (const p of this.players) { p.bet = 0; p.acted = false; p.foresight = null; if (!p.folded) p.lastAction = ''; }
      s.currentBet = 0; s.minRaise = s.bb;
      const n = s.street === 1 ? 3 : 1;
      const cards = [];
      for (let k = 0; k < n; k++) cards.push(this._draw());
      s.board.push(...cards);
      s.toAct = -1; s.nonce++;
      this.emit({ t: 'street', street: s.street, cards });
    }

    _settle(showdown) {
      const s = this.s, P = this.players;
      s.toAct = -1; s.showdown = showdown;
      // コールされなかった分を返す
      const order = P.map((p, i) => i).sort((a, b) => P[b].contrib - P[a].contrib);
      if (order.length > 1 && P[order[0]].contrib > P[order[1]].contrib) {
        const back = P[order[0]].contrib - P[order[1]].contrib;
        P[order[0]].contrib -= back; P[order[0]].chips += back;
      }
      const hands = {};
      if (showdown) {
        for (const p of P) if (!p.folded && !p.out) {
          const h = bestHand(p.hole.concat(s.board), s.eclipse);
          hands[p.id] = { cat: h.cat, name: handName(h), cards: h.cards, score: h.score, hole: p.hole.slice() };
        }
      }
      // サイドポット計算
      const rem = P.map((p) => p.contrib);
      const pots = [];
      while (true) {
        const elig = P.map((p, i) => i).filter((i) => !P[i].folded && !P[i].out && rem[i] > 0);
        if (!elig.length) break;
        const m = Math.min(...elig.map((i) => rem[i]));
        let amt = 0;
        for (let i = 0; i < P.length; i++) { const t = Math.min(rem[i], m); amt += t; rem[i] -= t; }
        pots.push({ amount: amt, elig });
      }
      const left = rem.reduce((a, b) => a + b, 0);
      if (left > 0 && pots.length) pots[pots.length - 1].amount += left;
      const potResults = [];
      const won = {};
      for (const pot of pots) {
        let winners;
        if (!showdown) winners = pot.elig;
        else {
          const best = Math.max(...pot.elig.map((i) => hands[P[i].id].score));
          winners = pot.elig.filter((i) => hands[P[i].id].score === best);
        }
        // 端数はディーラーの左から
        winners.sort((a, b) => ((a - s.dealer - 1 + P.length) % P.length) - ((b - s.dealer - 1 + P.length) % P.length));
        const share = Math.floor(pot.amount / winners.length);
        let extra = pot.amount - share * winners.length;
        for (const w of winners) {
          const g = share + (extra > 0 ? 1 : 0); if (extra > 0) extra--;
          P[w].chips += g; won[P[w].id] = (won[P[w].id] || 0) + g;
        }
        potResults.push({ amount: pot.amount, winners: winners.map((w) => P[w].id) });
      }
      const total = pots.reduce((a, p) => a + p.amount, 0);
      for (const id of Object.keys(won)) {
        const p = P[this.idxOf(id)];
        p.stats.handsWon++;
        p.stats.biggestPot = Math.max(p.stats.biggestPot, total);
        if (showdown && hands[id]) {
          const c = hands[id].cat;
          p.stats.catWins[c] = (p.stats.catWins[c] || 0) + 1;
          if (p.char === 'veil' && ECLIPSE_CATS.includes(c)) p.energy = Math.min(energyCap(p, s.rules), p.energy + 2);
        }
      }
      for (const p of P) { p.contrib = 0; p.bet = 0; }
      const jackpots = [];
      if (showdown) {
        for (const id of Object.keys(won)) {
          const w = P[this.idxOf(id)];
          if (!w.jackpot || !hands[id] || !ECLIPSE_CATS.includes(hands[id].cat)) continue;
          let got = 0;
          for (const q of P) {
            if (q === w || q.out) continue;
            const a = Math.min(q.chips, s.bb * 2);
            q.chips -= a; w.chips += a; got += a;
          }
          if (got) { won[id] += got; jackpots.push({ pid: id, amount: got }); }
        }
      }
      s.lastResult = { showdown, pots: potResults, hands, won, total, jackpots };
      s.phase = 'handOver'; s.nonce++;
      this.emit({ t: 'handEnd', result: s.lastResult });
      for (const p of P) {
        if (!p.out && (p.chips <= 0 || p.leaving)) { p.out = true; s.elimOrder.push(p.id); this.emit({ t: 'eliminated', pid: p.id }); }
      }
      this._checkMatchOver();
    }

    _checkMatchOver() {
      const s = this.s, P = this.players;
      const alive = P.filter((p) => !p.out);
      const limit = s.rules.maxHands && s.handNo >= s.rules.maxHands;
      if (alive.length > 1 && !limit) return;
      const ranked = alive.slice().sort((a, b) => b.chips - a.chips)
        .concat(s.elimOrder.slice().reverse().map((id) => P[this.idxOf(id)]))
        .concat(P.filter((p) => p.out && !s.elimOrder.includes(p.id)));
      s.standings = ranked.map((p, k) => ({ id: p.id, name: p.name, place: k + 1, chips: p.chips }));
      s.phase = 'matchOver'; s.nonce++;
      this.emit({ t: 'matchEnd', standings: s.standings });
    }

    nextHand() { if (this.s.phase === 'handOver') this.startHand(); }

    // そのプレイヤーに見せてよい情報だけを返す（非公開情報はここで除去）
    viewFor(pid) {
      const s = this.s;
      const me = this.idxOf(pid);
      const reveal = s.phase !== 'play' && s.showdown;
      const players = this.players.map((p, i) => {
        let hole;
        if (i === me || (reveal && !p.folded && !p.out)) hole = p.hole.slice();
        else { const shown = (s.revealed && s.revealed[p.id]) || []; hole = p.hole.map((c) => (shown.includes(c) ? c : -1)); }
        return {
          id: p.id, name: p.name, char: p.char, isCpu: p.isCpu, level: p.level, cos: p.cos || { frame: 'none', name: 'white' },
          chips: p.chips, energy: p.energy, energyCap: energyCap(p, s.rules), bet: p.bet, contrib: p.contrib,
          folded: p.folded, allIn: p.allIn, out: p.out, lastAction: p.lastAction, ward: p.ward,
          usedSigil: p.usedSigil, sigilCount: p.sigils.length, hole, sealed: !!p.sealed, hidden: !!p.hidden, jackpot: !!p.jackpot, counter: !!p.counter,
        };
      });
      const v = {
        handNo: s.handNo, street: s.street, phase: s.phase, board: s.board.slice(), eclipse: s.eclipse,
        pot: this.pot(), currentBet: s.currentBet, sb: s.sb, bb: s.bb, dealer: s.dealer,
        toAct: s.toAct, toActId: s.toAct >= 0 ? this.players[s.toAct].id : null, me, players,
        nonce: s.nonce, rules: { noSigils: !!s.rules.noSigils, maxHands: s.rules.maxHands, blindEvery: s.rules.blindEvery },
        lastResult: s.lastResult, standings: s.standings,
      };
      if (me >= 0) {
        const p = this.players[me];
        v.legal = this.legal(pid);
        v.peeks = p.peeks;
        v.foresight = p.foresight;
        v.sigils = p.sigils.map((id) => {
          const cost = sigilCost(p.char, id, s.rules);
          const ok = s.phase === 'play' && s.toAct === me && !p.usedSigil && !p.sealed && !s.rules.noSigils &&
            !(id === 'combo' && p.comboUsed) && !(id === 'comeback' && !this._isLowest(p)) &&
            p.energy >= cost && SIGILS[id].streets.includes(s.street);
          return { id, name: SIGILS[id].name, cost, usable: ok, target: SIGILS[id].target || null };
        });
        v.stats = p.stats;
      }
      return v;
    }
  }

  return {
    Match, bestHand, bestScore, eval5, handName, partialHand, cardStr, rankOf, suitOf, shuffle,
    CAT, CAT_NAME, CAT_DESC, ECLIPSE_CATS, SIGILS, CHARACTERS, BLINDS, DEFAULT_RULES,
    RANK_LABEL, SUIT_SYM, sigilCost, HIDE_BLOCKS, SIGIL_CATS, BEGINNER_SIGILS,
  };
});

};
__mods["ai.js"] = function (module, exports, require) {
/* ECLIPSE HOLD'EM — CPU思考（モンテカルロで勝率を見積もり、ポットオッズで判断） */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else root.EclipseAI = factory(root.EclipseEngine);
})(typeof self !== 'undefined' ? self : this, function (E) {
  'use strict';

  const LEVELS = {
    easy: { sims: 90, noise: 0.16, bluff: 0.05, aggression: 0.7, sigilRate: 0.35, callBias: 0.06 },
    normal: { sims: 180, noise: 0.08, bluff: 0.09, aggression: 1.0, sigilRate: 0.6, callBias: 0.02 },
    hard: { sims: 320, noise: 0.03, bluff: 0.13, aggression: 1.2, sigilRate: 0.85, callBias: 0 },
  };

  function equity(hole, board, eclipse, nOpp, dead, sims) {
    const known = new Set(hole.concat(board, dead || []));
    if (eclipse != null) known.add(eclipse);
    const rest = [];
    for (let c = 0; c < 52; c++) if (!known.has(c)) rest.push(c);
    const need = nOpp * 2 + (5 - board.length);
    let win = 0;
    for (let s = 0; s < sims; s++) {
      for (let i = 0; i < need; i++) {
        const j = i + Math.floor(Math.random() * (rest.length - i));
        const t = rest[i]; rest[i] = rest[j]; rest[j] = t;
      }
      const full = board.concat(rest.slice(nOpp * 2, need));
      const mine = E.bestScore(hole.concat(full), eclipse).score;
      let best = 0, ties = 0, lose = false;
      for (let o = 0; o < nOpp; o++) {
        const sc = E.bestScore([rest[o * 2], rest[o * 2 + 1]].concat(full), eclipse).score;
        if (sc > mine) { lose = true; break; }
        if (sc === mine) ties++;
        best = Math.max(best, sc);
      }
      if (!lose) win += 1 / (ties + 1);
    }
    return win / sims;
  }

  function chooseSigil(v, level) {
    const L = LEVELS[level] || LEVELS.normal;
    if (!v.sigils || Math.random() > L.sigilRate) return null;
    const me = v.players[v.me];
    const usable = v.sigils.filter((s) => s.usable);
    if (!usable.length) return null;
    const has = (id) => usable.find((s) => s.id === id);
    const [a, b] = me.hole;
    const ra = E.rankOf(a), rb = E.rankOf(b);
    const toCall = v.legal ? v.legal.call : 0;
    const opps = v.players.filter((p, i) => i !== v.me && !p.folded && !p.out);
    const visible = opps.filter((p) => !p.hidden);
    const bettor = visible.slice().sort((x, y) => y.bet - x.bet)[0];
    const richE = opps.slice().sort((x, y) => y.energy - x.energy)[0];
    const lowIdx = ra < rb ? 0 : 1, highIdx = 1 - lowIdx;
    const r = Math.random();
    if (has('comeback')) return { id: 'comeback' };
    if (has('combo') && me.energy >= 5 && r < 0.5) return { id: 'combo' };
    if (has('double') && ra !== rb && Math.max(ra, rb) <= 6) return { id: 'double' };
    if (has('pairUp') && ra !== rb && Math.max(ra, rb) >= 8) return { id: 'pairUp', params: { card: lowIdx } };
    if (has('luckyDraw') && ra !== rb && Math.min(ra, rb) <= 7 && r < 0.6) return { id: 'luckyDraw', params: { card: lowIdx } };
    if (has('suitUp') && E.suitOf(a) !== E.suitOf(b) && Math.min(ra, rb) >= 7 && r < 0.5) return { id: 'suitUp', params: { card: lowIdx } };
    if (has('jackpot') && (E.rankOf(v.eclipse) === ra || E.rankOf(v.eclipse) === rb || E.suitOf(v.eclipse) === E.suitOf(a))) return { id: 'jackpot' };
    if (has('oracle') && toCall > v.bb && r < 0.6) return { id: 'oracle' };
    if (has('steal') && bettor && bettor.chips > v.bb && r < 0.4) return { id: 'steal', params: { target: bettor.id } };
    if (has('counter') && r < 0.2) return { id: 'counter' };
    if (has('reroll') && v.foresight == null && r < 0.1) return { id: 'reroll' };
    if (has('redraw') && v.street <= 1 && ra !== rb && Math.min(ra, rb) <= 6 && Math.abs(ra - rb) > 2) return { id: 'redraw', params: { card: lowIdx } };
    if (has('pickRank') && ra !== rb && Math.max(ra, rb) >= 9 && r < 0.5) return { id: 'pickRank', params: { card: highIdx } };
    if (has('pickSuit') && E.suitOf(a) === E.suitOf(b) && r < 0.6) return { id: 'pickSuit', params: { card: 0 } };
    if (toCall > v.pot * 0.25 && bettor) {
      if (has('deepPeek')) return { id: 'deepPeek', params: { target: bettor.id } };
      if (has('peek') && !(v.peeks[bettor.id] && v.peeks[bettor.id].length >= 2)) return { id: 'peek', params: { target: bettor.id } };
      if (has('expose') && !bettor.hole.every((c) => c >= 0)) return { id: 'expose', params: { target: bettor.id } };
      if (has('ward') && r < 0.5) return { id: 'ward' };
      if (has('seal') && r < 0.4) return { id: 'seal', params: { target: bettor.id } };
    }
    if (has('xray') && visible.length >= 2 && r < 0.5) return { id: 'xray' };
    if (has('charge') && me.energy <= 1) return { id: 'charge' };
    if (has('drain') && richE && richE.energy >= 2 && !richE.hidden && r < 0.5) return { id: 'drain', params: { target: richE.id } };
    if (has('hide') && r < 0.2) return { id: 'hide' };
    if (has('trade') && visible.length && ra !== rb && Math.min(ra, rb) <= 4 && r < 0.4) return { id: 'trade', params: { target: visible[Math.floor(Math.random() * visible.length)].id, card: lowIdx } };
    if (has('foresight') && (v.street === 1 || v.street === 2) && r < 0.5) return { id: 'foresight' };
    if (has('deepSight') && v.street <= 1 && r < 0.4) return { id: 'deepSight' };
    if (has('potUp') && (ra === rb || Math.min(ra, rb) >= 9) && r < 0.5) return { id: 'potUp' };
    if (has('shift') && me.energy >= 5 && r < 0.25 && v.street < 3) {
      if (E.rankOf(v.eclipse) !== ra && E.rankOf(v.eclipse) !== rb) return { id: 'shift' };
    }
    if (has('boardSwap') && v.board.length && r < 0.15) return { id: 'boardSwap', params: { card: Math.floor(Math.random() * v.board.length) } };
    if (has('burn') && v.street >= 1 && r < 0.2) return { id: 'burn' };
    return null;
  }

  function chooseAction(v, level) {
    const L = LEVELS[level] || LEVELS.normal;
    const me = v.players[v.me];
    const lg = v.legal;
    const opps = v.players.filter((p, i) => i !== v.me && !p.folded && !p.out);
    const dead = [];
    Object.values(v.peeks || {}).forEach((cs) => dead.push(...cs));
    let eq = equity(me.hole, v.board, v.eclipse, Math.max(1, opps.length), dead, L.sims);
    eq = Math.min(1, Math.max(0, eq + (Math.random() * 2 - 1) * L.noise));
    const n = opps.length + 1;
    const fair = 1 / n;
    const pot = v.pot;
    const toCall = lg.call;
    const odds = toCall / (pot + toCall || 1);
    const strong = eq > Math.min(0.85, fair * 1.9 + 0.08);
    const good = eq > fair * 1.35;
    const sizeTo = (frac) => {
      if (!lg.raise) return null;
      const target = v.currentBet + Math.max(lg.raise.min - v.currentBet, Math.round((pot + toCall) * frac * L.aggression / v.bb) * v.bb);
      return Math.max(lg.raise.min, Math.min(lg.raise.max, target));
    };
    if (toCall === 0) {
      if ((strong || (good && Math.random() < 0.5)) && lg.raise) return { type: 'raise', amount: sizeTo(strong ? 0.75 : 0.5) };
      if (lg.raise && Math.random() < L.bluff) return { type: 'raise', amount: sizeTo(0.5) };
      return { type: 'check' };
    }
    if (strong && lg.raise && Math.random() < 0.65) {
      if (eq > 0.8 && Math.random() < 0.25) return { type: 'allin' };
      return { type: 'raise', amount: sizeTo(0.9) };
    }
    if (eq + L.callBias >= odds * 1.05 || (toCall <= v.bb && eq > fair * 0.7)) return { type: 'call' };
    if (lg.raise && Math.random() < L.bluff * 0.5 && v.street < 3) return { type: 'raise', amount: sizeTo(0.8) };
    return { type: 'fold' };
  }

  return { equity, chooseSigil, chooseAction, LEVELS };
});

};
__mods["progress.js"] = function (module, exports, require) {
/* ECLIPSE HOLD'EM — 成長・実績・図鑑（ソロはブラウザ、オンラインはサーバーで同じ計算を使う） */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else root.EclipseProgress = factory(root.EclipseEngine);
})(typeof self !== 'undefined' ? self : this, function (E) {
  'use strict';

  const ACHIEVEMENTS = [
    { id: 'first_win', name: '初勝利', desc: '試合に初めて勝つ' },
    { id: 'eclipse_pair', name: 'ボーナスペア達成', desc: 'ボーナスペアでハンドに勝つ' },
    { id: 'totality', name: 'ボーナスフラッシュ達成', desc: 'ボーナスフラッシュでハンドに勝つ' },
    { id: 'corona', name: '最強役達成', desc: 'ボーナスストレートフラッシュでハンドに勝つ' },
    { id: 'quads', name: 'フォーカード達成', desc: 'フォーカードでハンドに勝つ' },
    { id: 'full_table', name: '6人卓の王者', desc: '6人卓で優勝する' },
    { id: 'sigil_50', name: 'スキルの達人', desc: 'スキルを累計50回使う' },
    { id: 'big_pot', name: '大勝ち', desc: '3000以上のポットを獲得する' },
    { id: 'ward_500', name: '保険の達人', desc: '保険で累計500チップを取り戻す' },
    { id: 'peek_20', name: 'のぞき見名人', desc: 'のぞき見を累計20回使う' },
    { id: 'hard_win', name: '強敵撃破', desc: 'CPU「つよい」がいる試合で優勝' },
    { id: 'gauntlet', name: 'ボス全制覇', desc: 'ボス戦を全制覇' },
    { id: 'challenge_all', name: 'チャレンジ全制覇', desc: 'チャレンジをすべてクリア' },
    { id: 'online_win', name: 'オンライン初優勝', desc: 'オンライン対戦で優勝' },
    { id: 'ranked_1300', name: 'レート1300', desc: 'ランクレート1300に到達' },
    { id: 'level_10', name: 'レベル10', desc: 'レベル10に到達' },
  ];

  const CARD_BACKS = [
    { id: 'corona', name: '日食' },
    { id: 'tide', name: '波' },
    { id: 'nyx', name: '赤い月' },
    { id: 'aurora', name: 'オーロラ' },
  ];

  const xpNeed = (lvl) => 100 + 60 * (lvl - 1);
  function levelInfo(xp) {
    let l = 1, rest = xp;
    while (rest >= xpNeed(l) && l < 99) { rest -= xpNeed(l); l++; }
    return { level: l, into: rest, need: xpNeed(l) };
  }

  function newProfile(name) {
    return {
      name: name || 'プレイヤー', char: 'lumi', sigils: ['peek', 'redraw'], back: 'corona', title: '',
      cos: { frame: 'none', name: 'white', table: 'default', win: 'confetti' }, streak: 0, bestStreak: 0,
      xp: 0, level: 1,
      stats: { matches: 0, wins: 0, hands: 0, handsWon: 0, sigilsUsed: 0, wardSaved: 0, biggestPot: 0, peeks: 0 },
      collection: {}, ach: {}, gauntlet: 0, challenges: {},
    };
  }

  // デッキ（キャラクター・スキル・カード裏面）はレベルに関係なく最初から全部使える
  const unlockedChars = () => Object.keys(E.CHARACTERS);
  const unlockedSigils = () => Object.keys(E.SIGILS);
  const unlockedBacks = () => CARD_BACKS.map((b) => b.id);

  // 装備の検証（サーバー側でも必ず通す）
  function sanitizeLoadout(p, char, sigils, back) {
    const chars = unlockedChars(p), sg = unlockedSigils(p);
    const c = chars.includes(char) ? char : (chars.includes(p.char) ? p.char : 'lumi');
    let s = Array.isArray(sigils) ? sigils.filter((x, i, a) => sg.includes(x) && a.indexOf(x) === i).slice(0, 2) : [];
    const backs = unlockedBacks(p);
    return { char: c, sigils: s, back: backs.includes(back) ? back : (backs.includes(p.back) ? p.back : 'corona') };
  }

  /**
   * 試合結果を反映する。
   * sum: { place, players, stats(エンジンの統計), mode, hardCpu, online, rating }
   */
  function applyMatch(p, sum) {
    const before = p.level;
    const st = sum.stats;
    const won = sum.place === 1;
    let xp = 10 + st.handsPlayed * 2 + st.handsWon * 4 + st.sigilsUsed;
    if (won) xp += 30 * Math.max(1, sum.players - 1);
    else xp += Math.max(0, (sum.players - sum.place)) * 8;
    if (sum.bonusXp) xp += sum.bonusXp;
    p.xp += xp;
    const S = p.stats;
    S.matches++; if (won) S.wins++;
    S.hands += st.handsPlayed; S.handsWon += st.handsWon; S.sigilsUsed += st.sigilsUsed;
    S.wardSaved += st.wardSaved; S.peeks += st.peeks || 0; S.biggestPot = Math.max(S.biggestPot, st.biggestPot);
    for (const [c, n] of Object.entries(st.catWins || {})) p.collection[c] = (p.collection[c] || 0) + n;
    p.level = levelInfo(p.xp).level;
    const got = [];
    const give = (id, cond) => { if (cond && !p.ach[id]) { p.ach[id] = Date.now(); got.push(id); } };
    give('first_win', won);
    give('eclipse_pair', p.collection[E.CAT.ECLIPSE_PAIR] > 0);
    give('totality', p.collection[E.CAT.TOTALITY] > 0);
    give('corona', p.collection[E.CAT.CORONA] > 0);
    give('quads', p.collection[E.CAT.QUADS] > 0);
    give('full_table', won && sum.players >= 6);
    give('sigil_50', S.sigilsUsed >= 50);
    give('big_pot', S.biggestPot >= 3000);
    give('ward_500', S.wardSaved >= 500);
    give('peek_20', S.peeks >= 20);
    give('hard_win', won && sum.hardCpu);
    give('online_win', won && sum.online);
    give('ranked_1300', (sum.rating || 0) >= 1300);
    give('level_10', p.level >= 10);
    return { xp, levelUp: p.level > before, level: p.level, achievements: got };
  }

  // ── 着せかえ（やり込み要素）。need(p) は [今の値, 目標] を返す ──
  const cnt = (p) => Object.keys(p.collection || {}).filter((k) => p.collection[k] > 0).length;
  const bonusWins = (p) => (p.collection[3] || 0) + (p.collection[8] || 0) + (p.collection[11] || 0);
  const COSMETICS = {
    frame: [
      { id: 'none', name: 'なし' },
      { id: 'bronze', name: 'ブロンズ', req: 'レベル3', need: (p) => [p.level, 3] },
      { id: 'silver', name: 'シルバー', req: 'レベル6', need: (p) => [p.level, 6] },
      { id: 'gold', name: 'ゴールド', req: 'レベル10', need: (p) => [p.level, 10] },
      { id: 'sakura', name: 'さくら', req: 'ボーナスペアで勝つ', need: (p) => [p.collection[3] || 0, 1] },
      { id: 'flame', name: 'ほのお', req: '優勝10回', need: (p) => [p.stats.wins, 10] },
      { id: 'neon', name: 'ネオン', req: 'スキルを100回使う', need: (p) => [p.stats.sigilsUsed, 100] },
      { id: 'eclipse', name: '日食', req: 'ボーナス役で5回勝つ', need: (p) => [bonusWins(p), 5] },
      { id: 'crown', name: '王冠', req: 'ボス戦を全制覇', need: (p) => [p.gauntlet || 0, 5] },
      { id: 'galaxy', name: 'ギャラクシー', req: '実績を10個解除', need: (p) => [Object.keys(p.ach).length, 10] },
      { id: 'diamond', name: 'ダイヤ', req: 'レベル20', need: (p) => [p.level, 20] },
      { id: 'rainbow', name: 'レインボー', req: '役図鑑をコンプリート', need: (p) => [cnt(p), 12] },
    ],
    name: [
      { id: 'white', name: 'ホワイト' },
      { id: 'gold', name: 'ゴールド', req: 'レベル5', need: (p) => [p.level, 5] },
      { id: 'ruby', name: 'ルビー', req: 'ハンドに50回勝つ', need: (p) => [p.stats.handsWon, 50] },
      { id: 'sapphire', name: 'サファイア', req: 'チャレンジを3つクリア', need: (p) => [Object.keys(p.challenges || {}).length, 3] },
      { id: 'emerald', name: 'エメラルド', req: '3000以上のポットを取る', need: (p) => [p.stats.biggestPot, 3000] },
      { id: 'rainbow', name: 'レインボー', req: '3連続で優勝', need: (p) => [p.bestStreak || 0, 3] },
    ],
    table: [
      { id: 'default', name: 'ナイト' },
      { id: 'crimson', name: 'クリムゾン', req: 'レベル2', need: (p) => [p.level, 2] },
      { id: 'ocean', name: 'オーシャン', req: 'レベル4', need: (p) => [p.level, 4] },
      { id: 'forest', name: 'フォレスト', req: '20試合遊ぶ', need: (p) => [p.stats.matches, 20] },
      { id: 'royal', name: 'ロイヤル', req: '6人卓で優勝', need: (p) => [p.ach.full_table ? 1 : 0, 1] },
      { id: 'space', name: 'スペース', req: 'レベル15', need: (p) => [p.level, 15] },
    ],
    win: [
      { id: 'confetti', name: '紙吹雪' },
      { id: 'fireworks', name: '花火', req: 'レベル8', need: (p) => [p.level, 8] },
      { id: 'sakura', name: '桜吹雪', req: '優勝5回', need: (p) => [p.stats.wins, 5] },
      { id: 'coins', name: 'コインの雨', req: '5000以上のポットを取る', need: (p) => [p.stats.biggestPot, 5000] },
      { id: 'stars', name: '流れ星', req: 'チャレンジを全クリア', need: (p) => [Object.keys(p.challenges || {}).length, 6] },
    ],
  };
  const isUnlocked = (p, item) => !item.need || (() => { const [a, b] = item.need(p); return a >= b; })();
  const unlockedCos = (p) => {
    const out = [];
    for (const [kind, list] of Object.entries(COSMETICS)) for (const it of list) if (isUnlocked(p, it)) out.push(kind + ':' + it.id);
    return out;
  };
  const cosOk = (kind, id) => !!(COSMETICS[kind] && COSMETICS[kind].find((x) => x.id === id));
  // 共有できる裏面画像：小さなJPEG/PNG/WebPのdata URLだけ（CSSに埋め込むため厳密に確認）
  const BACK_IMG_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
  const backImgOk = (s) => typeof s === 'string' && s.length <= 40000 && BACK_IMG_RE.test(s);

  const achName = (id) => (ACHIEVEMENTS.find((a) => a.id === id) || {}).name || id;

  return { COSMETICS, isUnlocked, unlockedCos, cosOk, backImgOk, ACHIEVEMENTS, CARD_BACKS, levelInfo, newProfile, unlockedChars, unlockedSigils, unlockedBacks, sanitizeLoadout, applyMatch, achName };
});

};
__mods["ws.js"] = function (module, exports, require) {
// 依存パッケージなしの最小WebSocketサーバー実装（RFC 6455、テキストフレームのみ）
'use strict';
const crypto = require('crypto');
const { EventEmitter } = require('events');

const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const MAX_PAYLOAD = 64 * 1024;

class WSConn extends EventEmitter {
  constructor(socket, req) {
    super();
    this.socket = socket;
    this.ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString().split(',')[0].trim();
    this.buf = Buffer.alloc(0);
    this.frag = null;
    this.open = true;
    this.alive = true;
    socket.setNoDelay(true);
    socket.on('data', (d) => this._onData(d));
    socket.on('close', () => this._closed());
    socket.on('error', () => this._closed());
  }

  _onData(d) {
    this.buf = Buffer.concat([this.buf, d]);
    while (this.buf.length >= 2) {
      const b0 = this.buf[0], b1 = this.buf[1];
      const fin = (b0 & 0x80) !== 0, op = b0 & 0x0f, masked = (b1 & 0x80) !== 0;
      let len = b1 & 0x7f, off = 2;
      if (!masked) return this.close(1002, 'unmasked');
      if (len === 126) { if (this.buf.length < 4) return; len = this.buf.readUInt16BE(2); off = 4; }
      else if (len === 127) {
        if (this.buf.length < 10) return;
        const big = this.buf.readBigUInt64BE(2);
        if (big > BigInt(MAX_PAYLOAD)) return this.close(1009, 'too big');
        len = Number(big); off = 10;
      }
      if (len > MAX_PAYLOAD) return this.close(1009, 'too big');
      if (this.buf.length < off + 4 + len) return;
      const mask = this.buf.subarray(off, off + 4);
      const data = Buffer.from(this.buf.subarray(off + 4, off + 4 + len));
      for (let i = 0; i < data.length; i++) data[i] ^= mask[i & 3];
      this.buf = this.buf.subarray(off + 4 + len);
      if (op === 0x8) return this.close(1000);
      if (op === 0x9) { this._send(0xA, data); continue; }
      if (op === 0xA) { this.alive = true; continue; }
      if (op === 0x1 || op === 0x2) this.frag = { op, parts: [data] };
      else if (op === 0x0 && this.frag) this.frag.parts.push(data);
      else continue;
      const total = this.frag.parts.reduce((a, b) => a + b.length, 0);
      if (total > MAX_PAYLOAD) return this.close(1009, 'too big');
      if (fin) {
        const msg = Buffer.concat(this.frag.parts); const fop = this.frag.op; this.frag = null;
        if (fop === 0x1) this.emit('message', msg.toString('utf8'));
      }
    }
  }

  _send(op, payload) {
    if (!this.open) return;
    const len = payload.length;
    let head;
    if (len < 126) { head = Buffer.alloc(2); head[1] = len; }
    else if (len < 65536) { head = Buffer.alloc(4); head[1] = 126; head.writeUInt16BE(len, 2); }
    else { head = Buffer.alloc(10); head[1] = 127; head.writeBigUInt64BE(BigInt(len), 2); }
    head[0] = 0x80 | op;
    try { this.socket.write(Buffer.concat([head, payload])); } catch (e) { this._closed(); }
  }

  send(obj) { this._send(0x1, Buffer.from(typeof obj === 'string' ? obj : JSON.stringify(obj), 'utf8')); }
  ping() { this._send(0x9, Buffer.alloc(0)); }

  close(code = 1000, reason = '') {
    if (!this.open) return;
    const r = Buffer.from(reason);
    const p = Buffer.alloc(2 + r.length); p.writeUInt16BE(code, 0); r.copy(p, 2);
    this._send(0x8, p);
    this.socket.end();
    this._closed();
  }

  _closed() {
    if (!this.open) return;
    this.open = false;
    try { this.socket.destroy(); } catch (e) { /* noop */ }
    this.emit('close');
  }
}

function attach(httpServer, { path = '/ws', allowOrigin }, onConn) {
  httpServer.on('upgrade', (req, socket) => {
    const url = (req.url || '').split('?')[0];
    const key = req.headers['sec-websocket-key'];
    if (url !== path || !key || (req.headers.upgrade || '').toLowerCase() !== 'websocket') {
      socket.end('HTTP/1.1 400 Bad Request\r\n\r\n'); return;
    }
    if (allowOrigin && !allowOrigin(req.headers.origin)) {
      socket.end('HTTP/1.1 403 Forbidden\r\n\r\n'); return;
    }
    const accept = crypto.createHash('sha1').update(key + GUID).digest('base64');
    socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n' +
      `Sec-WebSocket-Accept: ${accept}\r\n\r\n`);
    onConn(new WSConn(socket, req));
  });
}

module.exports = { attach };

};
__mods["store.js"] = function (module, exports, require) {
// JSONファイルによる永続化（小〜中規模向け）。書き込みは一時ファイル→リネームで原子的に行う。
'use strict';
const fs = require('fs');
const path = require('path');

class Store {
  constructor(dir) {
    this.dir = dir;
    fs.mkdirSync(dir, { recursive: true });
    this.users = this._load('users.json', {});
    this.rooms = this._load('rooms.json', []);
    this.timers = {};
  }
  _load(name, def) {
    try { return JSON.parse(fs.readFileSync(path.join(this.dir, name), 'utf8')); } catch (e) { return def; }
  }
  _write(name, data) {
    const file = path.join(this.dir, name);
    const tmp = file + '.' + process.pid + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(data));
    fs.renameSync(tmp, file);
  }
  saveUsers() { this._soon('users.json', () => this.users); }
  saveRooms(list) { this.rooms = list; this._soon('rooms.json', () => this.rooms); }
  _soon(name, get) {
    if (this.timers[name]) return;
    this.timers[name] = setTimeout(() => { this.timers[name] = null; try { this._write(name, get()); } catch (e) { console.error('save failed', name, e.message); } }, 400);
  }
  flush() {
    for (const k of Object.keys(this.timers)) { clearTimeout(this.timers[k]); this.timers[k] = null; }
    this._write('users.json', this.users);
    this._write('rooms.json', this.rooms);
  }
}

module.exports = { Store };

};
__mods["server.js"] = function (module, exports, require) {
// ECLIPSE HOLD'EM オンライン対戦サーバー（権威サーバー）
// ・カードの抽選、山札、手札、勝敗判定、戦績、レートはすべてサーバー側で決定する
// ・各プレイヤーには viewFor() で「その人が見てよい情報」だけを送る
// 起動: node server/server.js （設定は環境変数。 .env.example を参照）
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const E = require('../shared/engine.js');
const Progress = require('../shared/progress.js');
const { attach } = require('./ws.js');
const { Store } = require('./store.js');

// ── 設定（秘密情報はソースに書かず環境変数で渡す） ──
const PORT = Number(process.env.PORT || 8787);
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const TURN_SECONDS = Number(process.env.TURN_SECONDS || 25);
const AWAY_TURN_SECONDS = Number(process.env.AWAY_TURN_SECONDS || 8);
const DISCONNECT_FORFEIT_SECONDS = Number(process.env.DISCONNECT_FORFEIT_SECONDS || 120);
const NEXT_HAND_MS = Number(process.env.NEXT_HAND_MS || 4500);
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
const CLIENT_FILE = process.env.CLIENT_FILE || path.join(__dirname, '..', 'dist', 'index.html');

const store = new Store(DATA_DIR);
const rand = (n) => crypto.randomInt(n);
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const now = () => Date.now();

const conns = new Map();      // userId -> conn
const rooms = new Map();      // code -> room
const userRoom = new Map();   // userId -> code
const queues = { casual: [], ranked: [] };

// ── HTTP（クライアント配信とヘルスチェック） ──
const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  const sec = {
    'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
    'X-Frame-Options': 'SAMEORIGIN',
  };
  if (url === '/healthz') { res.writeHead(200, { 'Content-Type': 'application/json', ...sec }); return res.end(JSON.stringify({ ok: true, rooms: rooms.size, online: conns.size })); }
  if (url === '/' || url === '/index.html') {
    const read = (cb) => (typeof EMBEDDED_CLIENT === 'string' ? cb(null, Buffer.from(EMBEDDED_CLIENT)) : fs.readFile(CLIENT_FILE, cb));
    read((err, buf) => {
      if (err) { res.writeHead(500, sec); return res.end('client not built: run `node build.js`'); }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache', ...sec });
      res.end(buf.toString('utf8').replace('window.ECLIPSE_SERVER = null;', "window.ECLIPSE_SERVER = 'same';"));
    });
    return;
  }
  res.writeHead(404, sec); res.end('not found');
});

const allowOrigin = (o) => !ALLOWED_ORIGINS.length || !o || ALLOWED_ORIGINS.includes(o);

// ── ユーザー ──
function cleanName(s) {
  s = String(s || '').replace(/[\u0000-\u001f\u007f<>&"'`]/g, '').trim().slice(0, 12);
  return s || 'プレイヤー';
}
function createUser(name) {
  const id = 'u_' + crypto.randomBytes(8).toString('hex');
  const token = crypto.randomBytes(32).toString('hex');
  const profile = Progress.newProfile(cleanName(name));
  store.users[id] = { id, tokenHash: sha(token), created: now(), lastSeen: now(), profile, rating: 1000, ranked: 0, history: [] };
  store.saveUsers();
  return { user: store.users[id], token };
}
function publicProfile(u) {
  return { id: u.id, profile: u.profile, rating: u.rating, ranked: u.ranked, history: u.history.slice(0, 15) };
}
const userBrief = (uid) => {
  const u = store.users[uid];
  return u ? { id: uid, name: u.profile.name, char: u.profile.char, level: u.profile.level, rating: u.rating, title: u.profile.title } : { id: uid, name: '?' };
};

function send(uid, msg) { const c = conns.get(uid); if (c && c.open) c.send(msg); }

// ── ルーム ──
const CODE_CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function newCode() {
  let c;
  do { c = Array.from({ length: 6 }, () => CODE_CH[rand(CODE_CH.length)]).join(''); } while (rooms.has(c));
  return c;
}
function createRoom(hostId, opts) {
  const room = {
    code: newCode(), mode: opts.mode || 'friend', public: !!opts.public,
    max: Math.min(6, Math.max(2, Number(opts.max) || 4)), hostId, members: [], away: {},
    status: 'waiting', match: null, timer: null, deadline: 0, ready: new Set(), created: now(), lastResult: null,
  };
  rooms.set(room.code, room);
  return room;
}
function roomInfo(room) {
  return {
    code: room.code, mode: room.mode, public: room.public, max: room.max, hostId: room.hostId, status: room.status,
    members: room.members.map((uid) => ({ ...userBrief(uid), online: conns.has(uid) && !room.away[uid], ready: room.ready.has(uid) })),
  };
}
function broadcastRoom(room) { for (const uid of room.members) send(uid, { t: 'room', room: roomInfo(room) }); }

function joinRoom(uid, room) {
  const cur = userRoom.get(uid);
  if (cur === room.code) { broadcastRoom(room); if (room.match) pushState(room, [], uid); return true; }
  if (cur) leaveRoom(uid);
  if (room.status !== 'waiting') return 'このルームは対戦中です';
  if (room.members.length >= room.max) return 'ルームが満員です';
  room.members.push(uid); userRoom.set(uid, room.code);
  delete room.away[uid];
  broadcastRoom(room);
  return true;
}

function leaveRoom(uid) {
  const code = userRoom.get(uid); if (!code) return;
  const room = rooms.get(code); userRoom.delete(uid);
  if (!room) return;
  room.ready.delete(uid);
  if (room.status === 'playing' && room.match) {
    try { room.match.forfeit(uid); } catch (e) { /* noop */ }
    room.away[uid] = 'left';
    afterChange(room);
  }
  room.members = room.members.filter((m) => m !== uid);
  if (room.hostId === uid) room.hostId = room.members[0] || null;
  if (!room.members.length) { clearTimeout(room.timer); rooms.delete(code); snapshotRooms(); return; }
  broadcastRoom(room);
}

function startGame(room) {
  if (room.members.length < 2) return 'プレイヤーが2人以上必要です';
  const players = room.members.map((uid) => {
    const u = store.users[uid];
    const lo = Progress.sanitizeLoadout(u.profile, u.profile.char, u.profile.sigils, u.profile.back);
    return { id: uid, name: u.profile.name, char: lo.char, sigils: lo.sigils, level: u.profile.level, cos: u.profile.cos };
  });
  room.match = new E.Match({ players, rand, rules: { blindEvery: room.mode === 'ranked' ? 5 : 6 } });
  room.status = 'playing'; room.ready.clear(); room.away = {}; room.lastResult = null;
  room.match.start();
  broadcastRoom(room);
  sendBacks(room);
  afterChange(room);
}
function roomBacks(room) {
  const out = {};
  for (const uid of room.members) { const u = store.users[uid]; if (u && u.profile.cos && u.profile.cos.back === 'custom' && u.profile.backImg) out[uid] = u.profile.backImg; }
  return out;
}
function sendBacks(room, onlyUid) {
  const backs = roomBacks(room);
  for (const uid of room.members) if (!onlyUid || uid === onlyUid) send(uid, { t: 'backs', backs });
}

function pushState(room, events, onlyUid) {
  const m = room.match; if (!m) return;
  for (const uid of room.members) {
    if (onlyUid && uid !== onlyUid) continue;
    const view = m.viewFor(uid);
    view.players.forEach((p) => { p.connected = conns.has(p.id) && !room.away[p.id]; });
    // 自分宛て以外の非公開イベントは送らない
    const ev = events.filter((e) => !e.to || e.to === uid).map((e) => { const c = { ...e }; delete c.to; return c; });
    send(uid, { t: 'state', code: room.code, view, events: ev, deadline: room.deadline, serverNow: now() });
  }
}

function afterChange(room) {
  const events = room.match.drain();
  schedule(room);
  pushState(room, events);
  snapshotRooms();
  if (room.match.s.phase === 'matchOver') finishMatch(room);
}

function schedule(room) {
  clearTimeout(room.timer); room.timer = null; room.deadline = 0;
  const m = room.match; if (!m || room.status !== 'playing') return;
  const s = m.s;
  if (s.phase === 'play' && s.toAct >= 0) {
    const uid = m.players[s.toAct].id;
    const away = !conns.has(uid) || room.away[uid];
    const ms = (room.away[uid] === 'left' ? 0.3 : away ? AWAY_TURN_SECONDS : TURN_SECONDS) * 1000;
    room.deadline = now() + ms;
    const nonce = s.nonce;
    room.timer = setTimeout(() => {
      if (!room.match || room.match.s.nonce !== nonce) return;
      room.match.emit({ t: 'timeout', pid: uid });
      try { room.match.act(uid, { type: 'fold' }); } catch (e) { return; }
      afterChange(room);
    }, ms);
  } else if (s.phase === 'handOver') {
    room.timer = setTimeout(() => { room.match.nextHand(); afterChange(room); }, NEXT_HAND_MS);
  }
}

function finishMatch(room) {
  const m = room.match; const st = m.s.standings;
  room.status = 'waiting'; clearTimeout(room.timer);
  const n = st.length;
  // ランクマッチ: 2人用イロレーティング
  const delta = {};
  if (room.mode === 'ranked' && n === 2) {
    const a = store.users[st[0].id], b = store.users[st[1].id];
    if (a && b) {
      const ea = 1 / (1 + Math.pow(10, (b.rating - a.rating) / 400));
      const d = Math.round(32 * (1 - ea));
      a.rating += d; b.rating -= d; a.ranked++; b.ranked++;
      delta[a.id] = d; delta[b.id] = -d;
    }
  }
  for (const s of st) {
    const u = store.users[s.id]; if (!u) continue;
    const p = m.players[m.idxOf(s.id)];
    const res = Progress.applyMatch(u.profile, { place: s.place, players: n, stats: p.stats, online: true, rating: u.rating });
    u.history.unshift({ at: now(), mode: room.mode, place: s.place, players: n, chips: s.chips, rating: delta[s.id] || 0 });
    u.history = u.history.slice(0, 30);
    send(s.id, { t: 'matchResult', code: room.code, standings: st, place: s.place, xp: res.xp, levelUp: res.levelUp,
      achievements: res.achievements, ratingDelta: delta[s.id] || 0, me: publicProfile(u) });
  }
  store.saveUsers();
  // 退出した人をメンバーから外す
  for (const uid of room.members.slice()) if (room.away[uid] === 'left' || !userRoom.has(uid)) room.members = room.members.filter((x) => x !== uid);
  room.away = {};
  room.lastResult = st;
  if (!room.members.includes(room.hostId)) room.hostId = room.members[0] || null;
  if (!room.members.length) rooms.delete(room.code);
  else broadcastRoom(room);
  snapshotRooms();
}

// 対戦中ルームの保存（サーバー再起動後も続きから再開できる）
function snapshotRooms() {
  const list = [];
  for (const r of rooms.values()) {
    if (r.status !== 'playing' || !r.match) continue;
    list.push({ code: r.code, mode: r.mode, public: r.public, max: r.max, hostId: r.hostId, members: r.members, state: r.match.s });
  }
  store.saveRooms(list);
}
function restoreRooms() {
  for (const r of store.rooms || []) {
    const room = createRoom(r.hostId, r); rooms.delete(room.code);
    room.code = r.code; rooms.set(r.code, room);
    room.members = r.members; room.status = 'playing';
    room.match = new E.Match({ state: r.state, rand });
    for (const uid of r.members) userRoom.set(uid, r.code);
    schedule(room);
  }
  if (store.rooms.length) console.log(`restored ${store.rooms.length} room(s)`);
}

// ── マッチング ──
function enqueue(uid, mode) {
  dequeue(uid);
  if (userRoom.has(uid)) leaveRoom(uid);
  queues[mode].push({ uid, since: now() });
  send(uid, { t: 'queue', mode, waiting: true, size: queues[mode].length });
}
function dequeue(uid) { for (const k of Object.keys(queues)) queues[k] = queues[k].filter((q) => q.uid !== uid); }
function matchmake() {
  // 切断者を除く
  for (const k of Object.keys(queues)) queues[k] = queues[k].filter((q) => conns.has(q.uid));
  // ランク: レートが近い2人（待ち時間でレンジ拡大）
  const rq = queues.ranked.slice().sort((a, b) => store.users[a.uid].rating - store.users[b.uid].rating);
  for (let i = 0; i + 1 < rq.length; i++) {
    const a = rq[i], b = rq[i + 1];
    const wait = (now() - Math.min(a.since, b.since)) / 1000;
    if (Math.abs(store.users[a.uid].rating - store.users[b.uid].rating) <= 100 + wait * 25) {
      launch('ranked', [a.uid, b.uid]); i++;
    }
  }
  // カジュアル: 4人そろうか、2人以上で8秒待ったら開始（最大6人）
  const cq = queues.casual;
  if (cq.length >= 4 || (cq.length >= 2 && now() - cq[0].since > 8000)) launch('casual', cq.slice(0, 6).map((q) => q.uid));
}
function launch(mode, uids) {
  uids.forEach(dequeue);
  const room = createRoom(uids[0], { mode, public: false, max: uids.length });
  for (const uid of uids) { room.members.push(uid); userRoom.set(uid, room.code); }
  for (const uid of uids) send(uid, { t: 'matched', code: room.code, mode });
  startGame(room);
}
setInterval(matchmake, 1000);

// ── 通信 ──
const HANDLERS = {
  profile(uid, m) {
    const u = store.users[uid];
    if (m.name != null) u.profile.name = cleanName(m.name);
    const lo = Progress.sanitizeLoadout(u.profile, m.char ?? u.profile.char, m.sigils ?? u.profile.sigils, m.back ?? u.profile.back);
    Object.assign(u.profile, lo);
    if (m.title != null) u.profile.title = u.profile.ach[m.title] ? m.title : '';
    // 着せかえは見た目だけなので、存在するIDかどうかだけ確認する
    if (m.cos && typeof m.cos === 'object') {
      const presets = Progress.CARD_BACKS.map((b) => b.id);
      let back = presets.includes(m.cos.back) ? m.cos.back : 'corona';
      if (m.cos.back === 'custom' && Progress.backImgOk(m.backImg)) { back = 'custom'; u.profile.backImg = m.backImg; }
      u.profile.cos = {
        frame: Progress.cosOk('frame', m.cos.frame) ? m.cos.frame : 'none',
        name: Progress.cosOk('name', m.cos.name) ? m.cos.name : 'white',
        back,
      };
    }
    store.saveUsers();
    send(uid, { t: 'me', me: publicProfile(u) });
  },
  listRooms(uid) {
    const list = [...rooms.values()].filter((r) => r.public && r.status === 'waiting' && r.members.length < r.max)
      .slice(0, 30).map((r) => ({ code: r.code, max: r.max, count: r.members.length, host: userBrief(r.hostId).name }));
    send(uid, { t: 'rooms', rooms: list });
  },
  createRoom(uid, m) {
    dequeue(uid);
    if (userRoom.has(uid)) leaveRoom(uid);
    const room = createRoom(uid, { mode: m.public ? 'public' : 'friend', public: !!m.public, max: m.max });
    joinRoom(uid, room);
  },
  joinRoom(uid, m) {
    dequeue(uid);
    const room = rooms.get(String(m.code || '').toUpperCase().trim());
    if (!room) return err(uid, 'ルームが見つかりません');
    const r = joinRoom(uid, room);
    if (r !== true) err(uid, r);
  },
  leaveRoom(uid) { leaveRoom(uid); send(uid, { t: 'left' }); },
  start(uid) {
    const room = rooms.get(userRoom.get(uid));
    if (!room || room.hostId !== uid) return err(uid, 'ホストだけが開始できます');
    if (room.status !== 'waiting') return;
    const r = startGame(room); if (typeof r === 'string') err(uid, r);
  },
  rematch(uid) {
    const room = rooms.get(userRoom.get(uid));
    if (!room || room.status !== 'waiting') return;
    room.ready.add(uid);
    const online = room.members.filter((m) => conns.has(m));
    if (online.length >= 2 && online.every((m) => room.ready.has(m))) {
      room.members = online; startGame(room);
    } else broadcastRoom(room);
  },
  queue(uid, m) { if (m.mode === 'ranked' || m.mode === 'casual') enqueue(uid, m.mode); },
  cancelQueue(uid) { dequeue(uid); send(uid, { t: 'queue', waiting: false }); },
  action(uid, m) { gameOp(uid, m, (match) => match.act(uid, { type: String(m.type), amount: Number(m.amount) })); },
  sigil(uid, m) { gameOp(uid, m, (match) => match.useSigil(uid, String(m.id), { target: String(m.target || ''), card: Number.isInteger(m.card) && m.card >= 0 && m.card < 5 ? m.card : 0 })); },
  emote(uid, m) {
    const room = rooms.get(userRoom.get(uid)); const id = Number(m.id);
    if (!room || !(id >= 0 && id < 8)) return;
    for (const x of room.members) send(x, { t: 'emote', from: uid, id });
  },
  leaderboard(uid) {
    const top = Object.values(store.users).filter((u) => u.ranked > 0).sort((a, b) => b.rating - a.rating).slice(0, 50)
      .map((u, i) => ({ rank: i + 1, name: u.profile.name, rating: u.rating, level: u.profile.level, me: u.id === uid }));
    send(uid, { t: 'leaderboard', list: top });
  },
  resync(uid) {
    const room = rooms.get(userRoom.get(uid));
    if (room) { send(uid, { t: 'room', room: roomInfo(room) }); if (room.status === 'playing') { sendBacks(room, uid); pushState(room, [], uid); } }
    else send(uid, { t: 'left' });
  },
};

// 対戦操作: nonce（状態番号）が一致した時だけ受け付ける → 二重操作・古い画面からの操作を防ぐ
function gameOp(uid, m, fn) {
  const room = rooms.get(userRoom.get(uid));
  if (!room || room.status !== 'playing') return err(uid, '対戦中ではありません');
  if (m.nonce !== room.match.s.nonce) { err(uid, '画面が古くなっていました。最新の状態に更新します', 'stale'); return pushState(room, [], uid); }
  try { fn(room.match); } catch (e) { return err(uid, e.message); }
  afterChange(room);
}
function err(uid, message, code) { send(uid, { t: 'error', message, code: code || 'bad' }); }

attach(server, { path: '/ws', allowOrigin }, (conn) => {
  let uid = null;
  let tokens = 30, last = now();
  const helloTimer = setTimeout(() => { if (!uid) conn.close(4001, 'hello timeout'); }, 10000);
  conn.on('message', (raw) => {
    // レート制限（1秒15件・最大30件）
    const t = now(); tokens = Math.min(30, tokens + ((t - last) / 1000) * 15); last = t;
    if (tokens < 1) return conn.send({ t: 'error', message: '操作が速すぎます', code: 'rate' });
    tokens -= 1;
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m.t !== 'string') return;
    if (!uid) {
      if (m.t !== 'hello') return conn.send({ t: 'error', message: '未認証です', code: 'auth' });
      clearTimeout(helloTimer);
      let u = null, token = null;
      if (typeof m.userId === 'string' && typeof m.token === 'string') {
        const cand = store.users[m.userId];
        if (cand && crypto.timingSafeEqual(Buffer.from(cand.tokenHash), Buffer.from(sha(m.token)))) u = cand;
      }
      if (!u) { const c = createUser(m.name); u = c.user; token = c.token; }
      uid = u.id; u.lastSeen = now();
      const old = conns.get(uid); if (old && old !== conn) old.close(4000, 'replaced');
      conns.set(uid, conn);
      conn.send({ t: 'welcome', me: publicProfile(u), token, userId: uid, turnSeconds: TURN_SECONDS });
      // 再接続: 参加中のルーム・対戦に復帰
      const room = rooms.get(userRoom.get(uid));
      if (room) {
        if (room.away[uid] !== 'left') delete room.away[uid];
        broadcastRoom(room);
        if (room.status === 'playing') { sendBacks(room, uid); schedule(room); pushState(room, [], uid); }
      }
      return;
    }
    const h = HANDLERS[m.t];
    if (h) { try { h(uid, m); } catch (e) { console.error(e); err(uid, 'サーバーエラー'); } }
  });
  conn.on('close', () => {
    clearTimeout(helloTimer);
    if (!uid || conns.get(uid) !== conn) return;
    conns.delete(uid); dequeue(uid);
    const room = rooms.get(userRoom.get(uid));
    if (!room) return;
    const who = uid;
    if (room.status === 'playing') {
      room.away[who] = room.away[who] || 'away';
      broadcastRoom(room);
      if (room.match.s.toAct >= 0 && room.match.players[room.match.s.toAct].id === who) schedule(room);
      setTimeout(() => { if (!conns.has(who) && userRoom.get(who) === room.code && room.status === 'playing') leaveRoom(who); }, DISCONNECT_FORFEIT_SECONDS * 1000);
    } else {
      broadcastRoom(room);
      setTimeout(() => { if (!conns.has(who) && userRoom.get(who) === room.code) leaveRoom(who); }, 60000);
    }
  });
});

// 切断検知（30秒ごとにping）
setInterval(() => {
  for (const c of conns.values()) { if (!c.alive) { c.close(1001, 'timeout'); continue; } c.alive = false; c.ping(); }
}, 30000);

restoreRooms();
server.listen(PORT, () => console.log(`ECLIPSE server on :${PORT}  data=${DATA_DIR}`));
const shutdown = () => { try { snapshotRooms(); store.flush(); } catch (e) { /* noop */ } process.exit(0); };
process.on('SIGINT', shutdown); process.on('SIGTERM', shutdown);

};
__req('server.js');
