const users = [
  { username: "Fatima", password: "fatima2005" },
  { username: "Aynur", password: "aynur2005" },
  { username: "Sevinc", password: "sevinc2005" },
  { username: "Sevil", password: "sevil2005" },
  { username: "Murad", password: "murad2005" },
  { username: "Xedice", password: "xedice2005" },
  { username: "Zehra", password: "zehra2005" },
  { username: "Sabir", password: "sabir2005" },
  { username: "Malik", password: "malik2005" },
  { username: "Nadir", password: "nadir2005" },
];

function checkLogin() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const user = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (user) {
    alert("Login olundu");
  } else {
    alert("Username və ya password səhvdir ❌");
  }
}
