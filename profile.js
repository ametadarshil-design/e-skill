// Get user info from localStorage
const email = localStorage.getItem("userEmail") || "guest@example.com";
document.getElementById("userEmail").textContent = email;
document.getElementById("userName").textContent = email.split("@")[0];

// Course mapping (6 courses)
const courses = [
  "Web Development",
  "UI/UX Design",
  "Data Structures",
  "App Development",
  "AI & ML",
  "Communication Skills"
];

// Get progress for each course
const grid = document.getElementById("progressGrid");
let totalProgress = 0;

courses.forEach((course, index) => {
  const progress = parseFloat(localStorage.getItem(`progress_${index + 1}`)) || 0;
  totalProgress += progress;

  const card = document.createElement("div");
  card.classList.add("course-progress");

  const rotation = (progress / 100) * 360;

  card.innerHTML = `
    <h3>${course}</h3>
    <div class="progress-circle">
      <div class="progress-fill" style="transform: rotate(${rotation}deg);"></div>
    </div>
    <p>${Math.floor(progress)}% Completed</p>
  `;

  grid.appendChild(card);
});

// Overall Progress
const average = Math.floor(totalProgress / courses.length);
document.getElementById("overallProgress").innerHTML = `🌟 Overall Progress: <strong>${average}%</strong>`;

// Reset Progress
document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Are you sure you want to reset your progress?")) {
    courses.forEach((c, i) => localStorage.removeItem(`progress_${i + 1}`));
    alert("Progress reset successfully!");
    location.reload();
  }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "login.html";
});
// 🟡 Auto-fetch Course Progress from localStorage
const courseProgressMap = [
  { id: 1, title: "Web Development" },
  { id: 2, title: "UI/UX Design" },
  { id: 3, title: "Data Structures" },
  { id: 4, title: "App Development" },
  { id: 5, title: "AI & ML" },
  { id: 6, title: "Communication Skills" }
];

function updateProfileProgress() {
  let total = 0;
  courseProgressMap.forEach((course, index) => {
    const value = parseFloat(localStorage.getItem(`progress_${course.id}`)) || 0;
    total += value;

    const label = document.getElementById(`label-${index + 1}`);
    if (label) label.textContent = `${value}% Completed`;

    const circle = document.getElementById(`circle-${index + 1}`);
    if (circle) {
      const radius = circle.r.baseVal.value;
      const circumference = 2 * Math.PI * radius;
      circle.style.strokeDasharray = `${circumference} ${circumference}`;
      circle.style.strokeDashoffset = circumference;
      const offset = circumference - (value / 100) * circumference;
      circle.style.strokeDashoffset = offset;
    }
  });

  const overall = (total / courseProgressMap.length).toFixed(1);
  const overallEl = document.getElementById("overallProgress");
  if (overallEl) overallEl.textContent = `${overall}%`;
}

// 🟢 Call function on page load
updateProfileProgress();

// 🟣 Optional: Reset Progress Button Support
const resetBtn = document.getElementById("resetProgress");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (confirm("Do you really want to reset all course progress?")) {
      courseProgressMap.forEach(c => {
        localStorage.removeItem(`progress_${c.id}`);
      });
      updateProfileProgress();
    }
  });
}
// 🟢 Set default or saved avatar
const avatarImg = document.querySelector(".avatar");
const savedAvatar = localStorage.getItem("userAvatar");

if (avatarImg) {
  avatarImg.src = savedAvatar ? savedAvatar : "walter.jpeg";
}
