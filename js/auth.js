// تسجيل دخول Front-end فقط: البيانات محفوظة في المتصفح (localStorage)
const Auth = (function () {
  const USERS = "elitehomes-users";
  const SESSION = "elitehomes-session";

  function read(storage, key) {
    try { return JSON.parse(storage.getItem(key)); } catch (error) { return null; }
  }
  function getUsers() {
    const users = read(localStorage, USERS);
    return Array.isArray(users) ? users : [];
  }
  async function hash(text) {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  function currentUser() {
    return read(sessionStorage, SESSION) || read(localStorage, SESSION);
  }
  function logout() {
    sessionStorage.removeItem(SESSION);
    localStorage.removeItem(SESSION);
  }
  function startSession(user, remember) {
    logout();
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(SESSION, JSON.stringify({ name: user.name, email: user.email }));
  }
  async function register(name, email, password, remember) {
    email = email.trim().toLowerCase();
    const users = getUsers();
    if (users.some((u) => u.email === email)) throw new Error("This email already has an account. Sign in instead.");
    const user = { name: name.trim(), email: email, password: await hash(password) };
    users.push(user);
    localStorage.setItem(USERS, JSON.stringify(users));
    startSession(user, remember);
  }
  async function login(email, password, remember) {
    email = email.trim().toLowerCase();
    const hashed = await hash(password);
    const user = getUsers().find((u) => u.email === email && u.password === hashed);
    if (!user) throw new Error("Wrong email or password.");
    startSession(user, remember);
  }
  return { currentUser, register, login, logout };
})();

// تحديث الـ navbar في الصفحة الرئيسية بعد تسجيل الدخول
(function () {
  const item = document.getElementById("authItem");
  const user = Auth.currentUser();
  if (!item || !user) return;

  item.className = "nav-item d-flex flex-column flex-lg-row align-items-lg-center gap-lg-2";
  item.innerHTML = '<span class="navbar-text fw-bold"></span><button class="nav-link" type="button">Logout</button>';
  item.querySelector("span").textContent = "Hi, " + user.name.split(" ")[0];
  item.querySelector("button").addEventListener("click", function () {
    Auth.logout();
    location.reload();
  });

  // ملء بيانات فورم التواصل تلقائياً
  const parts = user.name.split(/\s+/);
  document.getElementById("firstName").value = parts[0];
  document.getElementById("lastName").value = parts.slice(1).join(" ");
  document.getElementById("email").value = user.email;
})();
