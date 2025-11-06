const courseVideos = {
  webdev: [
    { title: "HTML Crash Course", link: "https://www.youtube.com/embed/HcOc7P5BMi4" },
    { title: "CSS Basics", link: "https://www.youtube.com/embed/ESnrn1kAD4E" },
    { title: "JavaScript Masterclass", link: "https://www.youtube.com/embed/VlPiVmYuoqw" },
  ],
  uiux: [
    { title: "UI/UX Fundamentals", link: "https://www.youtube.com/embed/videoseries?list=PLpKyNBYcYNJec4bUTVZUqxBQF5ezd96RT" },
    { title: "Framer Fundamentals", link: "https://www.youtube.com/embed/videoseries?list=PL9p5auxyrweNdaSZKq9k7cOcYDzZyR7fc" },
    { title: "Spline 3D Intro", link: "https://www.youtube.com/embed/HKk4oLIzhhM" },
  ],
  dsa: [
    { title: "Arrays", link: "https://www.youtube.com/embed/8wmn7k1TTcI" },
    { title: "Queues", link: "https://www.youtube.com/embed/GX4SbJV7bas" },
  ],
};

// Modal Elements
const modal = document.getElementById("courseModal");
const videoGrid = document.getElementById("videoGrid");
const closeBtn = document.querySelector(".close");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const courseTitle = document.getElementById("courseTitle");

document.querySelectorAll(".open-course").forEach(button => {
  button.addEventListener("click", (e) => {
    const courseKey = e.target.parentElement.getAttribute("data-course");
    openCourse(courseKey);
  });
});

closeBtn.addEventListener("click", () => modal.style.display = "none");

function openCourse(courseKey) {
  modal.style.display = "flex";
  videoGrid.innerHTML = "";
  courseTitle.textContent = `Your Learning Videos — ${courseKey.toUpperCase()}`;

  const videos = courseVideos[courseKey];
  let completed = 0;

  videos.forEach((v, i) => {
    const card = document.createElement("div");
    card.classList.add("video-card");
    card.innerHTML = `
      <iframe src="${v.link}" frameborder="0" allowfullscreen></iframe>
      <h4>${v.title}</h4>
      <p>▶ Not Started</p>
      <button>Watch</button>
    `;
    videoGrid.appendChild(card);
  });

  updateProgress(completed, videos.length);
}

function updateProgress(completed, total) {
  const percent = Math.round((completed / total) * 100);
  progressFill.style.width = percent + "%";
  progressText.textContent = percent + "%";
}
