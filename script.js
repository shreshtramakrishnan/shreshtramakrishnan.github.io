// Shared helpers
const fmt = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

const sorted = () => (typeof NOTES !== "undefined" ? [...NOTES].sort((a, b) => b.date.localeCompare(a.date)) : []);

function row(n) {
  return `<li><time datetime="${n.date}">${fmt(n.date)}</time>
    <a class="t" href="${n.url}">${n.title}</a>
    <p>${n.summary || ""}</p></li>`;
}

function goRandom() {
  const all = sorted();
  if (!all.length) return;
  location.href = all[Math.floor(Math.random() * all.length)].url;
}
document.querySelectorAll("[data-random]").forEach((b) => b.addEventListener("click", goRandom));

// Home: latest 3 notes
const recent = document.getElementById("recent");
if (recent) recent.innerHTML = sorted().slice(0, 3).map(row).join("");

// Notes page: search + tag filter
const list = document.getElementById("note-list");
if (list) {
  const search = document.getElementById("search");
  const tagBox = document.getElementById("tags");
  const tags = [...new Set(sorted().flatMap((n) => n.tags))].sort();
  let active = null;

  tagBox.innerHTML = tags.map((t) => `<button class="tag" data-t="${t}">#${t}</button>`).join("");

  function render() {
    const q = search.value.trim().toLowerCase();
    const shown = sorted().filter(
      (n) =>
        (!active || n.tags.includes(active)) &&
        (!q || (n.title + " " + (n.summary || "") + " " + n.tags.join(" ")).toLowerCase().includes(q))
    );
    list.innerHTML = shown.length ? shown.map(row).join("") : '<li class="empty">Nothing matches yet.</li>';
  }
  tagBox.addEventListener("click", (e) => {
    const t = e.target.dataset.t;
    if (!t) return;
    active = active === t ? null : t;
    tagBox.querySelectorAll(".tag").forEach((b) => b.classList.toggle("on", b.dataset.t === active));
    render();
  });
  search.addEventListener("input", render);
  render();
}
