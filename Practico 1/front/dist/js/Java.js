const books = [
  {
    title: "El Principito",
    author: "Antoine de Saint-Exupéry",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm60pX-q9qYtuHvJsyoOL3UHT3M7CkQOx-TTIQ8-l1gg&s=10",
  },
  {
    title: "El rey de amarillo",
    author: "Robert William Chambers",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJS8a78fPm2O6fxRWe8DgBvCnqbZSaGC0-NHlhoq39aQ&s=10",
  },
  {
    title: "Kaiju 8",
    author: "Naoya Matsumoto",
    img: "https://m.media-amazon.com/images/M/MV5BYTViZGZiODktZmQwMC00ZTBhLWE4MTAtMTJmZjdkNTJkYzE0XkEyXkFqcGc@._V1_.jpg",
  },
];

const team = [
  {
    name: "Hernandes",
    img: "https://img.asmedia.epimg.net/resizer/v2/P4SZS2AJJVOSFLIIMPNEA3GN5Q.jpg?auth=8e0f4f6a1cc4035aed7e329b4861b3d295b15e158e9e7a988c4db42549564da5&width=360&height=203&smart=true",
  },
  {
    name: "Jose",
    img: "https://i.pinimg.com/474x/0f/3b/76/0f3b76ea84921f56476c3124ecf7cc3c.jpg",
  },
];

function renderBooks() {
  const row = document.getElementById("booksRow");
  if (!row) return;

  row.innerHTML = books
    .map(
      (b) => `
    <div class="col-4">
      <div class="book-card">
        <img src="${b.img}" alt="${b.title}" loading="lazy"
             onerror="this.src='https://via.placeholder.com/200x140/d0c8b8/5c3317?text=Libro'" />
        <div class="book-card-body">
          <p class="book-title">${b.title}</p>
          <p class="book-author">${b.author}</p>
        </div>
      </div>
    </div>`
    )
    .join("");
}

function renderTeam() {
  const row = document.getElementById("teamRow");
  if (!row) return;

  row.innerHTML = team
    .map(
      (m) => `
    <div class="col-6">
      <img src="${m.img}" alt="${m.name}" class="team-photo" loading="lazy"
           onerror="this.src='https://via.placeholder.com/200x110/c8c8c8/5c3317?text=${encodeURIComponent(m.name)}'" />
      <p class="team-member-name">${m.name}</p>
    </div>`
    )
    .join("");
}

function initContact() {
  const btn = document.getElementById("contactBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    window.location.href = "mailto:facuprieto2019@gmail.com";
  });
}

function initLogoFallback() {
  const imgs = document.querySelectorAll(".nav-logo, .hero-logo-img");
  imgs.forEach((img) => {
    img.addEventListener("error", () => {
      img.style.display = "none";
    });
  });
}

function injectFallbackLogo() {
  const circle = document.querySelector(".hero-logo-circle");
}

document.addEventListener("DOMContentLoaded", () => {
  renderBooks();
  renderTeam();
  initContact();
  initLogoFallback();
  injectFallbackLogo();
});