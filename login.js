document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // === Test Case 1: Empty Fields ===
  if (!email || !password) {
    alert("⚠️ Please fill in both email and password.");
    return;
  }

  // === Test Case 2: Invalid Email Format ===
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("🚫 Please enter a valid email address (example: name@gmail.com)");
    return;
  }

  // === Retrieve all users from localStorage ===
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // === Test Case 3: No user registered yet ===
  if (users.length === 0) {
    alert("⚠️ No account found. Please sign up first.");
    return;
  }

  // === Find user with matching credentials ===
  const loggedInUser = users.find(
    (user) => user.email === email && user.password === password
  );

  // === Test Case 4: Invalid Credentials ===
  if (!loggedInUser) {
    alert("❌ Invalid email or password. Please try again.");
    return;
  }

  // === Success Case ===
  localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
  alert(`✅ Welcome back, ${loggedInUser.name}!`);
  window.location.href = "dashboard.html"; // change to your destination page
});
