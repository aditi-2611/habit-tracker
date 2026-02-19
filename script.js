/* DAILY QUOTES */
const quotes = [
  "Discipline beats motivation.",
  "Small habits create big results.",
  "Consistency is the key to success.",
  "Progress, not perfection.",
  "Show up every day."
];

const quoteBox = document.getElementById("quote");
if (quoteBox) {
  const today = new Date().getDate();
  quoteBox.innerText = quotes[today % quotes.length];
}

/* HABITS STORAGE */
let habits = JSON.parse(localStorage.getItem("habits")) || [];

function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

/* ADD HABIT */
function addHabit() {
  const input = document.getElementById("habitInput");
  if (!input || !input.value.trim()) return;

  habits.push({
    name: input.value.trim(),
    completedDates: []
  });

  input.value = "";
  saveHabits();
  renderHabits();
  renderProgress();
}

/* EDIT HABIT */
function editHabit(index) {
  const newName = prompt("Edit your habit:", habits[index].name);
  if (newName && newName.trim() !== "") {
    habits[index].name = newName.trim();
    saveHabits();
    renderHabits();
    renderProgress();
  }
}

/* RESET HABIT */
function resetHabit(index) {
  const confirmReset = confirm("Reset all progress for this habit?");
  if (!confirmReset) return;

  habits[index].completedDates = [];
  saveHabits();
  renderHabits();
  renderProgress();
}

/* DELETE HABIT */
function deleteHabit(index) {
  const confirmDelete = confirm("Are you sure you want to delete this habit?");
  if (!confirmDelete) return;

  habits.splice(index, 1);
  saveHabits();
  renderHabits();
  renderProgress();
}

/* MARK DONE (ONCE PER DAY) */
function markDone(index) {
  const today = new Date().toISOString().split("T")[0];

  if (habits[index].completedDates.includes(today)) {
    alert("Habit already completed today!");
    return;
  }

  habits[index].completedDates.push(today);
  saveHabits();
  renderProgress();
}

/* LAST 7 DAYS */
function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(date.toISOString().split("T")[0]);
  }
  return days;
}

/* RENDER HABITS */
function renderHabits() {
  const habitList = document.getElementById("habitList");
  if (!habitList) return;

  habitList.innerHTML = "";

  habits.forEach((habit, index) => {
    const div = document.createElement("div");
    div.className = "habit";

    div.innerHTML = `
      <span>${habit.name}</span>
      <div class="habit-actions">
        <button class="done-btn" onclick="markDone(${index})">Done</button>
        <button class="edit-btn" onclick="editHabit(${index})">Edit</button>
        <button class="reset-btn" onclick="resetHabit(${index})">Reset</button>
        <button class="delete-btn" onclick="deleteHabit(${index})">Delete</button>
      </div>
    `;

    habitList.appendChild(div);
  });
}

/* RENDER PROGRESS */
function renderProgress() {
  const progressTable = document.getElementById("progressTable");
  if (!progressTable) return;

  habits = JSON.parse(localStorage.getItem("habits")) || [];
  const days = getLast7Days();

  let html = `
    <div class="row header">
      <div>Habit</div>
      ${days.map(d =>
        `<div>${new Date(d).toLocaleDateString("en-US", { weekday: "short" })}</div>`
      ).join("")}
    </div>
  `;

  habits.forEach(habit => {
    html += `
      <div class="row">
        <div>${habit.name}</div>
        ${days.map(d =>
          habit.completedDates.includes(d)
            ? `<div class="dot active"></div>`
            : `<div class="dot"></div>`
        ).join("")}
      </div>
    `;
  });

  progressTable.innerHTML = html;

  /* STATS */
  document.getElementById("totalHabits").innerText = habits.length;

  const totalCompleted = habits.reduce(
    (sum, habit) => sum + habit.completedDates.length,
    0
  );

  document.getElementById("totalStreak").innerText = totalCompleted;

  document.getElementById("completion").innerText =
    habits.length ? Math.round(totalCompleted / habits.length) + " days" : "0 days";
}

renderHabits();
renderProgress();
