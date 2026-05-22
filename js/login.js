const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');
let registerForm = document.querySelector('.register');
let loginForm = document.querySelector('.login');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});



// dăng ký

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let username = registerForm.querySelector('input[type="text"]').value.trim();
    let email = registerForm.querySelector('input[type="email"]').value.trim();
    let password = registerForm.querySelector('input[type="password"]').value.trim();

    let lowerCaseLetter = /[a-z]/g;
    let upperCaseLetter = /[A-Z]/g;
    let numbers = /[0-9]/g;

    // kiểm tra tài khoản & mật khẩu
    if (username.length < 6) {
        alert("Tài khoản phải ít nhất 6 ký tự.");
    }
    else if (password.length < 8) {
        alert("Mật khẩu phải ít nhất 8 ký tự.");
    }
    else if (!password.match(lowerCaseLetter)) {
        alert("Mật khẩu phải có kí tự viết thường.");
    }
    else if (!password.match(upperCaseLetter)) {
        alert("Mật khẩu phải có kí tự viết hoa.");
    }
    else if (!password.match(numbers)) {
        alert("Mật khẩu phải có kí tự số.");
    }
        else {
        let users = JSON.parse(localStorage.getItem("users")) || [];

        users.push({ email, password, username });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Người dùng tạo thành công, hãy đăng nhập!!!");

        const formElement = registerForm.tagName === 'FORM' ? registerForm : registerForm.querySelector('form');
        
        if (formElement && typeof formElement.reset === 'function') {
            formElement.reset();
        } else {
            registerForm.querySelectorAll('input').forEach(input => input.value = '');
        }

        container.classList.remove("active");
    }
});


// đăng nhập

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let email = loginForm.querySelector('input[type="email"]').value.trim();
    let password = loginForm.querySelector('input[type="password"]').value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let foundUser = users.find((user) => user.email === email);

    if (!foundUser) {
        alert("No user found!");
        return;
    }

    // kiểm tra mật khẩu

   


    if (foundUser.password !== password) {
        alert("Sai mật khẩu!");
        return;
    }

    alert(`Xin chào ${foundUser.username}`);


    localStorage.setItem("currentUser", JSON.stringify(foundUser));

    loginForm.reset();

    // Chuyển trang 
    location.href = "./index.html";
});