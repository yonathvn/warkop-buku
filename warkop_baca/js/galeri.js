document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("galleryGrid");
  const tabGroup = document.getElementById("galleryTabs");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  if (!grid) return;

  let activeCat = "Semua";
  const kategoriList = [...new Set(DAFTAR_GALERI.map(g => g.kategori))];

  function render() {
    const filtered = DAFTAR_GALERI.filter(g => activeCat === "Semua" || g.kategori === activeCat);
    grid.innerHTML = filtered.map(g => `
      <div class="gallery-item" data-src="assets/img/${g.file}" data-alt="${g.alt}">
        <img src="assets/img/${g.file}" alt="${g.alt}" loading="lazy">
      </div>
    `).join("");
  }

  const tabs = ["Semua", ...kategoriList];
  tabGroup.innerHTML = tabs.map(t =>
    `<button class="tab-btn ${t === "Semua" ? "active" : ""}" data-cat="${t}">${t}</button>`
  ).join("");

  tabGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    tabGroup.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    render();
  });

  grid.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (!item) return;
    lightboxImg.src = item.dataset.src;
    lightboxImg.alt = item.dataset.alt;
    lightbox.classList.add("open");
  });

  lightboxClose.addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox.classList.remove("open");
  });

  render();
});
