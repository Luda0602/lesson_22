let count = 0;

function onLoadColor() {
  const colorPicker = document.getElementById(
    "colorPicker",
  ) as HTMLInputElement;
  const countText = document.getElementById("count") as HTMLSpanElement;

  const savedColor = localStorage.getItem("bgColor");

  if (savedColor) {
    document.body.style.backgroundColor = savedColor;
    colorPicker.value = savedColor;
  }

  countText.innerText = count.toString();
}

function onColorChange() {
  const colorPicker = document.getElementById(
    "colorPicker",
  ) as HTMLInputElement;
  const countText = document.getElementById("count") as HTMLSpanElement;

  const color = colorPicker.value;

  document.body.style.backgroundColor = color;
  localStorage.setItem("bgColor", color);

  count++;
  countText.innerText = count.toString();
}

window.onload = function () {
  onLoadColor();

  const colorPicker = document.getElementById(
    "colorPicker",
  ) as HTMLInputElement;
  colorPicker.oninput = onColorChange;
};
