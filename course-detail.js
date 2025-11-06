// ================================
// Skill-E Course Detail Page Logic
// ================================

// Course-specific video data
const videoData = {
  1: [ // Web Dev
    { title: "HTML Tutorial", id: "HcOc7P5BMi4" },
    { title: "CSS Full Course", id: "ESnrn1kAD4E" },
    { title: "JavaScript Basics", id: "VlPiVmYuoqw" },
    { title: "Node.js Crash Course", id: "fBNz5xF-Kx4" },
    { title: "React.js Guide", id: "bMknfKXIFA8" }
  ],
  2: [ // UI/UX
    { title: "Figma for Beginners", id: "FTFaQWZBqQ8" },
    { title: "UI/UX Principles", id: "pKeEt2xF9N0" },
    { title: "Framer Motion", id: "DNE5hH8Fw_E" },
    { title: "Portfolio Design", id: "yO9zjV9YwSc" }
  ],
  3: [ // DSA
    { title: "Arrays in C++", id: "8wmn7k1TTcI" },
    { title: "Stacks & Queues", id: "Nq7ok-JA57M" },
    { title: "Linked Lists", id: "ZBdE8DElQQU" },
    { title: "Trees", id: "oSWTXtMglKE" },
    { title: "Graphs", id: "M3_pLsDdeuU" }
  ]
};

// Identify which course was clicked
const courseId = localStorage.getItem("currentCourse") || 1;
const videos = videoData[courseId];
const grid = document.getElementById("videoGrid");

// Render video cards
grid.innerHTML = "";
videos.forEach((v, i) => {
  const thumb = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;
  const card = document.createElement("div");
  card.className = "video-card";

  // ✅ new, structured HTML for better layout
  card.innerHTML = `
    <img src="${thumb}" alt="${v.title}">
    <div class="info">
      <div>
        <h4>${v.title}</h4>
        <p id="status-${i}">Not Started</p>
      </div>
      <div class="button-container">
        <button onclick="watchVideo(${i}, '${v.id}')">Watch</button>
      </div>
    </div>
  `;
  grid.appendChild(card);
});

// Progress tracking
let progress = parseFloat(localStorage.getItem(`progress_${courseId}`)) || 0;
updateProgress();

// Function to handle video watching
function watchVideo(index, videoId) {
  window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank");
  document.getElementById(`status-${index}`).textContent = "Completed ✅";

  // update progress only once per video
  const watched = JSON.parse(localStorage.getItem(`watched_${courseId}`)) || [];
  if (!watched.includes(index)) watched.push(index);
  localStorage.setItem(`watched_${courseId}`, JSON.stringify(watched));

  const completedPercent = (watched.length / videos.length) * 100;
  localStorage.setItem(`progress_${courseId}`, completedPercent);
  progress = completedPercent;
  updateProgress();
}

// Function to update the overall progress bar
function updateProgress() {
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");

  progressFill.style.width = `${progress}%`;
  progressText.textContent = `${Math.floor(progress)}%`;
}
