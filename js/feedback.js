// feedback.js

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");
    const feedbackList = document.querySelector(".feedback-list");

    // Load feedback khi mở trang
    loadFeedbacks();

    // Submit form
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const satisfaction = document.querySelector("#satisfaction").value;
        const feedback = document.querySelector("#feedback").value.trim();

        if (!name || !email || !satisfaction || !feedback) {
            showMessage("⚠️ Vui lòng nhập đầy đủ thông tin!", "error");
            return;
        }

        const data = {
            name,
            email,
            satisfaction,
            feedback
        };

        try {

            // Fake POST API
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/posts",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data)
                }
            );

            const result = await response.json();

            console.log(result);

            // Hiện feedback lên trang
            addFeedbackToPage(data);

            showMessage("💖 Gửi phản hồi thành công!", "success");

            form.reset();

        } catch (error) {
            console.log(error);

            showMessage("❌ Có lỗi xảy ra!", "error");
        }
    });

    // Fake GET API
    async function loadFeedbacks() {

        try {

            const response = await fetch(
                "https://jsonplaceholder.typicode.com/comments?_limit=3"
            );

            const data = await response.json();

            data.forEach(item => {

                const feedbackData = {
                    name: item.name,
                    email: item.email,
                    satisfaction: "Hài lòng",
                    feedback: item.body
                };

                addFeedbackToPage(feedbackData);
            });

        } catch (error) {
            console.log(error);
        }
    }

    // Thêm feedback lên giao diện
    function addFeedbackToPage(data) {

        const card = document.createElement("div");

        card.classList.add("feedback-card");

        card.innerHTML = `
            <h3>${data.name}</h3>
            <p class="email">${data.email}</p>
            <p class="satisfaction">💗 ${data.satisfaction}</p>
            <p class="content">${data.feedback}</p>
        `;

        feedbackList.prepend(card);
    }

    // Message
    function showMessage(message, type) {

        const oldMessage = document.querySelector(".message");

        if (oldMessage) oldMessage.remove();

        const div = document.createElement("div");

        div.className = "message";
        div.innerText = message;

        div.style.marginTop = "15px";
        div.style.padding = "12px";
        div.style.borderRadius = "12px";
        div.style.textAlign = "center";

        if (type === "success") {
            div.style.background = "#ffe6f0";
            div.style.color = "#d86b9b";
        } else {
            div.style.background = "#fff0f0";
            div.style.color = "#e74c3c";
        }

        form.appendChild(div);

        setTimeout(() => {
            div.remove();
        }, 3000);
    }

});