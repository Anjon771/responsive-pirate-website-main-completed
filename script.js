{
  const $ = (id) => document.getElementById(id), N = 6;
  const chest = '<svg viewBox="0 0 40 32" aria-hidden="true"><path d="M3 14Q3 3 13 3h14q10 0 10 11z" fill="#7a4a1e"/><path d="M3 15h34v14H3z" fill="#94602b"/><path d="M17 12h6v8h-6z" fill="#1d1712"/></svg>';
  let gold, left, over;
  const start = () => {
    gold = Math.floor(Math.random() * N * N); left = 8; over = false;
    $("ds").textContent = "Eight holes left. Start anywhere.";
    $("sand").innerHTML = Array.from({ length: N * N }, (_, i) => `<button type="button" data-i="${i}" aria-label="Row ${Math.floor(i / N) + 1}, column ${i % N + 1}"></button>`).join("");
  };
  $("sand").onclick = (e) => {
    const b = e.target.closest("button"); if (!b || over || b.disabled) return;
    const i = +b.dataset.i, d = Math.abs(i % N - gold % N) + Math.abs(Math.floor(i / N) - Math.floor(gold / N));
    left--; b.setAttribute("aria-disabled", "true");
    if (!d) { b.className = "win"; b.innerHTML = chest; over = true; $("ds").textContent = `Gold! You needed ${8 - left} ${left === 7 ? "hole" : "holes"}.`; return; }
    if (!b.classList.contains("dug")) { b.className = d < 3 ? "dug hot" : "dug"; b.textContent = d; } else left++;
    if (left < 1) { over = true; const g = $("sand").children[gold]; g.className = "was"; g.innerHTML = chest; $("ds").textContent = "Out of holes. The chest was there all along."; }
    else $("ds").textContent = `${d} ${d === 1 ? "step" : "steps"} away. ${left} ${left === 1 ? "hole" : "holes"} left.`;
  };
  $("again").onclick = start; start();
}
