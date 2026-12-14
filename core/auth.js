



const Auth = {
  getUsers() {
    return JSON.parse(localStorage.getItem("fz_users") || "[]");
  },

  
  saveUsers(users) {
    localStorage.setItem("fz_users", JSON.stringify(users));
  },

  getCurrentUser() {
    const email = localStorage.getItem("fz_current");
    if (!email) return null;
    return this.getUsers().find(u => u.email === email) || null;
  },

  
  setCurrentUser(email) {
    localStorage.setItem("fz_current", email);
  },

  logout() {
    localStorage.removeItem("fz_current");
    window.location.href = window.location.pathname.includes("/pages/")
      ? "login.html"
      : "pages/login.html";
  }
};
