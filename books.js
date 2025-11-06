const books = [
  {
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    img: "eloquent.jpeg",
    desc: "Deep dive into modern JavaScript concepts and logic.",
    category: "programming",
    link: "https://eloquentjavascript.net/"
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    img: "clean-code.jpg",
    desc: "Learn how to write maintainable, scalable code.",
    category: "programming",
    link: "https://www.pdfdrive.com/clean-code-pdf-e195078201.html"
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    img: "uiux.jpg",
    desc: "Classic guide on usability and human-centered design.",
    category: "uiux",
    link: "https://www.pdfdrive.com/the-design-of-everyday-things-e195312857.html"
  },
  {
    title: "Deep Learning with Python",
    author: "François Chollet",
    img: "dlpython.jpg",
    desc: "Master deep learning with TensorFlow and Keras.",
    category: "aiml",
    link: "https://www.pdfdrive.com/deep-learning-with-python-e195064162.html"
  },
  {
    title: "The Art of Public Speaking",
    author: "Dale Carnegie",
    img: "speaking.jpg",
    desc: "Boost confidence and master communication.",
    category: "softskills",
    link: "https://www.pdfdrive.com/the-art-of-public-speaking-e158549501.html"
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    img: "atomic.jpg",
    desc: "A guide to building small habits that create big results.",
    category: "softskills",
    link: "https://www.pdfdrive.com/atomic-habits-pdf-e187081194.html"
  }
];

// 🔹 RENDER FUNCTION
function renderBooksList(list) {
  const container = document.getElementById("bookContainer");
  container.innerHTML = "";
  list.forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.innerHTML = `
      <img src="${book.img}" onerror="this.src='https://source.unsplash.com/400x300/?book'" alt="${book.title}">
      <div class="book-info">
        <h3>${book.title}</h3>
        <p><strong>By:</strong> ${book.author}</p>
        <p>${book.desc}</p>
        <button onclick="window.open('${book.link}', '_blank')">Read / View</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// 🔹 INITIAL LOAD
renderBooksList(books);

// 🔹 SEARCH BAR
document.getElementById("searchInput").addEventListener("keyup", (e) => {
  const q = e.target.value.toLowerCase();
  const matched = books.filter(b =>
    b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
  );
  renderBooksList(matched);
});

// 🔹 CATEGORY FILTER
const tabs = document.querySelectorAll(".tab");
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(btn => btn.classList.remove("active"));
    tab.classList.add("active");

    const category = tab.getAttribute("data-category");
    fadeReload();

    if (category === "all") renderBooksList(books);
    else renderBooksList(books.filter(b => b.category === category));
  });
});

// 🔹 FADE TRANSITION
const bookContainer = document.getElementById("bookContainer");
bookContainer.style.transition = "opacity 0.3s ease";
function fadeReload() {
  bookContainer.style.opacity = 0;
  setTimeout(() => (bookContainer.style.opacity = 1), 200);
}
