import"./style-DUjgMLJV.js";import"./main-Dy5GfOfN.js";function e(e){e.innerHTML=`
    <div class="launch-panel">
      <div class="launch-art launch-art-bloom" aria-hidden="true">
        <span></span><span></span><span></span>
        <span></span><span></span><span></span>
        <span></span><span></span><span></span>
      </div>
      <div class="launch-copy">
        <span class="demo-label">PLAYABLE BUILD · TOUCH READY</span>
        <h3>Mine the old world. Plant what holds it together.</h3>
        <p>
          BLOOMSTONE is the full playable Three.js game on GitHub Pages. It now has touch controls
          for phones and tablets: left stick to move, drag to look, and buttons to jump, mine, and plant.
        </p>
        <div class="launch-actions">
          <a class="btn btn-primary" href="https://criiz2-2-100.github.io/bloomstone/" target="_blank" rel="noopener">Play BLOOMSTONE ↗</a>
          <a class="btn btn-ghost" href="/bloomstone.html">Case study</a>
        </div>
      </div>
    </div>`}function t(e){e.innerHTML=`
    <div class="launch-panel">
      <div class="launch-art launch-art-rally" aria-hidden="true">
        <span class="rally-2">2</span><span class="rally-1">1</span><span class="rally-0">0</span>
        <span class="rally-2">2</span><span class="rally-1">1</span><span class="rally-0">0</span>
      </div>
      <div class="launch-copy">
        <span class="demo-label">SCRIPTED ROUNDTABLE</span>
        <h3>Six Robos, one problem, no cloud bill.</h3>
        <p>
          The HUDDLE roundtable has its own scripted browser demo: pick a prompt, watch the crew
          argue, and inspect each Robo's dossier. The full console runs locally with Ollama.
        </p>
        <div class="launch-actions">
          <a class="btn btn-primary" href="/rally-demo.html">Open the roundtable demo →</a>
          <a class="btn btn-ghost" href="/rally-up-bots.html">Case study</a>
        </div>
      </div>
    </div>`}var n={calm:`Vivi settles. Local model ready; nothing leaves this machine.`,curious:`Vivi tilts her head. "What are we looking at?"`,happy:`Vivi beams. "Good to see you."`,sleepy:`Vivi dims. "I will stay quiet until you need me."`};function r(e){e.innerHTML=`
    <div class="vivi-layout">
      <div class="vivi-desktop">
        <div class="vivi-window vivi-window-a">project_notes.md</div>
        <div class="vivi-window vivi-window-b">Calendar · 2 events</div>
        <div class="vivi-avatar" data-mood="calm">
          <div class="vivi-face" aria-hidden="true">
            <span class="vivi-eye left"></span>
            <span class="vivi-eye right"></span>
            <span class="vivi-mouth"></span>
          </div>
        </div>
        <span class="vivi-tag">VIVI · LOCAL MODEL</span>
      </div>
      <div class="vivi-side">
        <div class="demo-control-group">
          <span class="demo-label">MOOD</span>
          <div class="demo-chip-row">
            <button class="demo-chip is-active" type="button" data-mood="calm">Calm</button>
            <button class="demo-chip" type="button" data-mood="curious">Curious</button>
            <button class="demo-chip" type="button" data-mood="happy">Happy</button>
            <button class="demo-chip" type="button" data-mood="sleepy">Quiet</button>
          </div>
        </div>
        <div class="demo-control-group">
          <span class="demo-label">PRIVACY LEDGER · OPT-IN</span>
          <label class="demo-toggle"><input type="checkbox" data-toggle="screen" /><span></span> Screen look</label>
          <label class="demo-toggle"><input type="checkbox" data-toggle="cloud" /><span></span> Cloud voice</label>
        </div>
        <div class="demo-control-group">
          <span class="demo-label">SCRIPTED CHAT</span>
          <div class="demo-chip-row">
            <button class="demo-chip" type="button" data-ask="see">What can you see?</button>
            <button class="demo-chip" type="button" data-ask="focus">Help me focus.</button>
          </div>
          <p class="demo-reply" data-reply aria-live="polite">Local model ready. Nothing leaves this machine.</p>
          <ul class="vivi-ledger" data-ledger><li>Ledger is empty. No cloud calls made.</li></ul>
        </div>
      </div>
    </div>`;let t=e.querySelector(`.vivi-avatar`),r=e.querySelector(`[data-reply]`),i=e.querySelector(`[data-ledger]`),a=e.querySelector(`[data-toggle="screen"]`),o=e.querySelector(`[data-toggle="cloud"]`),s=[],c=e=>{s.length||(i.innerHTML=``),s.unshift(e),s.length>3&&(s.length=3),i.innerHTML=``,s.forEach(e=>{let t=document.createElement(`li`);t.textContent=e,i.append(t)})};e.querySelectorAll(`button[data-mood]`).forEach(i=>{i.addEventListener(`click`,()=>{e.querySelectorAll(`button[data-mood]`).forEach(e=>e.classList.toggle(`is-active`,e===i)),t.dataset.mood=i.dataset.mood,r.textContent=n[i.dataset.mood]||n.calm})}),a.addEventListener(`change`,()=>{c(a.checked?`Screen look enabled · local only · just now`:`Screen look disabled · just now`),r.textContent=a.checked?`A local screen look is allowed now. It never leaves this machine.`:`Screen look is off. Vivi can only chat.`}),o.addEventListener(`change`,()=>{c(o.checked?`Cloud voice opt-in · recorded in ledger · just now`:`Cloud voice disabled · just now`),r.textContent=o.checked?`Cloud voice is on for this preview. You can revoke it any time.`:`Cloud voice is off. Everything stays local.`}),e.querySelectorAll(`[data-ask]`).forEach(e=>{e.addEventListener(`click`,()=>{e.dataset.ask===`see`?r.textContent=a.checked?`I see a notes window and a calendar (sample). One local look is logged in the ledger.`:`Screen look is off. Turn it on in the privacy ledger and I can ground a look on local controls.`:r.textContent=`One thing at a time: close the extra tab, write the next small step, then start. I can keep the note.`})})}function i(e){e.innerHTML=`
    <div class="cam-layout">
      <div class="cam-preview">
        <div class="cam-scene" aria-hidden="true"></div>
        <div class="cam-rec"><span class="cam-rec-dot"></span> REC <span data-timer>00:00</span></div>
        <div class="cam-source">Logic Pro · stereo · 48 kHz</div>
      </div>
      <div class="cam-side">
        <button class="btn btn-primary demo-btn" type="button" data-record>Start recording</button>
        <div class="cam-meter" data-meter aria-hidden="true"></div>
        <label class="demo-toggle"><input type="checkbox" data-mirror /><span></span> Mirror camera</label>
        <div class="cam-meta">
          <div><span>Audio</span><strong>Core Audio process tap</strong></div>
          <div><span>Video</span><strong>1080p · 30 fps</strong></div>
          <div><span>Output</span><strong data-filename>StudioCam_2026-12-17_001.mp4</strong></div>
        </div>
        <p class="demo-reply" data-status aria-live="polite">Standby. No virtual audio cables.</p>
      </div>
    </div>`;let t=e.querySelector(`.cam-layout`),n=e.querySelector(`.cam-preview`),r=e.querySelector(`[data-meter]`),i=e.querySelector(`[data-record]`),a=e.querySelector(`[data-timer]`),o=e.querySelector(`[data-filename]`),s=e.querySelector(`[data-mirror]`),c=e.querySelector(`[data-status]`);r.innerHTML=Array.from({length:20},(e,t)=>`<i style="--i:${t}"></i>`).join(``);let l=null,u=0,d=1,f=e=>`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`,p=()=>`StudioCam_2026-12-17_${String(d).padStart(3,`0`)}.mp4`,m=()=>{o.textContent=p()};return i.addEventListener(`click`,()=>{l?(window.clearInterval(l),l=null,t.classList.remove(`is-recording`),i.textContent=`Start recording`,c.textContent=`Take ${String(d).padStart(2,`0`)} saved as ${p()} · H.264 / AAC · ~/Movies/Studio Cam`,d+=1,m()):(u=0,a.textContent=`00:00`,t.classList.add(`is-recording`),i.textContent=`Stop recording`,c.textContent=`Recording camera video and Logic Pro audio through one Core Audio process tap.`,l=window.setInterval(()=>{u+=1,a.textContent=f(u)},1e3))}),s.addEventListener(`change`,()=>{n.classList.toggle(`is-mirrored`,s.checked)}),()=>{l&&window.clearInterval(l)}}var a=[`D4`,`E4`,`F4`,`G4`,`A4`,`B♭4`,`C5`,`D5`,`F5`,`A5`];function o(e){e.innerHTML=`
    <div class="mm-layout">
      <div class="mm-stage">
        <div class="mm-pulse">
          <span><b data-pulse>IDLE</b> · 92 BPM · D MINOR</span>
          <span data-source>INPUT: MIC + MIDI</span>
        </div>
        <div class="mm-bars" data-bars aria-hidden="true"></div>
        <div class="mm-players">
          <div class="mm-player">
            <span>PLAYER 1 · SYNTH LEAD</span>
            <strong data-state="0">resting</strong>
            <small data-meta="0">Density 55% · follow</small>
          </div>
          <div class="mm-player">
            <span>PLAYER 2 · ELECTRIC PIANO</span>
            <strong data-state="1">resting</strong>
            <small data-meta="1">Density 55% · react 60%</small>
          </div>
        </div>
        <div class="mm-notes" data-notes aria-live="polite"></div>
      </div>
      <div class="mm-controls">
        <div>
          <span class="demo-label">INPUT MODE</span>
          <div class="demo-chip-row" data-inputs>
            <button class="demo-chip is-active" type="button" data-input="Mic + MIDI">Mic + MIDI</button>
            <button class="demo-chip" type="button" data-input="Mic / line">Mic / line</button>
            <button class="demo-chip" type="button" data-input="MIDI only">MIDI only</button>
          </div>
        </div>
        <label class="demo-range">
          <span>Density <b data-density-val>55%</b></span>
          <input type="range" min="10" max="100" step="5" value="55" data-density />
        </label>
        <label class="demo-range">
          <span>Reactiveness <b data-react-val>60%</b></span>
          <input type="range" min="0" max="100" step="5" value="60" data-react />
        </label>
        <button class="btn btn-primary demo-btn" type="button" data-listen>Start listening</button>
        <p class="demo-reply" data-status aria-live="polite">Waiting for input. It enters after listening to a few bars.</p>
      </div>
    </div>`;let t=e.querySelector(`.mm-layout`),n=e.querySelector(`[data-bars]`);n.innerHTML=Array.from({length:28},(e,t)=>`<i style="--i:${t}"></i>`).join(``);let r=e.querySelector(`[data-pulse]`),i=e.querySelector(`[data-source]`),o=[e.querySelector(`[data-state="0"]`),e.querySelector(`[data-state="1"]`)],s=[e.querySelector(`[data-meta="0"]`),e.querySelector(`[data-meta="1"]`)],c=Array.from(e.querySelectorAll(`.mm-player`)),l=e.querySelector(`[data-notes]`),u=e.querySelector(`[data-density]`),d=e.querySelector(`[data-density-val]`),f=e.querySelector(`[data-react]`),p=e.querySelector(`[data-react-val]`),m=e.querySelector(`[data-listen]`),h=e.querySelector(`[data-status]`),g=`Mic + MIDI`,_=null,v=0,y=(e,t,n)=>{o[e].textContent=t,c[e].classList.toggle(`is-playing`,n)},b=()=>{s[0].textContent=`Density ${u.value}% · follow`,s[1].textContent=`Density ${u.value}% · react ${f.value}%`,d.textContent=`${u.value}%`,p.textContent=`${f.value}%`},x=(e,t=0)=>{let n=document.createElement(`span`);for(n.className=`mm-note`,n.textContent=e,t>0&&n.style.setProperty(`--offset`,String(t)),l.prepend(n);l.childElementCount>14;)l.lastElementChild.remove()},S=()=>{_&&window.clearInterval(_),_=null,t.classList.remove(`is-listening`),y(0,`resting`,!1),y(1,`resting`,!1),m.textContent=`Start listening`,r.textContent=`IDLE`};return m.addEventListener(`click`,()=>{_?(S(),h.textContent=`Stopped. Audio buffer released.`):(v=0,l.replaceChildren(),t.classList.add(`is-listening`),m.textContent=`Stop listening`,r.textContent=`LISTENING`,h.textContent=`Listening to ${g.toLowerCase()}. Waiting a few bars before entering.`,_=window.setInterval(()=>{if(v+=1,v===1){y(0,`thinking`,!1),y(1,`listening`,!1),r.textContent=`LOCKED`,h.textContent=`Pulse locked at 92 BPM · key centre D minor.`;return}let e=Number(u.value),t=Number(f.value),n=v%5==0?`resting`:`playing`,i=(v+2)%4==0?`thinking`:n===`playing`?`listening`:`playing`;y(0,n,n===`playing`),y(1,i,i===`playing`),n===`playing`&&(v<=3||Math.random()*100<e+15)&&x(a[v*3%a.length]),i===`playing`&&Math.random()*100<t&&x(a[(v*2+4)%a.length]),h.textContent=`Playing along · player 1 ${n} · player 2 ${i}. Leaves space between phrases.`},850))}),e.querySelectorAll(`[data-input]`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`[data-input]`).forEach(e=>e.classList.toggle(`is-active`,e===t)),g=t.dataset.input,i.textContent=`INPUT: ${g.toUpperCase()}`,_&&(h.textContent=`Listening to ${g.toLowerCase()}.`)})}),u.addEventListener(`input`,b),f.addEventListener(`input`,b),b(),()=>{_&&window.clearInterval(_)}}var s={launch:{opening:`We froze the installer first, then proved the clean path.`,bullets:[`Cut scope to one loop on day one`,`Test the no-model state before demo`,`Demo only after three clean-machine checks`],ask:[`What had to be true before you demoed?`,`Which piece did you cut on day one?`]},scope:{opening:`Two weeks works when day one cuts scope.`,bullets:[`One loop: install, rally, export`,`Everything else becomes a follow-up`,`Freeze the smallest path that can fail`],ask:[`How did you decide what to cut?`,`What did you move to follow-up?`]},proud:{opening:`The proudest build removes a cable from the studio.`,bullets:[`Camera video and Logic audio in one MP4`,`Core Audio process tap, not virtual cables`,`Records straight into ~/Movies/Studio Cam`],ask:[`What problem did that cable removal solve?`,`What was the hardest part of the capture?`]}};function c(e){let t=e.toLowerCase();return/(proud|camera|audio|cable|logic|record|video)/.test(t)?`proud`:/(cut|scope|deadline|week|plan|follow)/.test(t)?`scope`:/(launch|ship|demo|install|test|release)/.test(t)?`launch`:`scope`}function l(e){e.innerHTML=`
    <div class="cue-layout">
      <div class="cue-bank">
        <span class="demo-label">STORY BANK · SAMPLE</span>
        <ul class="cue-stories">
          <li><b>Six-agent launch</b>We shipped a local-first six-agent console. Day one froze the installer; the demo happened only after clean-machine checks passed.</li>
          <li><b>Tight scope</b>For a two-week launch we cut scope to one loop: install, rally, export. Everything else moved to follow-up.</li>
          <li><b>Proudest build</b>A Mac app that records camera video with Logic Pro audio from a process tap — no virtual audio cables.</li>
        </ul>
      </div>
      <div class="cue-console">
        <div class="demo-chip-row">
          <button class="demo-chip is-active" type="button" data-mode="answer">Answer mode</button>
          <button class="demo-chip" type="button" data-mode="ask">Ask-them mode</button>
        </div>
        <div class="demo-chip-row">
          <button class="demo-chip" type="button" data-q="launch">Hard launch</button>
          <button class="demo-chip" type="button" data-q="scope">Tight scope</button>
          <button class="demo-chip" type="button" data-q="proud">Proudest build</button>
        </div>
        <form class="demo-inline-form" data-cue-form>
          <input type="text" data-question placeholder="Or type a question…" maxlength="90" aria-label="Interview question" />
          <button class="btn btn-primary demo-btn" type="submit">Build cue card</button>
        </form>
        <div class="cue-card">
          <span class="cue-card-kicker" data-kicker>ANSWER MODE · SCRIPTED</span>
          <h3 data-opening>Pick a question to build a cue card.</h3>
          <ul data-bullets><li>Only your story bank enters the card.</li></ul>
        </div>
        <p class="demo-reply" data-note aria-live="polite">Numbers stay inside the sample story bank. Scripted preview.</p>
      </div>
    </div>`;let t=e.querySelector(`[data-opening]`),n=e.querySelector(`[data-bullets]`),r=e.querySelector(`[data-kicker]`),i=e.querySelector(`[data-note]`),a=e.querySelector(`[data-cue-form]`),o=e.querySelector(`[data-question]`),l=`answer`,u=`launch`,d=(e=``)=>{let a=s[u]||s.scope;n.replaceChildren(),l===`ask`?(r.textContent=`ASK-THEM MODE · SCRIPTED`,t.textContent=`Two questions ranked from your bank.`,a.ask.forEach(e=>{let t=document.createElement(`li`);t.textContent=e,n.append(t)})):(r.textContent=`ANSWER MODE · SCRIPTED`,t.textContent=a.opening,a.bullets.forEach(e=>{let t=document.createElement(`li`);t.textContent=e,n.append(t)})),i.textContent=e||`Only the sample story bank is used. Numbers outside it are removed before the card appears.`};e.querySelectorAll(`[data-mode]`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`[data-mode]`).forEach(e=>e.classList.toggle(`is-active`,e===t)),l=t.dataset.mode,d()})}),e.querySelectorAll(`[data-q]`).forEach(t=>{t.addEventListener(`click`,()=>{u=t.dataset.q,o.value=``,e.querySelectorAll(`[data-q]`).forEach(e=>e.classList.toggle(`is-active`,e===t)),d()})}),a.addEventListener(`submit`,t=>{t.preventDefault();let n=o.value.trim();if(n)u=c(n),e.querySelectorAll(`[data-q]`).forEach(e=>e.classList.remove(`is-active`)),d(`Scripted match for “${n}”. Sample story bank only.`),o.value=``;else{let t=e.querySelector(`[data-q="${u}"]`);e.querySelectorAll(`[data-q]`).forEach(e=>e.classList.toggle(`is-active`,e===t)),d(`Pick a question or type one to build a scripted card.`)}}),d()}var u={steel:{label:`Mild steel sheet`,base:42},aluminum:{label:`Aluminum sheet`,base:68},stainless:{label:`Stainless sheet`,base:96}},d=85,f=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:0}).format(Math.round(e));function p(e,t,n){let r=(e.length*7+Number(t)*13+Math.round(Number(n)*10))%5,i=82+r*14;return`<svg viewBox="0 0 320 160" role="img" aria-label="Sample seeded shop drawing">
    <defs>
      <pattern id="qd-grid" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(124,240,255,.08)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="320" height="160" fill="url(#qd-grid)"/>
    <path d="M54 40 H250 L278 68 V118 H54 Z" fill="rgba(34,211,238,.06)" stroke="#7de8f7" stroke-width="2"/>
    <rect x="${i}" y="62" width="14" height="14" rx="7" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <rect x="${Math.min(232,i+86)}" y="62" width="14" height="14" rx="7" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <path d="M54 134 H278 M54 126 V142 M278 126 V142" stroke="#7088a5" stroke-width="1"/>
    <path d="M54 122 V134 M278 122 V134" stroke="#7088a5" stroke-width="1"/>
    <text x="166" y="153" text-anchor="middle" fill="#8fa4bd" font-family="monospace" font-size="10">QTY ${Number(t)} · ${e.toUpperCase()} BRACKET</text>
    <text x="262" y="36" fill="#7de8f7" font-family="monospace" font-size="9">SEED ${r+1}</text>
  </svg>`}function m(e){e.innerHTML=`
    <div class="quote-layout">
      <div class="quote-form">
        <label class="demo-field quote-span"><span>Part / material</span>
          <select data-material>
            <option value="steel">Mild steel bracket</option>
            <option value="aluminum">Aluminum bracket</option>
            <option value="stainless">Stainless bracket</option>
          </select>
        </label>
        <label class="demo-field"><span>Quantity</span><input type="number" data-qty min="1" max="50" step="1" value="4" /></label>
        <label class="demo-field"><span>Labor hours / unit</span><input type="number" data-hours min="0.2" max="12" step="0.1" value="1.5" /></label>
        <label class="demo-field"><span>Waste allowance %</span><input type="number" data-waste min="0" max="50" step="1" value="12" /></label>
        <label class="demo-field"><span>Markup %</span><input type="number" data-markup min="0" max="150" step="1" value="35" /></label>
        <label class="demo-field"><span>Discount %</span><input type="number" data-discount min="0" max="60" step="1" value="0" /></label>
        <label class="demo-field"><span>Freight $</span><input type="number" data-freight min="0" max="5000" step="10" value="120" /></label>
        <label class="demo-toggle quote-span"><input type="checkbox" data-unpriced /><span></span> Add an unpriced finish line</label>
      </div>
      <div class="quote-result">
        <div class="quote-drawing" data-drawing></div>
        <div class="quote-total"><span>Quote price</span><strong data-total>$0</strong></div>
        <div class="quote-breakdown" data-breakdown></div>
        <div class="quote-margin" data-margin>Margin 0%</div>
        <p class="quote-warning" data-warning hidden>1 finish line is still unpriced — margin excludes it.</p>
        <p class="demo-reply">Sample rates only: material base, $85/hr labor, waste, markup, and freight. Not real shop pricing.</p>
      </div>
    </div>`;let t=e.querySelector(`[data-material]`),n=e.querySelector(`[data-qty]`),r=e.querySelector(`[data-hours]`),i=e.querySelector(`[data-waste]`),a=e.querySelector(`[data-markup]`),o=e.querySelector(`[data-discount]`),s=e.querySelector(`[data-freight]`),c=e.querySelector(`[data-unpriced]`),l=e.querySelector(`[data-drawing]`),m=e.querySelector(`[data-total]`),h=e.querySelector(`[data-breakdown]`),g=e.querySelector(`[data-margin]`),_=e.querySelector(`[data-warning]`),v=(e,t,n,r)=>{let i=Number(e);return Number.isFinite(i)?Math.min(n,Math.max(t,i)):r},y=()=>{let e=u[t.value]?t.value:`steel`,y=u[e],b=Math.round(v(n.value,1,50,1)),x=v(r.value,0,12,0),S=v(i.value,0,50,0),C=v(a.value,0,150,0),w=v(o.value,0,60,0),T=v(s.value,0,5e3,0),E=y.base*b,D=E*S/100,O=x*d*b,k=E+D+O+T,A=k*(1+C/100)*(1-w/100),j=A>0?(A-k)/A*100:0;l.innerHTML=p(e,b,x),m.textContent=f(A);let M=[[`Material`,f(E)],[`Waste allowance (${S.toFixed(0)}%)`,f(D)],[`Labor (${x.toFixed(1)} hr × ${b})`,f(O)],[`Freight`,f(T)],[`Total cost`,f(k)],[`Quote price`,f(A)]];h.innerHTML=M.map(([e,t])=>`<span>${e}</span><b>${t}</b>`).join(``),g.textContent=`Margin ${j.toFixed(1)}%`,g.classList.toggle(`is-good`,j>=20),g.classList.toggle(`is-warn`,j>=8&&j<20),g.classList.toggle(`is-bad`,j<8),_.hidden=!c.checked};[t,n,r,i,a,o,s,c].forEach(e=>{e.addEventListener(`input`,y),e.addEventListener(`change`,y)}),y()}var h=[{id:`formation`,label:`Formation documents`},{id:`financial`,label:`Bank / financial statement`},{id:`engagement`,label:`Signed engagement letter`},{id:`id`,label:`Government ID`}],g=[{name:`Articles_of_Org_signed.pdf`,cat:`formation`,label:`Formation`,confidence:98,review:!1},{name:`bank_statement_nov.pdf`,cat:`financial`,label:`Financial`,confidence:95,review:!1},{name:`engagement_letter_signed.pdf`,cat:`engagement`,label:`Engagement`,confidence:93,review:!1},{name:`scan_0042.pdf`,cat:`review`,label:`Staff review`,confidence:41,review:!0},{name:`drivers_license_front.jpg`,cat:`id`,label:`Government ID`,confidence:97,review:!1}];function _(e){e.innerHTML=`
    <div class="cdp-layout">
      <div class="cdp-main">
        <div class="cdp-toolbar">
          <button class="btn btn-primary demo-btn" type="button" data-upload>Simulate upload</button>
          <button class="btn btn-ghost demo-btn" type="button" data-chase disabled>Chase missing</button>
          <button class="btn btn-ghost demo-btn" type="button" data-zip>Build handoff ZIP</button>
        </div>
        <span class="demo-label">CLIENT CHECKLIST</span>
        <div class="cdp-checklist" data-checklist></div>
        <span class="demo-label">UPLOADED FILES</span>
        <div class="cdp-files" data-files></div>
      </div>
      <div class="cdp-manifest">
        <span class="demo-label">MANIFEST.JSON</span>
        <pre data-manifest>Click “Build handoff ZIP” to preview the manifest.</pre>
        <p class="demo-reply" data-status aria-live="polite">Client link ready. No account needed.</p>
      </div>
    </div>`;let t=e.querySelector(`[data-upload]`),n=e.querySelector(`[data-chase]`),r=e.querySelector(`[data-zip]`),i=e.querySelector(`[data-checklist]`),a=e.querySelector(`[data-files]`),o=e.querySelector(`[data-manifest]`),s=e.querySelector(`[data-status]`),c=[],l=0,u=()=>{let e=new Set(c.filter(e=>!e.review).map(e=>e.cat));return h.filter(t=>!e.has(t.id))},d=()=>{let e=new Set(c.filter(e=>!e.review).map(e=>e.cat));if(i.replaceChildren(),h.forEach(t=>{let n=e.has(t.id),r=document.createElement(`div`);r.className=`cdp-check${n?` is-done`:``}`;let a=document.createElement(`span`);a.textContent=t.label;let o=document.createElement(`small`);o.textContent=n?`Received · matched`:`Missing`,r.append(a,o),i.append(r)}),a.replaceChildren(),c.length)c.forEach(e=>{let t=document.createElement(`div`);t.className=`cdp-file`;let n=document.createElement(`div`),r=document.createElement(`strong`);r.textContent=e.name;let i=document.createElement(`small`);i.textContent=`${e.confidence}% confidence · ${e.review?`name and content unclear`:`name matched type rules`}`,n.append(r,i);let o=document.createElement(`span`);o.className=`cdp-badge ${e.review?`is-review`:`is-ok`}`,o.textContent=e.label,t.append(n,o),a.append(t)});else{let e=document.createElement(`p`);e.className=`demo-reply`,e.textContent=`No files uploaded yet.`,a.append(e)}let r=u();t.disabled=l>=g.length,t.textContent=l>=g.length?`All samples uploaded`:`Simulate upload`,n.disabled=r.length===0,s.textContent=r.length===0?`All ${h.length} required items received. Handoff is ready.`:`${c.length} file${c.length===1?``:`s`} received · ${r.length} missing item${r.length===1?``:`s`}.`};t.addEventListener(`click`,()=>{if(l>=g.length)return;let e=g[l];c.push(e),l+=1,d(),s.textContent+=e.review?` scan_0042.pdf needs staff review.`:` ${e.name} classified as ${e.label}.`}),n.addEventListener(`click`,()=>{let e=u();e.length&&(s.textContent=`Reminder queued to the client private link: ${e.map(e=>e.label).join(`, `)}.`)}),r.addEventListener(`click`,()=>{let e=u(),t={client:`Sample Client`,generated:`preview`,files:c.map(e=>({name:e.name,category:e.label})),missing:e.map(e=>e.label)};o.textContent=JSON.stringify(t,null,2),s.textContent=e.length?`Handoff preview built with manifest.json · ${e.length} missing item${e.length===1?``:`s`} listed.`:`Handoff preview built with manifest.json · complete set.`}),d()}var v=[{id:`EX-1042`,rule:`Past promise date`,load:`LD-8821`,detail:`Promised Dec 14 · 2 days late · Northline Audio`,owner:`M. Chen`,age:`2d`,color:`#f87171`},{id:`EX-1043`,rule:`Slipped ETA`,load:`LD-8830`,detail:`Carrier ETA moved from Dec 17 to Dec 20 · Harbor Goods`,owner:`J. Ruiz`,age:`1d`,color:`#fbbf24`},{id:`EX-1044`,rule:`Out of stock`,load:`SKU-AL-12`,detail:`Available 0 · 40 cases promised on open orders`,owner:`S. Patel`,age:`4d`,color:`#f87171`},{id:`EX-1045`,rule:`Shipped short`,load:`LD-8835`,detail:`Ordered 120 · shipped 96 · 24 cases backordered`,owner:`M. Chen`,age:`3d`,color:`#fbbf24`},{id:`EX-1046`,rule:`No movement`,load:`LD-8841`,detail:`No scan for 36 hours · last seen at origin hub`,owner:`J. Ruiz`,age:`1d`,color:`#fbbf24`}];function y(e){e.innerHTML=`
    <div class="tpl">
      <div class="tpl-stats" data-stats></div>
      <div class="tpl-toolbar">
        <div class="demo-chip-row" data-filters></div>
        <button class="btn btn-ghost demo-btn" type="button" data-export>Export CSV</button>
      </div>
      <div class="tpl-list" data-list></div>
      <p class="demo-reply" data-status aria-live="polite">Northline Audio · sample tenant · exceptions oldest first.</p>
    </div>`;let t=e.querySelector(`[data-stats]`),n=e.querySelector(`[data-filters]`),r=e.querySelector(`[data-list]`),i=e.querySelector(`[data-status]`),a=e.querySelector(`[data-export]`),o=new Set,s=[`All`,...new Set(v.map(e=>e.rule))],c=`All`,l=()=>c===`All`?v:v.filter(e=>e.rule===c),u=()=>{let e=[[`Loads in motion`,`18`],[`Open exceptions`,String(v.length-o.size)],[`Acknowledged`,String(o.size)]];t.replaceChildren(),e.forEach(([e,n])=>{let r=document.createElement(`div`);r.className=`tpl-stat`;let i=document.createElement(`span`);i.textContent=e;let a=document.createElement(`strong`);a.textContent=n,r.append(i,a),t.append(r)})},d=()=>{n.replaceChildren(),s.forEach(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`demo-chip${e===c?` is-active`:``}`,t.textContent=e,t.addEventListener(`click`,()=>{c=e,d(),f()}),n.append(t)})},f=()=>{r.replaceChildren();let e=l();if(e.length)e.forEach(e=>{let t=document.createElement(`div`);t.className=`tpl-ex${o.has(e.id)?` is-ack`:``}`,t.style.setProperty(`--ex-color`,e.color);let n=document.createElement(`div`);n.className=`tpl-ex-title`,n.textContent=`${e.rule} · ${e.load}`;let a=document.createElement(`div`);a.className=`tpl-ex-meta`,a.textContent=`${e.detail} · Owner ${e.owner} · Age ${e.age}`;let s=document.createElement(`button`);s.type=`button`,s.textContent=o.has(e.id)?`Acknowledged ✓`:`Acknowledge`,s.addEventListener(`click`,()=>{o.has(e.id)?o.delete(e.id):o.add(e.id),u(),f(),i.textContent=o.has(e.id)?`${e.id} acknowledged. Marker stays in this browser (sample).`:`${e.id} reopened.`}),t.append(n,a,s),r.append(t)});else{let e=document.createElement(`p`);e.className=`demo-reply`,e.textContent=`No exceptions for this rule.`,r.append(e)}};a.addEventListener(`click`,()=>{let e=[[`id`,`rule`,`load`,`detail`,`owner`,`age_days`,`acknowledged`]];l().forEach(t=>{e.push([t.id,t.rule,t.load,t.detail,t.owner,t.age.replace(`d`,``),o.has(t.id)?`yes`:`no`])});let t=e.map(e=>e.map(e=>`"${String(e).replaceAll(`"`,`""`)}"`).join(`,`)).join(`
`),n=new Blob([t],{type:`text/csv;charset=utf-8`}),r=URL.createObjectURL(n),a=document.createElement(`a`);a.href=r,a.download=`3pl-exceptions-sample.csv`,document.body.append(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1e3),i.textContent=`CSV export ready for the filtered view (${l().length} rows, sample).`}),u(),d(),f()}var b=[{sku:`AL-12`,name:`Alder 12 oz — case of 24`,onHand:420,allocated:180,inbound:200,inboundDate:`Dec 22`,demand:260,safety:80,lead:14},{sku:`BT-04`,name:`Birch tote — natural`,onHand:150,allocated:60,inbound:0,inboundDate:`—`,demand:140,safety:40,lead:21},{sku:`CT-09`,name:`Cedar tin — 8 oz`,onHand:95,allocated:35,inbound:150,inboundDate:`Jan 06`,demand:110,safety:30,lead:10},{sku:`MR-02`,name:`Maple roll — 6 in`,onHand:88,allocated:20,inbound:0,inboundDate:`—`,demand:70,safety:25,lead:18}],x={northline:{name:`Northline Supply`,accent:`#22d3ee`},harbor:{name:`Harbor Goods`,accent:`#fbbf24`}};function S(e){e.innerHTML=`
    <div class="seller-widget">
      <div class="seller-header">
        <strong data-company>Northline Supply</strong>
        <span>Customer stock view · sample</span>
      </div>
      <div class="seller-top">
        <label class="demo-field"><span>Customer skin</span>
          <select data-skin>
            <option value="northline">Northline Supply</option>
            <option value="harbor">Harbor Goods</option>
          </select>
        </label>
        <label class="demo-field"><span>Product</span>
          <select data-product>
            ${b.map(e=>`<option value="${e.sku}">${e.sku} · ${e.name}</option>`).join(``)}
          </select>
        </label>
      </div>
      <label class="demo-range seller-demand">
        <span>30-day demand <b data-demand-val>260 cases</b></span>
        <input type="range" min="0" max="420" step="10" value="260" data-demand />
      </label>
      <div class="seller-grid" data-stats></div>
      <div class="seller-verdict" data-verdict></div>
      <div class="seller-tools">
        <span class="demo-reply" data-status aria-live="polite">Available-to-promise recalculates live.</span>
        <button class="btn btn-ghost demo-btn" type="button" data-export>Export CSV</button>
      </div>
    </div>`;let t=e.querySelector(`.seller-widget`),n=e.querySelector(`[data-company]`),r=e.querySelector(`[data-skin]`),i=e.querySelector(`[data-product]`),a=e.querySelector(`[data-demand]`),o=e.querySelector(`[data-demand-val]`),s=e.querySelector(`[data-stats]`),c=e.querySelector(`[data-verdict]`),l=e.querySelector(`[data-status]`),u=e.querySelector(`[data-export]`),d=()=>b.find(e=>e.sku===i.value)||b[0],f=()=>{let e=d(),t=Number(a.value),n=Math.max(0,e.onHand-e.allocated),r=n+e.inbound,i=r-t,o=`Covered`,s=`is-ok`,c=`Ends ${i} cases above demand, clearing the ${e.safety}-case safety stock.`;i<0?(o=`At risk`,s=`is-risk`,c=`Short ${Math.abs(i)} cases against 30-day demand.`,e.inbound>0&&(c+=` Inbound PO of ${e.inbound} arrives ${e.inboundDate}.`)):i<e.safety&&(o=`Watch`,s=`is-watch`,c=`Ends ${i} cases above demand but below the ${e.safety}-case safety stock.`,e.inbound>0&&(c+=` Inbound PO of ${e.inbound} arrives ${e.inboundDate}.`));let l=t>0?Math.round(r/t*30):`∞`;return{product:e,demand:t,available:n,supply:r,projected:i,label:o,tone:s,reason:c,daysCover:l}},p=()=>{let e=f(),{product:t}=e;o.textContent=`${e.demand} cases`;let n=[[`On hand`,String(t.onHand)],[`Allocated`,String(t.allocated)],[`Available`,String(e.available)],[`Inbound`,t.inbound?`${t.inbound} · ${t.inboundDate}`:`0`],[`30-day demand`,String(e.demand)],[`Days cover`,`${e.daysCover} days`]];s.replaceChildren(),n.forEach(([e,t])=>{let n=document.createElement(`div`);n.className=`seller-stat`;let r=document.createElement(`span`);r.textContent=e;let i=document.createElement(`strong`);i.textContent=t,n.append(r,i),s.append(n)}),c.className=`seller-verdict ${e.tone}`,c.replaceChildren();let r=document.createElement(`strong`);r.textContent=e.label;let i=document.createElement(`span`);i.textContent=`${e.reason} Lead time ${t.lead} days.`,c.append(r,i),l.textContent=`${t.sku} · ${e.available} available + ${t.inbound} inbound vs ${e.demand} demand (sample).`},m=()=>{let e=x[r.value]||x.northline;n.textContent=e.name,t.style.setProperty(`--skin-accent`,e.accent)};r.addEventListener(`change`,m),i.addEventListener(`change`,()=>{let e=d();a.value=String(e.demand),p()}),a.addEventListener(`input`,p),u.addEventListener(`click`,()=>{let e=f(),t=[[`sku`,`product`,`on_hand`,`allocated`,`available`,`inbound`,`demand_30d`,`days_cover`,`verdict`],[e.product.sku,e.product.name,e.product.onHand,e.product.allocated,e.available,e.product.inbound,e.demand,e.daysCover,e.label]].map(e=>e.map(e=>`"${String(e).replaceAll(`"`,`""`)}"`).join(`,`)).join(`
`),n=new Blob([t],{type:`text/csv;charset=utf-8`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`seller-portal-sample.csv`,document.body.append(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1e3),l.textContent=`CSV export ready for ${e.product.sku} (sample).`}),m(),p()}var C=[{id:`m1`,name:`Dana R.`,score:34,risk:`High`,reason:`Visit rhythm slipped 9 weeks ago.`,revenue:640,action:`Win-back call + email`,factors:[[`Visit rhythm`,1],[`Reminder engagement`,2],[`Declined work`,4],[`Unused benefits`,1],[`Renewal proximity`,1]]},{id:`m2`,name:`Marcus T.`,score:47,risk:`Watch`,reason:`Two declined services and no reminder clicks.`,revenue:410,action:`Declined-work follow-up`,factors:[[`Visit rhythm`,3],[`Reminder engagement`,1],[`Declined work`,2],[`Unused benefits`,3],[`Renewal proximity`,2]]},{id:`m3`,name:`Priya S.`,score:58,risk:`Watch`,reason:`Mileage reminder is due; renewal in 6 weeks.`,revenue:520,action:`Mileage + renewal reminder`,factors:[[`Visit rhythm`,4],[`Reminder engagement`,2],[`Declined work`,4],[`Unused benefits`,2],[`Renewal proximity`,2]]},{id:`m4`,name:`Sofia L.`,score:29,risk:`High`,reason:`Unused benefits and renewal passed 12 days ago.`,revenue:780,action:`Win-back offer + human call`,factors:[[`Visit rhythm`,1],[`Reminder engagement`,1],[`Declined work`,2],[`Unused benefits`,1],[`Renewal proximity`,1]]},{id:`m5`,name:`Eli W.`,score:76,risk:`Steady`,reason:`Regular visits, benefits in use, renewal 4 months out.`,revenue:300,action:`Seasonal offer only`,factors:[[`Visit rhythm`,5],[`Reminder engagement`,4],[`Declined work`,5],[`Unused benefits`,3],[`Renewal proximity`,4]]}],w={High:`#f87171`,Watch:`#fbbf24`,Steady:`#34d399`};function T(e){e.innerHTML=`
    <div class="club-layout">
      <div class="club-left">
        <div class="club-stats" data-stats></div>
        <div class="club-list" data-list></div>
      </div>
      <div class="club-detail" data-detail></div>
    </div>`;let t=e.querySelector(`[data-stats]`),n=e.querySelector(`[data-list]`),r=e.querySelector(`[data-detail]`),i=new Set,a=C[0].id,o=()=>{let e=[[`High risk`,String(C.filter(e=>e.score<45).length)],[`In queue`,String(i.size)],[`Members`,`12,000`]];t.replaceChildren(),e.forEach(([e,n])=>{let r=document.createElement(`div`);r.className=`club-stat`;let i=document.createElement(`span`);i.textContent=e;let a=document.createElement(`strong`);a.textContent=n,r.append(i,a),t.append(r)})},s=()=>{n.replaceChildren(),C.forEach(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`club-member${e.id===a?` is-active`:``}`;let r=document.createElement(`span`);r.textContent=e.name;let o=document.createElement(`small`);o.textContent=`${e.score} · ${e.risk}${i.has(e.id)?` · ✓`:``}`,t.append(r,o),t.addEventListener(`click`,()=>{a=e.id,s(),c()}),n.append(t)})},c=()=>{let e=C.find(e=>e.id===a)||C[0];r.replaceChildren();let t=document.createElement(`div`);t.className=`club-score`;let n=document.createElement(`div`);n.className=`club-ring`,n.style.setProperty(`--score`,String(e.score)),n.style.setProperty(`--score-color`,w[e.risk]||`#22d3ee`);let l=document.createElement(`strong`);l.textContent=String(e.score),n.append(l);let u=document.createElement(`div`),d=document.createElement(`h3`);d.textContent=`${e.name} · ${e.risk} risk`;let f=document.createElement(`p`);f.textContent=e.reason,u.append(d,f),t.append(n,u);let p=document.createElement(`p`);p.textContent=`Revenue at stake ${new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:0}).format(e.revenue)} · Next action: ${e.action}`;let m=document.createElement(`div`);m.className=`club-factors`,e.factors.forEach(([e,t])=>{let n=document.createElement(`div`);n.className=`club-factor`;let r=document.createElement(`span`);r.textContent=e;let i=document.createElement(`span`);i.className=`club-factor-track`;let a=document.createElement(`i`);a.style.setProperty(`--v`,String(t)),i.append(a),n.append(r,i),m.append(n)});let h=document.createElement(`button`);h.type=`button`,h.className=`btn demo-btn ${i.has(e.id)?`btn-ghost`:`btn-primary`}`,h.textContent=i.has(e.id)?`Remove from campaign queue`:`Enroll in: ${e.action}`,h.addEventListener(`click`,()=>{i.has(e.id)?i.delete(e.id):i.add(e.id),o(),s(),c()});let g=document.createElement(`p`);g.className=`demo-reply`,g.textContent=`Score factors are sample inputs: visit rhythm, reminder engagement, declined work, unused benefits, renewal proximity.`,r.append(t,p,m,h,g)};o(),s(),c()}var E={drums:{name:`Drum loop`,kind:`drums`,seed:11,duration:8,peak:-1.2,rms:-14.8,centroid:2840,onsets:16,silent:!1},pad:{name:`Pad chord`,kind:`pad`,seed:23,duration:12,peak:-6.4,rms:-22.1,centroid:620,onsets:1,silent:!1},vocal:{name:`Vocal phrase`,kind:`vocal`,seed:37,duration:5.5,peak:-3,rms:-18.2,centroid:1450,onsets:9,silent:!1},room:{name:`Near-silent room`,kind:`room`,seed:41,duration:4,peak:-46,rms:-51.2,centroid:310,onsets:0,silent:!0}},D=[[`spectrogram`,`Spectrogram`],[`mel`,`Mel`],[`bands`,`Bands`],[`waveform`,`Waveform`],[`recurrence`,`Recurrence`],[`chroma`,`Chroma`]],O=[`#05030b`,`#1c1040`,`#4b1d7a`,`#8c2f8f`,`#cb4a6c`,`#f27f4b`,`#f7c65c`,`#fcf6b1`],k=[`C`,`C♯`,`D`,`D♯`,`E`,`F`,`F♯`,`G`,`G♯`,`A`,`A♯`,`B`],A=(e,t,n)=>{let r=Math.sin((e+1)*127.1+(t+1)*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},j=e=>O[Math.max(0,Math.min(O.length-1,Math.floor(e*O.length)))];function M(e,t,n){let r=t,i=n;if(e.kind===`drums`){let a=Math.max(0,Math.sin(r*Math.PI*16))**10;return Math.min(1,a*Math.exp(-i*2.4)+A(t*90,n*64,e.seed)*.17*(1-i*.45))}if(e.kind===`pad`){let a=Math.exp(-(((i-.28)*5)**2))+.7*Math.exp(-(((i-.55)*7)**2))+.5*Math.exp(-(((i-.78)*9)**2)),o=.65+.35*Math.sin(r*Math.PI*2.4)**2;return Math.min(1,a*o*.75+A(t*44,n*38,e.seed)*.06)}if(e.kind===`vocal`){let a=Math.exp(-(((r-.25)*4)**2))+.9*Math.exp(-(((r-.68)*5)**2)),o=Math.exp(-(((i-.34)*8)**2))+.6*Math.exp(-(((i-.62)*10)**2));return Math.min(1,a*o*.9+A(t*80,n*52,e.seed)*.05)}return Math.min(1,A(t*55,n*55,e.seed)*.12)}function ee(e,t,n,r){let i=t/120,a=n/64;for(let t=0;t<120;t+=1)for(let n=0;n<64;n+=1){let o=M(r,t/120,1-n/64);o<.035||(e.fillStyle=j(Math.min(1,o*1.15)),e.fillRect(t*i,n*a,i+.5,a+.5))}}function te(e,t,n,r){let i=t/90,a=n/44;for(let t=0;t<90;t+=1)for(let n=0;n<44;n+=1){let o=M(r,(t+.5)/90,1-(n+.5)/44);e.fillStyle=j(Math.min(1,o*1.05)),e.fillRect(t*i,n*a,i+.55,a+.55)}}function ne(e,t,n,r){let i=t/64,a=n/28,o=[];for(let e=0;e<28;e+=1){let t=0,n=[];for(let i=0;i<64;i+=1){let a=M(r,(i+.5)/64,1-(e+.5)/28);n.push(a),a>t&&(t=a)}o.push(n.map(e=>t?e/t:0))}for(let t=0;t<28;t+=1)for(let n=0;n<64;n+=1)e.fillStyle=j(o[t][n]*.92),e.fillRect(n*i,t*a,i+.4,a+.4)}function N(e,t){if(e.kind===`drums`)return Math.max(0,Math.sin(t*Math.PI*16))**6*.9+.08;if(e.kind===`pad`)return .42+.3*Math.sin(t*Math.PI*2.4)**2;if(e.kind===`vocal`){let e=Math.exp(-(((t-.25)*4)**2))+.9*Math.exp(-(((t-.68)*5)**2));return Math.min(.95,e+.06)}return .03+A(t*60,4,e.seed)*.05}function re(e,t,n,r){let i=t/150,a=n/2;e.shadowBlur=14,e.shadowColor=`rgba(124, 92, 255, 0.75)`;for(let t=0;t<150;t+=1){let o=(t+.5)/150,s=Math.min(1,N(r,o)*(.72+A(t,9,r.seed)*.35)),c=Math.max(2,n*.43*s),l=e.createLinearGradient(0,a-c,0,a+c);l.addColorStop(0,`#7de8f7`),l.addColorStop(.5,`#b08bff`),l.addColorStop(1,`#7de8f7`),e.fillStyle=l,e.fillRect(t*i+.4,a-c,Math.max(1.4,i-1),c*2)}e.shadowBlur=0}function ie(e,t,n,r){let i=Math.min(t,n)/76,a=(t-i*76)/2,o=(n-i*76)/2;for(let t=0;t<76;t+=1)for(let n=0;n<76;n+=1){let s=t/76,c=n/76,l;if(r.kind===`drums`){let e=e=>Math.abs(Math.sin(e*Math.PI*16));l=Math.exp(-Math.abs(e(s)-e(c))*2.4)*.85}else l=r.kind===`pad`?.32+.3*Math.exp(-Math.abs(s-c)*3):r.kind===`vocal`?Math.exp(-Math.abs(s-c)*4.2)*.9+Math.exp(-((Math.abs(s-c)-.43)**2)*90)*.42:.05+A(t,n,r.seed)*.12;l=Math.min(1,l+(t===n?.2:0)),e.fillStyle=j(l),e.fillRect(a+t*i,o+n*i,i+.5,i+.5)}}function ae(e,t,n,r){let i=(t-30)/76,a=n/12,o=[.12,.2,.86,.26,.3,.58,.18,.72,.36,.5,.16,.24];if(r.kind===`pad`)o[2]=.92,o[5]=.8,o[9]=.76;else if(r.kind===`vocal`)o[2]=.5,o[4]=.62,o[9]=.88;else if(r.kind===`room`)for(let e=0;e<o.length;e+=1)o[e]=.08;e.font=`11px ui-monospace, Menlo, monospace`,e.textBaseline=`middle`;for(let t=0;t<12;t+=1){let n=t*a;e.fillStyle=`#9aa9bd`,e.fillText(k[t],4,n+a/2);for(let s=0;s<76;s+=1){let c=N(r,(s+.5)/76);e.fillStyle=j(Math.min(1,o[t]*(.55+c*.65)*(.7+A(s,t,r.seed)*.45))),e.fillRect(30+s*i,n,i+.5,a+.2)}}}function P(e,t,n){let r=e.getContext(`2d`),i=e.width,a=e.height;r.clearRect(0,0,i,a),r.fillStyle=`#05030b`,r.fillRect(0,0,i,a),t===`spectrogram`?ee(r,i,a,n):t===`mel`?te(r,i,a,n):t===`bands`?ne(r,i,a,n):t===`waveform`?re(r,i,a,n):t===`recurrence`?ie(r,i,a,n):ae(r,i,a,n)}function F(e){e.innerHTML=`
    <div class="aa-controls">
      <div>
        <span class="demo-label">SAMPLE CLIP</span>
        <div class="demo-chip-row" data-clips></div>
      </div>
      <div>
        <span class="demo-label">PLATE</span>
        <div class="aa-tabs" data-plates></div>
      </div>
    </div>
    <div class="aa-grid">
      <div class="aa-canvas-wrap">
        <canvas width="600" height="260" data-canvas aria-label="Synthetic analysis plate preview"></canvas>
        <div class="aa-caption"><span data-caption>SPECTROGRAM · DRUM LOOP</span><span>SYNTHETIC PREVIEW</span></div>
      </div>
      <div class="aa-json">
        <span class="demo-label">ANALYSIS.JSON</span>
        <pre data-json></pre>
        <div class="aa-flags" data-flags></div>
        <p class="demo-reply">Six plates per file · sample visuals, not measured audio.</p>
      </div>
    </div>`;let t=e.querySelector(`[data-clips]`),n=e.querySelector(`[data-plates]`),r=e.querySelector(`[data-canvas]`),i=e.querySelector(`[data-caption]`),a=e.querySelector(`[data-json]`),o=e.querySelector(`[data-flags]`),s=`drums`,c=`spectrogram`,l=()=>{let e=E[s],l=D.find(([e])=>e===c)||D[0];P(r,c,e),i.textContent=`${l[1].toUpperCase()} · ${e.name.toUpperCase()}`;let u={file:`sample_${e.kind}.wav`,duration_s:e.duration,peak_dbfs:e.peak,rms_dbfs:e.rms,spectral_centroid_hz:e.centroid,onsets:e.onsets,near_silent:e.silent,plates:D.map(([e])=>`${e}.png`)};if(a.textContent=JSON.stringify(u,null,2),o.replaceChildren(),e.silent){let e=document.createElement(`span`);e.className=`aa-flag`,e.textContent=`near_silent: true`,o.append(e)}t.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`is-active`,e.dataset.clip===s)),n.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`is-active`,e.dataset.plate===c))};Object.entries(E).forEach(([e,n])=>{let r=document.createElement(`button`);r.type=`button`,r.className=`demo-chip`,r.dataset.clip=e,r.textContent=n.name,r.addEventListener(`click`,()=>{s=e,l()}),t.append(r)}),D.forEach(([e,t])=>{let r=document.createElement(`button`);r.type=`button`,r.className=`demo-chip`,r.dataset.plate=e,r.textContent=t,r.addEventListener(`click`,()=>{c=e,l()}),n.append(r)}),l()}var I={clean:{label:`Clean Room`,gain:-12,character:`headroom and sparkle`},crunch:{label:`Crunch 57`,gain:-6,character:`mid-forward breakup`},lead:{label:`Lead Stack`,gain:2,character:`saturated sustain`},bass:{label:`Bass DI`,gain:-10,character:`round low end`}};function L(e){e.innerHTML=`
    <div class="gt">
      <div class="gt-chain">
        <div class="gt-block"><span>INPUT</span><strong>Guitar</strong><small data-input-level>-18 dBFS</small></div>
        <span class="gt-arrow" aria-hidden="true">→</span>
        <div class="gt-block is-active" data-block="nam"><span>NAM CAPTURE</span><strong data-capture>Crunch 57</strong><small>trained input level</small></div>
        <span class="gt-arrow" aria-hidden="true">→</span>
        <div class="gt-block" data-block="asp"><span>ASP</span><strong>Auto processor</strong><small data-asp-state>On</small></div>
        <span class="gt-arrow" aria-hidden="true">→</span>
        <div class="gt-block"><span>OUT</span><strong>Stereo</strong><small data-out-level>-16 dBFS</small></div>
      </div>
      <div class="gt-controls">
        <label class="demo-field"><span>Capture</span>
          <select data-gt-capture>
            ${Object.entries(I).map(([e,t])=>`<option value="${e}">${t.label}</option>`).join(``)}
          </select>
        </label>
        <button class="btn btn-ghost demo-btn" type="button" data-tone-plan>Generate tone plan</button>
        <label class="demo-range"><span>Input drive <b data-drive-val>-18 dBFS</b></span><input type="range" min="-30" max="0" step="1" value="-18" data-gt-drive /></label>
        <label class="demo-toggle"><input type="checkbox" checked data-gt-asp /><span></span> ASP engaged</label>
        <div class="gt-meter" aria-hidden="true"><i data-meter-fill></i></div>
        <pre class="gt-plan" data-plan>Tone plan idle. Sample capture names, no audio engine loaded.</pre>
        <p class="demo-reply">Formats: Audio Unit · CLAP · VST3 · standalone. Scripted preview.</p>
      </div>
    </div>`;let t=e.querySelector(`[data-gt-capture]`),n=e.querySelector(`[data-gt-drive]`),r=e.querySelector(`[data-gt-asp]`),i=e.querySelector(`[data-capture]`),a=e.querySelector(`[data-input-level]`),o=e.querySelector(`[data-drive-val]`),s=e.querySelector(`[data-asp-state]`),c=e.querySelector(`[data-block="asp"]`),l=e.querySelector(`[data-out-level]`),u=e.querySelector(`[data-meter-fill]`),d=e.querySelector(`[data-plan]`),f=e.querySelector(`[data-tone-plan]`),p=()=>I[t.value]||I.crunch,m=()=>{let e=p(),t=Number(n.value),d=Math.min(0,Math.max(-48,t+e.gain+6-(r.checked?2:0))),f=Math.max(4,Math.min(100,Math.round((d+48)/48*100)));i.textContent=e.label,a.textContent=`${t} dBFS`,o.textContent=`${t} dBFS`,s.textContent=r.checked?`On · gentle compression`:`Bypassed`,c.classList.toggle(`is-off`,!r.checked),l.textContent=`${d.toFixed(1)} dBFS${d>=-1?` · near clip`:``}`,u.style.setProperty(`--level`,String(f))};[t,n,r].forEach(e=>{e.addEventListener(`input`,m),e.addEventListener(`change`,m)}),f.addEventListener(`click`,()=>{let e=p(),t=Number(n.value),i=r.checked?`gentle compression, presence +2 dB`:`bypassed`;d.textContent=[`Tone plan (scripted sample)`,`Capture: ${e.label} at ${t} dBFS`,`Character: ${e.character}`,`ASP: ${i}`,`Format: Audio Unit / CLAP / VST3 / standalone`].join(`
`)}),m()}function R(e){e.innerHTML=`
    <div class="mb-layout">
      <div class="mb-pipeline" data-pipeline>
        <div class="mb-node" data-node="ios">
          <span>iOS CAPTURE</span>
          <strong>48 kHz PCM</strong>
          <small>Actor-isolated buffer</small>
        </div>
        <div class="mb-wire" data-wire="one" aria-hidden="true"></div>
        <div class="mb-node" data-node="relay">
          <span>macOS RELAY</span>
          <strong data-buffer>idle buffer</strong>
          <small>Network.framework transport</small>
        </div>
        <div class="mb-wire" data-wire="two" aria-hidden="true"></div>
        <div class="mb-node" data-node="driver">
          <span>CoreAudio DRIVER</span>
          <strong>MicBridge Input</strong>
          <small>System input device</small>
        </div>
      </div>
      <div class="mb-controls">
        <button class="btn btn-primary demo-btn" type="button" data-stream>Start stream</button>
        <label class="demo-toggle"><input type="checkbox" data-jitter /><span></span> Simulate network jitter</label>
      </div>
      <div class="mb-stats">
        <div class="mb-stat"><span>Frames delivered</span><strong data-frames>0</strong></div>
        <div class="mb-stat"><span>Buffer depth</span><strong data-depth>0 ms</strong></div>
        <div class="mb-stat"><span>Transport</span><strong data-transport>idle</strong></div>
      </div>
      <p class="demo-reply" data-status aria-live="polite">Stopped. Start the stream to move PCM frames. XCTest covers transport and buffering.</p>
    </div>`;let t=e.querySelector(`[data-pipeline]`),n=e.querySelector(`[data-buffer]`),r=e.querySelector(`[data-stream]`),i=e.querySelector(`[data-jitter]`),a=e.querySelector(`[data-frames]`),o=e.querySelector(`[data-depth]`),s=e.querySelector(`[data-transport]`),c=e.querySelector(`[data-status]`),l=null,u=0,d=0,f=()=>{a.textContent=u.toLocaleString(`en-US`),o.textContent=`${Math.round(d)} ms`,n.textContent=l?`${Math.round(d)} ms buffered`:`idle buffer`},p=()=>{l&&window.clearInterval(l),l=null,t.classList.remove(`is-streaming`),r.textContent=`Start stream`,s.textContent=`idle`,d=0,f()};return r.addEventListener(`click`,()=>{l?(p(),c.textContent=`Stream stopped. Buffered frames drained.`):(t.classList.add(`is-streaming`),r.textContent=`Stop stream`,s.textContent=`streaming`,c.textContent=i.checked?`Stream up on Network.framework · jitter injected.`:`Stream up. 48 kHz PCM frames crossing from iOS capture to the relay.`,l=window.setInterval(()=>{u+=1024,i.checked?(d=Math.min(180,Math.max(18,d+9+Math.random()*14-6)),s.textContent=`jitter · retransmit`,c.textContent=`Jitter injected. Relay buffer is absorbing late PCM frames.`):(d=d>12?d*.82+2.16:12,s.textContent=`streaming`),f()},120))}),i.addEventListener(`change`,()=>{l&&(c.textContent=i.checked?`Jitter injected. Relay buffer is absorbing late PCM frames.`:`Jitter cleared. Buffer draining back to steady state.`)}),f(),()=>{l&&window.clearInterval(l)}}var z=[{name:`Northstar Holdings, Inc.`,relation:`adverse party`},{name:`Harborlight Accounting LLP`,relation:`former client`},{name:`Blue Fir Credit Union`,relation:`current client`}],oe=new Set([`llc`,`inc`,`incorporated`,`llp`,`ltd`,`limited`,`corp`,`corporation`,`co`,`company`,`pllc`,`lp`,`plc`]);function B(e){return String(e).toLowerCase().replace(/&/g,` and `).replace(/[^a-z0-9\s]/g,` `).split(/\s+/).filter(Boolean).filter(e=>!oe.has(e)&&e!==`the`&&e!==`of`)}function se(e,t){let n=Array.from({length:t.length+1},(e,t)=>t);for(let r=1;r<=e.length;r+=1){let i=n[0];n[0]=r;for(let a=1;a<=t.length;a+=1){let o=n[a],s=e[r-1]===t[a-1]?0:1;n[a]=Math.min(n[a]+1,n[a-1]+1,i+s),i=o}}return n[t.length]}function ce(e,t){let n=B(e),r=B(t);if(!n.length||!r.length)return 0;let i=n.join(``),a=r.join(``),o=1-se(i,a)/Math.max(i.length,a.length),s=new Set(r),c=n.filter(e=>s.has(e)).length,l=n.length+r.length-c,u=l?c/l:0;return .6*o+.4*u}function le(e){e.innerHTML=`
    <div class="legal-layout">
      <div class="legal-form">
        <span class="demo-label">NEW MATTER · PARTY SCREENING</span>
        <label class="demo-field"><span>Incoming party name</span>
          <input type="text" data-party maxlength="60" placeholder="e.g. North Star Holdings LLC" autocomplete="off" />
        </label>
        <div class="demo-chip-row">
          <button class="demo-chip" type="button" data-sample="North Star Holdings LLC">North Star Holdings LLC</button>
          <button class="demo-chip" type="button" data-sample="Harbor Light Accounting">Harbor Light Accounting</button>
          <button class="demo-chip" type="button" data-sample="Cedar Peak Logistics">Cedar Peak Logistics</button>
        </div>
        <button class="btn btn-primary demo-btn" type="button" data-screen>Screen for conflicts</button>
        <div class="legal-register">
          <span class="demo-label">FIRM REGISTER · SAMPLE</span>
          <ul>
            <li>Northstar Holdings, Inc. — adverse party</li>
            <li>Harborlight Accounting LLP — former client</li>
            <li>Blue Fir Credit Union — current client</li>
          </ul>
        </div>
      </div>
      <div class="legal-result">
        <div class="legal-gate" data-gate>Decision gate: locked until screening completes.</div>
        <div class="legal-hits" data-results></div>
        <button class="btn btn-ghost demo-btn" type="button" data-letter disabled>Generate engagement letter</button>
        <pre class="legal-letter" data-letter-preview hidden></pre>
        <p class="demo-reply">Sample register and generic similarity scoring. Screening never mutates the register.</p>
      </div>
    </div>`;let t=e.querySelector(`[data-party]`),n=e.querySelector(`[data-screen]`),r=e.querySelector(`[data-results]`),i=e.querySelector(`[data-gate]`),a=e.querySelector(`[data-letter]`),o=e.querySelector(`[data-letter-preview]`),s=``,c=()=>{let e=t.value.trim();if(r.replaceChildren(),a.disabled=!0,o.hidden=!0,o.textContent=``,!e){i.className=`legal-gate is-review`,i.textContent=`GATE WAITING · add a party name to run the sample screen.`;let e=document.createElement(`p`);e.className=`demo-reply`,e.textContent=`Enter a name or pick a sample party.`,r.append(e);return}let n=z.map(t=>({...t,score:ce(e,t.name)})).filter(e=>e.score>=.5).sort((e,t)=>t.score-e.score);if(n.length)n.forEach(e=>{let t=e.score>=.68,n=document.createElement(`div`);n.className=`legal-hit`,n.style.setProperty(`--hit-color`,t?`#f87171`:`#fbbf24`);let i=document.createElement(`div`),a=document.createElement(`strong`);a.textContent=e.name;let o=document.createElement(`small`);o.textContent=`${e.relation} · ${t?`strong match — review required`:`possible match — needs review`}`,i.append(a,o);let s=document.createElement(`b`);s.textContent=`${Math.round(e.score*100)}%`,n.append(i,s),r.append(n)});else{let e=document.createElement(`p`);e.className=`demo-reply`,e.textContent=`No register entry scored above the 50% sample threshold.`,r.append(e)}n.some(e=>e.score>=.68)?(i.className=`legal-gate is-locked`,i.textContent=`GATE LOCKED · strong conflict match. Attorney review must clear it before any engagement letter.`):n.length?(i.className=`legal-gate is-review`,i.textContent=`GATE HELD · possible conflict match. Staff must clear the hit before the letter unlocks.`):(i.className=`legal-gate is-clear`,i.textContent=`GATE CLEARED · no conflicts above the sample threshold. Engagement letter unlocked.`,a.disabled=!1),s=e};n.addEventListener(`click`,c),t.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),c())}),e.querySelectorAll(`[data-sample]`).forEach(e=>{e.addEventListener(`click`,()=>{t.value=e.dataset.sample,c()})}),a.addEventListener(`click`,()=>{s&&(o.hidden=!1,o.textContent=[`ENGAGEMENT LETTER — SAMPLE PREVIEW`,``,`Re: ${s}`,``,`Scope: Accounting and advisory services, limited to the matter described in intake.`,`Fee: Fixed project fee, billed 50% on signature and 50% on delivery.`,`Trust: Retainer held in the firm trust account and applied to final invoice.`,``,`Conditional clauses are chosen from the intake state. Sample text only.`].join(`
`))}),c()}var V=[{name:`invoice_2026.pdf`,size:`184 KB`,flags:[]},{name:`setup.exe`,size:`0 KB`,flags:[{type:`Heuristic`,label:`Zero-byte executable`}]},{name:`report.pdf.exe`,size:`412 KB`,flags:[{type:`Heuristic`,label:`Hidden executable · double extension`}]},{name:`archive.zip`,size:`2.4 MB`,flags:[]},{name:`update.scr`,size:`860 KB`,flags:[{type:`Heuristic`,label:`Suspicious extension · .scr`}]},{name:`tool.dll`,size:`76 KB`,flags:[{type:`MD5 signature`,label:`Match in sample known-bad table`}]},{name:`notes.txt`,size:`12 KB`,flags:[]},{name:`run.bat`,size:`2 KB`,flags:[{type:`Heuristic`,label:`Suspicious extension · .bat`}]}];function ue(e){e.innerHTML=`
    <div class="ms">
      <div class="ms-toolbar">
        <button class="btn btn-primary demo-btn" type="button" data-scan>Run sample scan</button>
        <button class="btn btn-ghost demo-btn" type="button" data-cancel hidden>Cancel scan</button>
        <button class="btn btn-ghost demo-btn" type="button" data-export disabled>Export JSON</button>
        <span class="ms-path">C:\\Users\\Sample\\Downloads</span>
      </div>
      <div class="ms-progress" aria-hidden="true"><span data-progress-bar></span></div>
      <p class="demo-reply" data-scan-status aria-live="polite">Idle. Sample folder only — no real files are read.</p>
      <div class="ms-findings" data-findings></div>
    </div>`;let t=e.querySelector(`[data-scan]`),n=e.querySelector(`[data-cancel]`),r=e.querySelector(`[data-export]`),i=e.querySelector(`[data-progress-bar]`),a=e.querySelector(`[data-scan-status]`),o=e.querySelector(`[data-findings]`),s=null,c=0,l=[],u=!1,d=e=>{let t=e.flags.length>0,n=document.createElement(`div`);n.className=`ms-row ${t?`is-flag`:`is-clean`}`;let r=document.createElement(`div`),i=document.createElement(`strong`);i.textContent=`${e.name} · ${e.size}`;let a=document.createElement(`small`);a.textContent=t?e.flags.map(e=>`${e.type}: ${e.label}`).join(` · `):`No signature or heuristic hit.`,r.append(i,a);let s=document.createElement(`span`);s.className=`ms-tag`,s.textContent=t?`FLAGGED`:`CLEAN`,n.append(r,s),o.append(n)},f=e=>{if(s&&window.clearInterval(s),s=null,u=!1,t.disabled=!1,n.hidden=!0,r.disabled=l.length===0,e)a.textContent=`Scan cancelled after ${l.length} of ${V.length} files (sample).`;else{let e=l.filter(e=>e.flags.length).length;a.textContent=`Scan complete · ${V.length} files · ${e} findings (sample).`}};return t.addEventListener(`click`,()=>{u||(u=!0,c=0,l=[],o.replaceChildren(),i.style.width=`0%`,t.disabled=!0,n.hidden=!1,r.disabled=!0,a.textContent=`Scanning sample folder…`,s=window.setInterval(()=>{let e=V[c];e?(l.push(e),d(e),c+=1,i.style.width=`${c/V.length*100}%`,a.textContent=`Checking ${c} of ${V.length} · ${e.name}`,c>=V.length&&f(!1)):f(!1)},240))}),n.addEventListener(`click`,()=>{u&&f(!0)}),r.addEventListener(`click`,()=>{if(!l.length)return;let e={scan:`sample`,path:`C:\\Users\\Sample\\Downloads`,filesChecked:l.length,findings:l.filter(e=>e.flags.length).map(e=>({file:e.name,size:e.size,matches:e.flags}))},t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`malware-scan-sample.json`,document.body.append(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3),a.textContent=`Sample JSON report exported · ${e.findings.length} findings.`}),()=>{s&&window.clearInterval(s)}}var H=[{email:`avery@example.com`,suspended:!1,neverSignedIn:!0,inactiveDays:0,failed:0,orgs:1},{email:`blake@example.com`,suspended:!0,neverSignedIn:!1,inactiveDays:18,failed:2,orgs:1},{email:`casey@example.com`,suspended:!1,neverSignedIn:!1,inactiveDays:140,failed:0,orgs:2},{email:`devon@example.com`,suspended:!1,neverSignedIn:!1,inactiveDays:12,failed:7,orgs:1},{email:`emery@example.com`,suspended:!1,neverSignedIn:!1,inactiveDays:6,failed:0,orgs:0},{email:`finley@example.com`,suspended:!1,neverSignedIn:!1,inactiveDays:75,failed:1,orgs:1},{email:`gray@example.com`,suspended:!1,neverSignedIn:!1,inactiveDays:3,failed:0,orgs:1},{email:`harper@example.com`,suspended:!0,neverSignedIn:!0,inactiveDays:0,failed:4,orgs:0},{email:`indigo@example.com`,suspended:!1,neverSignedIn:!1,inactiveDays:210,failed:0,orgs:1},{email:`jordan@example.com`,suspended:!1,neverSignedIn:!1,inactiveDays:29,failed:1,orgs:2}],de=[[`all`,`All`],[`suspended`,`Suspended`],[`never`,`Never signed in`],[`inactive`,`Inactive`],[`failed`,`Failed sign-ins`],[`noorg`,`No org`]];function U(e,t){let n=[];return e.suspended&&n.push({key:`suspended`,label:`Suspended`,tone:`hot`}),e.neverSignedIn&&n.push({key:`never`,label:`Never signed in`,tone:`hot`}),!e.neverSignedIn&&e.inactiveDays>=t&&n.push({key:`inactive`,label:`Inactive ${e.inactiveDays}d`,tone:`warn`}),e.failed>=5&&n.push({key:`failed`,label:`${e.failed} failed sign-ins`,tone:`warn`}),e.orgs===0&&n.push({key:`noorg`,label:`No org`,tone:`warn`}),n}function fe(e){e.innerHTML=`
    <div class="ka">
      <div class="ka-top">
        <label class="demo-field"><span>Inactivity threshold</span>
          <select data-threshold>
            <option value="30">30 days</option>
            <option value="60">60 days</option>
            <option value="90" selected>90 days</option>
            <option value="120">120 days</option>
          </select>
        </label>
        <div class="demo-chip-row" data-filters></div>
      </div>
      <div class="ka-summary" data-summary></div>
      <div class="ka-table-wrap">
        <table class="ka-table">
          <thead>
            <tr><th>User</th><th>Flags</th><th>Inactive</th><th>Failed</th><th>Orgs</th></tr>
          </thead>
          <tbody data-rows></tbody>
        </table>
      </div>
      <div class="ka-report">
        <div class="ka-report-bar">
          <span class="demo-label">READ-ONLY REPORT</span>
          <button class="btn btn-ghost demo-btn" type="button" data-export>Export Markdown</button>
        </div>
        <pre data-report hidden></pre>
      </div>
      <p class="demo-reply">M2M app · scope read:users only · no mutations. Sample users only.</p>
    </div>`;let t=e.querySelector(`[data-threshold]`),n=e.querySelector(`[data-filters]`),r=e.querySelector(`[data-summary]`),i=e.querySelector(`[data-rows]`),a=e.querySelector(`[data-report]`),o=e.querySelector(`[data-export]`),s=`all`,c=()=>{let e=Number(t.value);return H.map(t=>({...t,flags:U(t,e)}))},l=()=>{let e=Number(t.value),n=H.map(t=>({...t,flags:U(t,e)})),i=n.filter(e=>e.flags.length),a=[[`Total users`,String(n.length)],[`Flagged`,String(i.length)],[`Suspended`,String(n.filter(e=>e.suspended).length)],[`No org`,String(n.filter(e=>e.orgs===0).length)]];r.replaceChildren(),a.forEach(([e,t])=>{let n=document.createElement(`div`);n.className=`ka-stat`;let i=document.createElement(`span`);i.textContent=e;let a=document.createElement(`strong`);a.textContent=t,n.append(i,a),r.append(n)})},u=()=>{n.replaceChildren(),de.forEach(([e,t])=>{let r=document.createElement(`button`);r.type=`button`,r.className=`demo-chip${e===s?` is-active`:``}`,r.textContent=t,r.addEventListener(`click`,()=>{s=e,u(),d()}),n.append(r)})},d=()=>{let e=c().filter(e=>s===`all`?!0:s===`inactive`?e.flags.some(e=>e.key===`inactive`):e.flags.some(e=>e.key===s));if(i.replaceChildren(),!e.length){let e=document.createElement(`tr`),t=document.createElement(`td`);t.colSpan=5,t.textContent=`No users match this filter at the current threshold.`,e.append(t),i.append(e)}else e.forEach(e=>{let t=document.createElement(`tr`);e.flags.length&&(t.className=`is-flagged`);let n=document.createElement(`td`);n.textContent=e.email;let r=document.createElement(`td`),a=document.createElement(`div`);if(a.className=`ka-flags`,e.flags.length)e.flags.forEach(e=>{let t=document.createElement(`span`);t.className=`ka-flag is-${e.tone}`,t.textContent=e.label,a.append(t)});else{let e=document.createElement(`span`);e.className=`ka-flag`,e.textContent=`No flags`,a.append(e)}r.append(a);let o=document.createElement(`td`);o.textContent=e.neverSignedIn?`—`:`${e.inactiveDays}d`;let s=document.createElement(`td`);s.textContent=String(e.failed);let c=document.createElement(`td`);c.textContent=String(e.orgs),t.append(n,r,o,s,c),i.append(t)})},f=()=>{l(),d(),a.hidden=!0,a.textContent=``};t.addEventListener(`change`,f),o.addEventListener(`click`,()=>{let e=Number(t.value),n=c(),r=n.filter(e=>e.flags.length),i=[`# Kinde Audit — sample report`,``,`Inactivity threshold: ${e} days`,`Users scanned: ${n.length}`,`Flagged users: ${r.length}`,``,`| Email | Flags | Inactive days | Failed | Orgs |`,`| --- | --- | --- | --- | --- |`,...n.map(e=>{let t=e.flags.length?e.flags.map(e=>e.label).join(`, `):`—`,n=e.neverSignedIn?`—`:`${e.inactiveDays}`;return`| ${e.email} | ${t} | ${n} | ${e.failed} | ${e.orgs} |`}),``,`Read-only M2M call · scope read:users · no mutations. Sample data only.`].join(`
`);a.hidden=!1,a.textContent=i;let o=new Blob([i],{type:`text/markdown;charset=utf-8`}),s=URL.createObjectURL(o),l=document.createElement(`a`);l.href=s,l.download=`kinde-audit-sample.md`,document.body.append(l),l.click(),l.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3)}),u(),f()}var W=`Scripted browser preview. Sample data only — no live model, plugin, audio engine, or client system is called.`,G=[{id:`bloomstone`,name:`BLOOMSTONE`,tag:`Game`,kind:`launch`,caseStudy:`/bloomstone.html`,blurb:`A first-person voxel survival sandbox where you cannot place blocks — only plant living structures while World Stability drains. The full Three.js build has touch controls for phones and tablets.`,note:`Opens the full playable build on GitHub Pages. The game now supports touch controls on phones and tablets.`,mount:e},{id:`rally-up-bots`,name:`Rally Up Bots (HUDDLE)`,tag:`Agentic AI`,kind:`launch`,caseStudy:`/rally-up-bots.html`,blurb:`A local-first six-agent crew console on Ollama and Electron. The roundtable preview on its own page is scripted, with dossiers for every Robo.`,note:`Opens the scripted roundtable demo page. The full console runs locally with Ollama.`,mount:t},{id:`vivi`,name:`Vivi`,tag:`Desktop AI`,caseStudy:`/vivi.html`,blurb:`A floating local-first desktop companion with an animated face, local chat, screen looks, gated computer control, and a privacy ledger.`,note:W,mount:r},{id:`studio-cam`,name:`Studio Cam`,tag:`Swift`,caseStudy:`/studio-cam.html`,blurb:`A macOS capture app that records 1080p camera video with Logic Pro audio from a Core Audio process tap — no virtual audio cables.`,note:W,mount:i},{id:`machine-musician`,name:`Machine Musician`,tag:`Audio`,caseStudy:`/machine-musician.html`,blurb:`A real-time improvising partner in C++20 and JUCE 8 that listens to mic, line, or MIDI input, locks onto pulse and key, and plays along.`,note:W,mount:o},{id:`cue`,name:`Cue`,tag:`Local AI`,caseStudy:`/cue.html`,blurb:`A live interview teleprompter that turns your own story bank into short cue cards — an opening line and three bullets, with local AI by default.`,note:W,mount:l},{id:`quotedesk`,name:`Quote Desk`,tag:`Cloud`,caseStudy:`/quotedesk.html`,blurb:`A metalwork estimating platform on Cloudflare Workers, D1, and R2 — line items, waste, labor, margin, and seeded SVG shop drawings.`,note:W,mount:m},{id:`client-document-portal`,name:`Client Document Portal`,tag:`Client Portal`,caseStudy:`/client-document-portal.html`,blurb:`A dependency-free Node.js portal with private upload links, keyword-scored classification, missing-item chase, and ZIP handoff with a manifest.`,note:W,mount:_},{id:`3pl-client-portal`,name:`3PL Client Portal`,tag:`Client Portal`,caseStudy:`/3pl-client-portal.html`,blurb:`A config-driven 3PL client portal for inventory, shipments, orders, and rule-based exception alerts, with per-client thresholds and CSV export.`,note:W,mount:y},{id:`seller-portal`,name:`Seller Portal`,tag:`Client Portal`,caseStudy:`/seller-portal.html`,blurb:`A customer-facing stock portal with available-to-promise readouts, at-risk verdicts, inbound dates, and reusable brand presets.`,note:W,mount:S},{id:`club-desk`,name:`Club Desk`,tag:`Client Portal`,caseStudy:`/club-desk.html`,blurb:`A service-club back office for retention scoring, rule-based campaigns, and reviewing an after-hours AI receptionist queue.`,note:W,mount:T},{id:`audio-analysis`,name:`Audio Analysis Plates`,tag:`Audio`,caseStudy:`/audio-analysis.html`,blurb:`A Python tool that renders six inspection plates per audio file — spectrogram, mel, bands, waveform, MFCC recurrence, and chroma — plus a JSON manifest.`,note:W,mount:F},{id:`gtrtone`,name:`GTRTONE ASP`,tag:`Audio`,caseStudy:`/gtrtone.html`,blurb:`A native macOS Audio Unit, CLAP, VST3, and standalone built in Rust that plays Neural Amp Modeler captures and runs an automated sound processor.`,note:W,mount:L},{id:`mic`,name:`MicBridge`,tag:`Swift`,caseStudy:`/mic.html`,blurb:`A Swift 6 audio bridge: iOS capture, macOS relay, and a CoreAudio driver with actor-isolated buffering and PCM frame transport.`,note:W,mount:R},{id:`legal-intake`,name:`Legal Intake`,tag:`Cloud`,caseStudy:`/legal-intake.html`,blurb:`An intake system with fuzzy party-name conflict screening, severity classification, decision gating, and generated engagement letters.`,note:W,mount:le},{id:`malware-scanner`,name:`Malware Scanner`,tag:`Desktop`,caseStudy:`/malware-scanner.html`,blurb:`A .NET 6 WinForms scanning utility with MD5 signature matching, heuristics for hidden executables and zero-byte binaries, and report export.`,note:W,mount:ue},{id:`kinde-audit`,name:`Kinde Audit`,tag:`Tooling`,caseStudy:`/kinde-audit.html`,blurb:`A read-only Kinde identity audit that flags suspended, never-signed-in, inactive, failed-sign-in, and no-org users via M2M.`,note:W,mount:fe}],K=`vivi`,q=document.getElementById(`demoNav`),J=document.getElementById(`demoPanel`),Y=document.getElementById(`demoCount`),X=new Map,Z=null,Q=null;function $(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}if(q&&J){G.forEach((e,t)=>{let n=document.createElement(`a`);n.className=`demo-nav-link`,n.href=`#${e.id}`,n.dataset.demo=e.id;let r=document.createElement(`span`);r.className=`demo-nav-num`,r.textContent=String(t+1).padStart(2,`0`);let i=document.createElement(`span`);i.className=`demo-nav-copy`;let a=document.createElement(`strong`);a.textContent=e.name;let o=document.createElement(`span`);o.textContent=e.tag,i.append(a,o),n.append(r,i),q.append(n),X.set(e.id,n)}),Y&&(Y.textContent=String(G.length));let e=(e,{scroll:t=!1}={})=>{let n=G.find(t=>t.id===e)||G.find(e=>e.id===K)||G[0];if(!n)return;if(typeof Z==`function`)try{Z()}catch(e){console.error(e)}Z=null,Q=n.id,X.forEach((e,t)=>{let r=t===n.id;e.classList.toggle(`is-active`,r),r?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)}),J.innerHTML=`
      <header class="demo-panel-head">
        <div>
          <p class="eyebrow">${n.kind===`launch`?`Playable demo`:`Scripted preview`} · ${$(n.tag)}</p>
          <h2>${$(n.name)}</h2>
          <p class="demo-panel-blurb">${$(n.blurb)}</p>
        </div>
        <a class="btn btn-ghost" href="${n.caseStudy}">Read case study</a>
      </header>
      <div class="demo-frame">
        <div class="demo-frame-bar">
          <span class="demo-live-dot" aria-hidden="true"></span>
          <span>${n.kind===`launch`?`Full demo`:`Interactive preview`}</span>
          <span class="demo-frame-tag">${n.kind===`launch`?`OPENS SEPARATE DEMO`:`SAMPLE DATA · NO LIVE MODEL`}</span>
        </div>
        <div class="demo-frame-body"></div>
      </div>
      <p class="demo-footnote"><span aria-hidden="true">◆</span><span>${$(n.note)}</span></p>`;let r=J.querySelector(`.demo-frame-body`);try{Z=n.mount(r)||null}catch(e){console.error(`demo failed`,e),r.innerHTML=`<p class="demo-reply">This preview failed to load. Refresh the page to try again.</p>`}document.title=`${n.name} demo · 2-2-100 Entertainment LLC`,t&&J.scrollIntoView({behavior:`smooth`,block:`start`})};window.addEventListener(`hashchange`,()=>{let t=decodeURIComponent(location.hash.slice(1));t!==Q&&e(t,{scroll:window.matchMedia(`(max-width: 900px)`).matches})}),e(decodeURIComponent(location.hash.slice(1))||K)}