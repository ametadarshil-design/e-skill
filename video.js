// Course data mapping (6 courses)
const courses = {
  1: { // Web Dev
    title: "Full Stack Web Development",
    modules: [
      { title: "HTML", link: "https://www.youtube.com/embed/HcOc7P5BMi4" },
      { title: "CSS", link: "https://www.youtube.com/embed/ESnrn1kAD4E" },
      { title: "JavaScript", link: "https://www.youtube.com/embed/VlPiVmYuoqw" },
      { title: "Node.js", link: "https://www.youtube.com/embed/videoseries?list=PLinedj3B30sDby4Al-i13hQJGQoRQDfPo" },
      { title: "TypeScript", link: "https://www.youtube.com/embed/30LWjhZzg50" },
      { title: "Next.js", link: "https://www.youtube.com/embed/k7o9R6eaSes" },
      { title: "React.js", link: "https://www.youtube.com/embed/RGKi6LSPDLU" },
      { title: "Angular.js", link: "https://www.youtube.com/embed/0LhBvp8qpro" }
    ]
  },
  2: { // UI UX
    title: "UI/UX Design Bootcamp",
    modules: [
      { title: "UI/UX Fundamentals", link: "https://www.youtube.com/embed/videoseries?list=PLpKyNBYcYNJec4bUTVZUqxBQF5ezd96RT" },
      { title: "Framer Fundamentals", link: "https://www.youtube.com/embed/videoseries?list=PL9p5auxyrweNdaSZKq9k7cOcYDzZyR7fc" },
      { title: "Spline 3D", link: "https://www.youtube.com/embed/HKk4oLIzhhM" },
      { title: "Figma Basics", link: "https://www.youtube.com/embed/7dJBDU8HBeQ" }
    ]
  },
  3: { // DSA
    title: "Data Structures & Algorithms",
    modules: [
      { title: "Array", link: "https://www.youtube.com/embed/8wmn7k1TTcI" },
      { title: "Queue", link: "https://www.youtube.com/embed/GX4SbJV7bas" },
      { title: "Stack", link: "https://www.youtube.com/embed/videoseries?list=PLfqMhTWNBTe0b2nM6JHVCnAkhQRGiZMSJ" },
      { title: "Linked List", link: "https://www.youtube.com/embed/Nq7ok-JA57M" },
      { title: "Tree", link: "https://www.youtube.com/embed/oSWTXtMglKE" }
    ]
  },
  4: { // App Dev
    title: "App Development",
    modules: [
      { title: "Android (Kotlin)", link: "https://www.youtube.com/embed/fis26HvvDII" },
      { title: "Flutter Crash Course", link: "https://www.youtube.com/embed/VPvVD8t02U8" },
      { title: "React Native", link: "https://www.youtube.com/embed/0-S5a0eXPoc" },
      { title: "Firebase Integration", link: "https://www.youtube.com/embed/9m5B4JY2KVs" }
    ]
  },
  5: { // AI ML
    title: "AI & Machine Learning",
    modules: [
      { title: "Python for AI", link: "https://www.youtube.com/embed/_uQrJ0TkZlc" },
      { title: "Numpy & Pandas", link: "https://www.youtube.com/embed/2zKXjtpR5cg" },
      { title: "ML Basics", link: "https://www.youtube.com/embed/GwIo3gDZCVQ" },
      { title: "Deep Learning Intro", link: "https://www.youtube.com/embed/aircAruvnKk" },
      { title: "Projects", link: "https://www.youtube.com/embed/PPLop4L2eGk" }
    ]
  },
  6: { // Communication
    title: "Communication & Personality Development",
    modules: [
      { title: "Public Speaking", link: "https://www.youtube.com/embed/tShavGuo0_E" },
      { title: "English Fluency", link: "https://www.youtube.com/embed/zCzTNPX6O_U" },
      { title: "Body Language", link: "https://www.youtube.com/embed/NwXebE6rG8w" },
      { title: "Interview Skills", link: "https://www.youtube.com/embed/E4TNAigFsxQ" }
    ]
  }
};

// Load current course from localStorage
const courseId = localStorage.getItem("currentCourse") || 1;
const course = courses[courseId];

// Sidebar rendering
const sidebar = document.getElementById("moduleList");
sidebar.innerHTML = `<h2>${course.title}</h2>`;

course.modules.forEach((m, i) => {
  const div = document.createElement("div");
  div.classList.add("module");
  div.textContent = `${i + 1}. ${m.title}`;
  div.onclick = () => loadVideo(i);
  sidebar.appendChild(div);
});

let currentIndex = 0;
function loadVideo(index) {
  currentIndex = index;
  const modules = document.querySelectorAll(".module");
  modules.forEach((m, i) => m.classList.toggle("active", i === index));

  document.getElementById("videoFrame").src = course.modules[index].link;
  updateProgress();
  localStorage.setItem(`progress_${courseId}`, ((index + 1) / course.modules.length) * 100);
}

function updateProgress() {
  const percent = ((currentIndex + 1) / course.modules.length) * 100;
  document.getElementById("progressFill").style.width = `${percent}%`;
  document.getElementById("progressPercent").textContent = `${Math.floor(percent)}%`;
}

// Navigation buttons
document.getElementById("nextBtn").onclick = () => {
  if (currentIndex < course.modules.length - 1) loadVideo(currentIndex + 1);
};
document.getElementById("prevBtn").onclick = () => {
  if (currentIndex > 0) loadVideo(currentIndex - 1);
};

// Initial load
loadVideo(0);
