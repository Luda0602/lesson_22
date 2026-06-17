"use strict";
// Отримуємо список справ із localStorage
let tasks = JSON.parse(localStorage.getItem("tasks") || "null");
// Якщо списку немає — створюємо початковий
if (!tasks) {
    tasks = [
        "Вивчити TypeScript",
        "Зробити домашнє завдання",
        "Піти на прогулянку",
        "Почитати книгу",
    ];
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
// Кожні 10 секунд показуємо випадкову справу
setInterval(() => {
    // Якщо справ не залишилось
    if (tasks.length === 0) {
        alert("Усі справи виконані!");
        return;
    }
    // Випадковий індекс
    const randomIndex = Math.floor(Math.random() * tasks.length);
    // Випадкова справа
    const task = tasks[randomIndex];
    // Питаємо користувача
    const isDone = confirm(`Виконати справу: ${task}?`);
    // Якщо натиснули ОК — видаляємо справу
    if (isDone) {
        tasks.splice(randomIndex, 1);
        // Оновлюємо localStorage
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
}, 10000);
//# sourceMappingURL=task-19.js.map