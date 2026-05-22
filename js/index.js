// Lấy user hiện tại
let currentUser = localStorage.getItem("currentUser");

// Nếu chưa đăng nhập
if (currentUser === null) {
    window.location.href = "./login.html";
}

// Logout
const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();

        localStorage.removeItem("currentUser");

        window.location.href = "./login.html";
    });
}



const usernameDisplay = document.getElementById("username-display");

if (usernameDisplay && currentUser) {
    usernameDisplay.textContent = currentUser.username;
}