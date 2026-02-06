const daySelect = document.getElementById("day");
const monthSelect = document.getElementById("month");
const yearInput = document.getElementById("year");
const checkBtn = document.getElementById("checkBtn");
const output = document.getElementById("output");

// Haqiqiy tug‘ilgan sana
const REAL_DAY = 29;
const REAL_MONTH = 7; // sentabr
const REAL_YEAR = 2010;

// 1. Kunlarni 1 dan 31 gacha qo‘shamiz
function fillDays(n = 31) {
  daySelect.innerHTML = "";
  for (let i = 1; i <= n; i++) {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = i;
    daySelect.appendChild(opt);
  }
}
fillDays();

// 2. Oydagi kunlar sonini hisoblash
function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

// 3. Oy yoki yil o‘zgarsa, kunlarni yangilash
function updateDays() {
  const year = parseInt(yearInput.value)=2000;
  const month = parseInt(monthSelect.value)=1;
  const maxDay = daysInMonth(year, month);
  fillDays(maxDay);
}
monthSelect.addEventListener("change", updateDays);
yearInput.addEventListener("input", updateDays);

// 4. Tugma bosilganda tekshirish
checkBtn.addEventListener("click", () => {
  const day = parseInt(daySelect.value);
  const month = parseInt(monthSelect.value);
  const year = parseInt(yearInput.value);

  const maxDay = daysInMonth(year, month);
  if (day < 1 || day > maxDay) {
    output.textContent = "Bunday sana mavjud emas";
    output.className = "error";
    return;
  }

  if (day === REAL_DAY && month === REAL_MONTH && year === REAL_YEAR) {
    output.textContent = "Sana to‘g‘ri! 🎉";
    output.className = "success";
  } else {
    output.textContent = "Bunday sana mavjud emas";
    output.className = "error";
  }
});