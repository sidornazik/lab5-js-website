// 1. localStorage: збереження та виведення інфо про систему
const systemInfo = `ОС: ${navigator.platform}, Браузер: ${navigator.userAgent}`;
localStorage.setItem("userSystem", systemInfo);
document.getElementById("storage-info").innerText = "Система (localStorage): " + localStorage.getItem("userSystem");

// 2. Завантаження коментарів (Варіант 19)
fetch("https://jsonplaceholder.typicode.com/posts/19/comments")
    .then(response => response.json())
    .then(comments => {
        const commentSection = document.createElement("section");
        commentSection.innerHTML = "<h2>Відгуки роботодавців (API)</h2>";
        comments.forEach(c => {
            const div = document.createElement("div");
            div.style.borderBottom = "1px solid #ddd";
            div.style.padding = "10px 0";
            div.innerHTML = `<strong>${c.name}</strong> (${c.email})<p>${c.body}</p>`;
            commentSection.appendChild(div);
        });
        document.querySelector("main").appendChild(commentSection);
    });

// 3. Модальне вікно через 1 хвилину
setTimeout(() => {
    document.getElementById("modal").style.display = "block";
}, 60000);

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// 4. Перемикання тем
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// Автоматична зміна теми (07:00 - 21:00 день)
const hour = new Date().getHours();
if (hour < 7 || hour >= 21) {
    document.body.classList.add("dark");
}