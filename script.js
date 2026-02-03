const display = document.getElementById("display");
const themeBtn = document.getElementById("themeBtn");
const historyPanel = document.getElementById("historyPanel");
const historyList = document.getElementById("historyList");

let themeIndex = 1;
let history = [];

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const expr = display.value.replace(/%/g, "/100");
    const result = eval(expr);

    history.unshift(`${display.value} = ${result}`);
    if (history.length > 6) history.pop();
    updateHistory();

    display.value = result;
  } catch {
    display.value = "oops 👉👈";
  }
}

/* history */
function toggleHistory() {
  historyPanel.style.display =
    historyPanel.style.display === "block" ? "none" : "block";
}

function updateHistory() {
  historyList.innerHTML = "";
  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    li.onclick = () => {
      display.value = item.split("=")[1].trim();
    };
    historyList.appendChild(li);
  });
}

/* theme switch */
function switchTheme() {
  document.body.classList.remove(`theme-${themeIndex}`);
  themeIndex = themeIndex === 3 ? 1 : themeIndex + 1;
  document.body.classList.add(`theme-${themeIndex}`);

  themeBtn.textContent =
    themeIndex === 1 ? "🌸" :
    themeIndex === 2 ? "🍑" : "🌙";
}

/* keyboard */
document.addEventListener("keydown", e => {
  if ("0123456789+-*/.%".includes(e.key)) append(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") deleteLast();
  if (e.key === "Escape") clearDisplay();
});
