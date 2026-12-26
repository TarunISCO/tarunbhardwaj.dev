const FULL = new URLSearchParams(location.search).get("v") === "full";
const D = window.RESUME;

const only = (arr) => arr.filter((x) => FULL || !x.full);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const plain = (s) => esc(s.replace(/\*\*/g, ""));
const link = (c, inner) => (c.href ? `<a href="${esc(c.href)}">${inner ?? esc(c.text)}</a>` : `<span>${inner ?? esc(c.text)}</span>`);
const bullets = (role) => only(role.bullets).map((b) => `<li>${md(b.text)}</li>`).join("");

function mount(html, meta) {
  document.title = `${meta.name} · Résumé template`;
  const sheet = document.getElementById("cv");
  sheet.innerHTML = html;
  if (window.self !== window.top) return document.body.classList.add("embed");
  const here = location.pathname.split("/").pop();
  const bar = document.createElement("div");
  bar.className = "toolbar";
  bar.innerHTML = `
    ${["impact", "signal", "editorial"].map((t) => `<a href="${t}.html${FULL ? "?v=full" : ""}" class="${here === t + ".html" ? "on" : ""}">${t}</a>`).join("")}
    <span class="name">${esc(meta.name)}</span>
    <a href="${here}" class="${FULL ? "" : "on"}">1-page résumé</a>
    <a href="${here}?v=full" class="${FULL ? "on" : ""}">Detailed CV</a>
    <span class="fit" id="fit">measuring…</span>`;
  document.body.prepend(bar);
  document.fonts.ready.then(() => setTimeout(measure, 50));
}

function measure() {
  const sheet = document.getElementById("cv");
  sheet.querySelectorAll(".pagebreak").forEach((n) => n.remove());
  const probe = document.createElement("div");
  probe.style.height = "100mm";
  document.body.appendChild(probe);
  const mm = probe.getBoundingClientRect().height / 100;
  probe.remove();

  const h = sheet.scrollHeight;
  const first = 297 * mm;
  const later = (297 - 24) * mm; // later pages lose the 12mm top/bottom @page margins
  let pages = 1;
  for (let y = first; y < h - mm; y += later) {
    const line = document.createElement("div");
    line.className = "pagebreak";
    line.style.top = `${y}px`;
    line.dataset.label = `page ${++pages}`;
    sheet.appendChild(line);
  }
  const fit = document.getElementById("fit");
  if (!FULL) {
    const over = (h - first) / mm;
    fit.textContent = over > 0 ? `✕ overflows 1 page by ${Math.ceil(over)}mm` : "✓ fits on 1 page";
    fit.className = `fit ${over > 0 ? "bad" : "ok"}`;
  } else {
    fit.textContent = `≈ ${pages} page${pages > 1 ? "s" : ""}`;
    fit.className = "fit ok";
  }
  window.__pages = pages;
}
