// Load saved progress
const courseTitles = [
  "Web Development", "UI/UX Design", "Data Structures",
  "App Development", "AI & ML", "Communication Skills"
];

let totalCourses = 0, totalProgress = 0, totalVideos = 0;
const progressData = [];

// simulate total videos (random between 5-10 each)
courseTitles.forEach((title, i) => {
  const progress = parseFloat(localStorage.getItem(`progress_${i + 1}`)) || 0;
  if (progress > 0) totalCourses++;
  totalProgress += progress;
  progressData.push(progress);
  totalVideos += Math.floor(progress / 20); // roughly one per 20%
});

// Stats
const avgProgress = Math.floor(totalProgress / courseTitles.length);
document.getElementById("totalCourses").textContent = totalCourses;
document.getElementById("avgProgress").textContent = avgProgress + "%";
document.getElementById("totalVideos").textContent = totalVideos;

// Learning streak (fake simulation)
let streak = localStorage.getItem("streak") || 0;
streak = parseInt(streak);
document.getElementById("streak").textContent = `🔥 ${streak} Days`;

// Simulate streak increment each visit
streak++;
localStorage.setItem("streak", streak);

// Chart colors
const colors = ["#4b6cb7", "#182848", "#5c7af1", "#3c91e6", "#5d2e8c", "#f4b400"];

// BAR CHART: course-wise progress
const ctxBar = document.getElementById("barChart").getContext("2d");
new Chart(ctxBar, {
  type: "bar",
  data: {
    labels: courseTitles,
    datasets: [{
      label: "Completion % per Course",
      data: progressData,
      backgroundColor: colors,
      borderRadius: 8
    }]
  },
  options: {
    scales: {
      y: { beginAtZero: true, max: 100 }
    },
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: "#182848", color: "#fff" }
    }
  }
});

// PIE CHART: time spent simulation
const ctxPie = document.getElementById("pieChart").getContext("2d");
new Chart(ctxPie, {
  type: "pie",
  data: {
    labels: courseTitles,
    datasets: [{
      data: progressData.map(v => v + Math.random() * 10),
      backgroundColor: colors
    }]
  },
  options: {
    plugins: { legend: { position: "bottom" } }
  }
});
// 🟢 Skill-E Analytics Logic

document.addEventListener("DOMContentLoaded", () => {
  const ctx = document.getElementById("progressChart");
  const summaryList = document.getElementById("summaryList");

  // Pull progress from localStorage
  const courses = [
    { name: "Web Development", key: "progress_1" },
    { name: "UI/UX Design", key: "progress_2" },
    { name: "Data Structures", key: "progress_3" },
    { name: "App Development", key: "progress_4" },
    { name: "AI & ML", key: "progress_5" },
    { name: "Communication Skills", key: "progress_6" }
  ];

  const labels = [];
  const data = [];

  courses.forEach(course => {
    const progress = parseFloat(localStorage.getItem(course.key)) || 0;
    labels.push(course.name);
    data.push(progress);
  });

// Detect if the page is currently in dark mode
function isDarkMode() {
  return document.body.classList.contains("dark-mode");
}

// Define theme-based colors
function getChartColors() {
  if (isDarkMode()) {
    return {
      text: "#fff",
      grid: "rgba(255, 255, 255, 0.1)",
      background: [
        "#60a5fa", "#34d399", "#f87171", "#fbbf24", "#a78bfa", "#f472b6"
      ]
    };
  } else {
    return {
      text: "#222",
      grid: "rgba(0, 0, 0, 0.1)",
      background: [
        "#3b82f6", "#10b981", "#ef4444", "#f59e0b", "#8b5cf6", "#ec4899"
      ]
    };
  }
}

function renderChart() {
  const colors = getChartColors();

  new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Progress (%)",
        data,
        borderWidth: 1,
        backgroundColor: colors.background,
        borderColor: "#222"
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: { color: colors.text },
          grid: { color: colors.grid }
        },
        x: {
          ticks: { color: colors.text },
          grid: { display: false }
        }
      },
      plugins: {
        legend: {
          labels: { color: colors.text }
        }
      }
    }
  });
}

// 🟢 Initial chart render
renderChart();

// 🟣 Re-render on theme toggle
const themeIcon = document.getElementById("themeIcon");
if (themeIcon) {
  themeIcon.addEventListener("click", () => {
    setTimeout(() => {
      // Clear previous chart canvas and re-render
      ctx.getContext("2d").clearRect(0, 0, ctx.width, ctx.height);
      renderChart();
    }, 200);
  });
}


  // 🟡 Summary List
  summaryList.innerHTML = labels.map((name, i) => `
    <li><strong>${name}</strong>: ${data[i]}% completed</li>
  `).join("");
});
