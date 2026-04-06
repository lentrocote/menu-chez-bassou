document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("searchInput");
  const categories = document.querySelectorAll(".menu-category");
  const emptyState = document.getElementById("emptyState");

  let activeCategory = "all";
  let searchTerm = "";

  function animateSections() {
    categories.forEach(section => {
      section.classList.add("fade-out");

      setTimeout(() => {
        section.classList.remove("fade-out");
      }, 180);
    });
  }

  function filterMenu() {
    let totalVisibleItems = 0;

    categories.forEach(section => {
      const sectionCategory = section.dataset.category;
      const cards = section.querySelectorAll(".menu-card");
      const rows = section.querySelectorAll("tbody tr");

      let visibleInSection = 0;

      const categoryMatch =
        activeCategory === "all" || activeCategory === sectionCategory;

      if (!categoryMatch) {
        section.classList.add("hidden");
        return;
      }

      if (cards.length > 0) {
        cards.forEach(card => {
          const name = card.dataset.name.toLowerCase();
          const text = card.textContent.toLowerCase();
          const matchSearch =
            name.includes(searchTerm) || text.includes(searchTerm);

          if (matchSearch) {
            card.classList.remove("hidden");
            visibleInSection++;
          } else {
            card.classList.add("hidden");
          }
        });
      }

      if (rows.length > 0) {
        rows.forEach(row => {
          const name = row.dataset.name.toLowerCase();
          const text = row.textContent.toLowerCase();
          const matchSearch =
            name.includes(searchTerm) || text.includes(searchTerm);

          if (matchSearch) {
            row.classList.remove("hidden");
            visibleInSection++;
          } else {
            row.classList.add("hidden");
          }
        });
      }

      if (visibleInSection > 0) {
        section.classList.remove("hidden");
        totalVisibleItems += visibleInSection;
      } else {
        section.classList.add("hidden");
      }
    });

    if (totalVisibleItems === 0) {
      emptyState.classList.remove("hidden");
    } else {
      emptyState.classList.add("hidden");
    }
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      activeCategory = button.dataset.category;
      animateSections();
      setTimeout(filterMenu, 150);
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    filterMenu();
  });

  filterMenu();
});