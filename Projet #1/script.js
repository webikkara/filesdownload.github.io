console.log("Download page loaded 🚀");

const searchInput = document.getElementById("searchInput");
const containers = document.querySelectorAll(".container");

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  containers.forEach(container => {
    const text = container.innerText.toLowerCase();

    if (text.includes(value)) {
      container.style.display = "flex";
    } else {
      container.style.display = "none";
    }
  });
});

const searchBtn = document.getElementById("searchBtn");
const closeBtn = document.getElementById("closeBtn");
const searchContainer = document.getElementById("searchContainer");
const navbar = document.querySelector(".navbar");

searchBtn.addEventListener("click", () => {
  searchContainer.classList.add("active");
  searchBtn.classList.add("hidden");

  navbar.classList.add("search-open");
});

closeBtn.addEventListener("click", () => {
  searchContainer.classList.remove("active");
  searchBtn.classList.remove("hidden");
  searchInput.value = "";

  navbar.classList.remove("search-open");

  containers.forEach(container => {
    container.style.display = "flex";
  });
});

const topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});