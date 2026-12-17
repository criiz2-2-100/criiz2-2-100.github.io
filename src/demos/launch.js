export function mountBloomstone(body) {
  body.innerHTML = `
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
    </div>`
}

export function mountRally(body) {
  body.innerHTML = `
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
    </div>`
}
