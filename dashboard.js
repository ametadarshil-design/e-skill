// --- Skill-E Courses Page ---

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    desc: "Learn HTML, CSS, JavaScript, React, and Node.js step-by-step.",
    access: "Access until 24 Mar 2027",
    img: "web-dev.jpg", // ✅ your downloaded image file
    progress: 45
  },
  {
    id: 2,
    title: "UI & UX Design",
    desc: "Master Figma, Framer, and principles of clean design.",
    access: "Access until 19 Nov 2026",
    img: "UI_and_UX_Design.webp", // ✅ your downloaded image file
    progress: 20
  },
  {
    id: 3,
    title: "Data Structures & Algorithms",
    desc: "Master arrays, stacks, queues, trees, and more.",
    access: "Access until 19 Jan 2027",
    img: "dsa.jpg", // ✅ your downloaded image file
    progress: 0
  }
];

const container = document.getElementById("courseContainer");

// Generate course cards dynamically
courses.forEach(c => {
  const card = document.createElement("div");
  card.className = "course-card";

  card.innerHTML = `
    <div class="access">${c.access}</div>
    <img src="${c.img}" alt="${c.title}" class="course-img">
    <div class="course-content">
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <p><strong>${c.progress}% Complete</strong></p>
    </div>
  `;

  // When you click a card → go to dark course detail page
  card.onclick = () => {
    localStorage.setItem("currentCourse", c.id);
    window.location.href = "course-detail.html";
  };

  container.appendChild(card);
});
