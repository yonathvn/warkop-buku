document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("catalogGrid");
  const emptyState = document.getElementById("catalogEmpty");
  const searchInput = document.getElementById("catalogSearch");
  const tabGroup = document.getElementById("genreTabs");

  if (!grid) return;

  let activeGenre = "Semua";
  let query = "";

  function renderStamp(genre) {
    return `<span class="genre-stamp">${genre}</span>`;
  }

  function render() {
    const filtered = DAFTAR_BUKU.filter(b => {
      const matchGenre = activeGenre === "Semua" || b.genre === activeGenre;
      const matchQuery =
        b.judul.toLowerCase().includes(query) ||
        b.penulis.toLowerCase().includes(query);
      return matchGenre && matchQuery;
    });

    grid.innerHTML = filtered.map(b => `
      <article class="catalog-card">
        <div class="catalog-cover">
          <img src="assets/img/${b.cover}" alt="Cover buku ${b.judul}" loading="lazy">
        </div>
        <div class="catalog-info">
          <h3>${b.judul}</h3>
          <p class="catalog-author">oleh ${b.penulis}</p>
          ${renderStamp(b.genre)}
        </div>
      </article>
    `).join("");

    emptyState.style.display = filtered.length === 0 ? "block" : "none";
  }

  // Build tabs
  const genres = ["Semua", ...GENRE_LIST];
  tabGroup.innerHTML = genres.map(g =>
    `<button class="tab-btn ${g === "Semua" ? "active" : ""}" data-genre="${g}">${g}</button>`
  ).join("");

  tabGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    tabGroup.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeGenre = btn.dataset.genre;
    render();
  });

  searchInput.addEventListener("input", (e) => {
    query = e.target.value.trim().toLowerCase();
    render();
  });

  render();
});
