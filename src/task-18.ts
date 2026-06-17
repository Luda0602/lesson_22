const colorPicker = document.getElementById("colorPicker") as HTMLInputElement;
const countText = document.getElementById("count") as HTMLSpanElement;

let count: number = 0;

// Відновлюємо збережений колір
const savedColor = localStorage.getItem("bgColor");

if (savedColor) {
  document.body.style.backgroundColor = savedColor;
  colorPicker.value = savedColor;
}

// Зміна кольору
colorPicker.addEventListener("input", () => {
  const color = colorPicker.value;

  document.body.style.backgroundColor = color;

  // Зберігаємо колір
  localStorage.setItem("bgColor", color);

  // Рахуємо зміни за поточний сеанс
  count++;
  countText.textContent = count.toString();
});
