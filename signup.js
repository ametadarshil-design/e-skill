document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document
    .getElementById("confirmPassword")
    .value.trim();

  // === Test Case 1: Empty Fields ===
  if (!name || !email || !password || !confirmPassword) {
    alert("⚠️ Please fill in all fields.");
    return;
  }

  // === Test Case 2: Invalid Email Format ===
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("🚫 Please enter a valid email address.");
    return;
  }

  // === Test Case 3: Weak Password ===
  // === Test Case 3: Weak Password ===
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
if (!passwordPattern.test(password)) {
  alert(
    "❌ Password must be at least 8 characters long and include:\n• One uppercase letter\n• One lowercase letter\n• One number\n• One special character"
  );
  return;
}


  // === Test Case 4: Password Mismatch ===
  if (password !== confirmPassword) {
    alert("⚠️ Passwords do not match. Please re-enter.");
    return;
  }

  // === Retrieve Existing Users (Array) ===
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // === Test Case 5: Email Already Registered ===
  const existingUser = users.find((user) => user.email === email);
  if (existingUser) {
    alert("⚠️ This email is already registered. Please login instead.");
    return;
  }

  // === Success Case: Save New User ===
  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  alert("✅ Account created successfully! You can now log in.");
  window.location.href = "login.html";
});
