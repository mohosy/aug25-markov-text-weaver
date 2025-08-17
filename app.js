const ui = document.getElementById('ui');
const out = document.getElementById('out');

ui.innerHTML = '<textarea id="seed">code fast and test often. test often and ship small updates. code with feedback and clarity.</textarea><label>Words <input id="count" type="range" min="10" max="120" value="45" /></label><button id="gen">Generate</button>';

function buildChain(text) {
  const words = text.toLowerCase().replace(/[^a-z0-9\s.]/g, ' ').split(/\s+/).filter(Boolean);
  const chain = new Map();
  for (let i = 0; i < words.length - 1; i++) {
    const key = words[i];
    const nxt = words[i + 1];
    if (!chain.has(key)) chain.set(key, []);
    chain.get(key).push(nxt);
  }
  return { chain, words };
}

function generate(text, count) {
  const { chain, words } = buildChain(text);
  if (!words.length) return '';
  let cur = words[0];
  const outWords = [cur];
  for (let i = 1; i < count; i++) {
    const opts = chain.get(cur) || words;
    cur = opts[Math.floor(Math.random() * opts.length)];
    outWords.push(cur);
  }
  return outWords.join(' ');
}

function run() {
  const seed = document.getElementById('seed').value;
  const count = Number(document.getElementById('count').value);
  out.textContent = generate(seed, count);
}

ui.addEventListener('click', (e) => {
  if (e.target.id === 'gen') run();
});
ui.addEventListener('input', (e) => {
  if (e.target.id === 'count') run();
});

run();
