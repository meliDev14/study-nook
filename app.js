/* -----------------------------------------------------------
   MY STUDY NOOK
   Shared JavaScript for all four pages.
   Tasks and theme are stored in localStorage.
------------------------------------------------------------ */

const THEMES = {
  pink: {
    name: "Pastel Pink",
    main: "#e9a9b7", dark: "#b96e80", light: "#fff0f3", pale: "#fff8fa", mid: "#f7cbd3",
    highlights: ["#f8d7df", "#f5c5d0", "#efb4c2", "#fbe5e9"]
  },
  peach: {
    name: "Pastel Peach",
    main: "#edb08e", dark: "#b87555", light: "#fff0e8", pale: "#fff9f5", mid: "#f5cdbb",
    highlights: ["#f9d8c7", "#f5c8b1", "#efbda2", "#fde7dc"]
  },
  yellow: {
    name: "Pastel Butter",
    main: "#e7c56d", dark: "#9c7d2e", light: "#fff8dc", pale: "#fffdf2", mid: "#f2dfa0",
    highlights: ["#faedb6", "#f7e29a", "#efd37e", "#fff3cc"]
  },
  mint: {
    name: "Pastel Mint",
    main: "#9bcdbb", dark: "#5c927d", light: "#e9f7f1", pale: "#f7fcfa", mid: "#c3e4d6",
    highlights: ["#d9f0e6", "#c5e6d8", "#b1dac9", "#e8f7f0"]
  },
  sage: {
    name: "Pastel Sage",
    main: "#aebe91", dark: "#718052", light: "#f0f5e7", pale: "#fafcf6", mid: "#d4dfc2",
    highlights: ["#e2eacb", "#d3e0b9", "#c5d5a7", "#edf2df"]
  },
  blue: {
    name: "Pastel Sky",
    main: "#9fc8e2", dark: "#5d88a4", light: "#eaf5fb", pale: "#f8fcff", mid: "#c6e0ee",
    highlights: ["#dceef7", "#c9e4f1", "#b6d9eb", "#eaf6fb"]
  },
  lavender: {
    name: "Pastel Lavender",
    main: "#b9acd9", dark: "#7d6b9f", light: "#f2eff9", pale: "#fbfaff", mid: "#d9d1eb",
    highlights: ["#e5def3", "#d8ccec", "#cabde3", "#eeeaf7"]
  },
  lilac: {
    name: "Pastel Lilac",
    main: "#d0a9d2", dark: "#986b9b", light: "#f8eef8", pale: "#fdf9fd", mid: "#e5cbe6",
    highlights: ["#f0dcf0", "#e7cde7", "#ddbddf", "#f7e9f7"]
  },
  cream: {
    name: "Pastel Cream",
    main: "#d7bd91", dark: "#987c4f", light: "#fbf3e5", pale: "#fffdf8", mid: "#ead9b9",
    highlights: ["#f5e8cf", "#eeddbd", "#e5cfaa", "#faf1df"]
  }
};

const STORAGE = {
  theme: "studyNookTheme",
  tasks: "studyNookTasks"
};

function getThemeKey() {
  return localStorage.getItem(STORAGE.theme) || "pink";
}

function getTheme() {
  return THEMES[getThemeKey()] || THEMES.pink;
}

function applyTheme() {
  const theme = getTheme();
  const root = document.documentElement;

  root.style.setProperty("--theme", theme.main);
  root.style.setProperty("--theme-dark", theme.dark);
  root.style.setProperty("--theme-light", theme.light);
  root.style.setProperty("--theme-pale", theme.pale);
  root.style.setProperty("--theme-mid", theme.mid);

  document.body.dataset.theme = getThemeKey();

  const page = document.body.dataset.page;
  document.querySelectorAll(".nav a").forEach(link => {
    link.classList.toggle("active", link.dataset.nav === page);
  });
}

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE.tasks)) || [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE.tasks, JSON.stringify(tasks));
}

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString(undefined, {
    weekday: "long", month: "long", day: "numeric", year: "numeric"
  });
}

function formatShortDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function formatTime(timeString) {
  if (!timeString) return "No time set";
  const [h, m] = timeString.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

function escapeHtml(value = "") {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

/* -----------------------------
   TO-DO PAGE
------------------------------ */

function initTodo() {
  const form = document.getElementById("taskForm");
  if (!form) return;

  const taskId = document.getElementById("taskId");
  const title = document.getElementById("taskTitle");
  const date = document.getElementById("taskDate");
  const time = document.getElementById("taskTime");
  const details = document.getElementById("taskDetails");
  const heading = document.getElementById("editorHeading");
  const saveBtn = document.getElementById("saveTaskBtn");
  const cancelBtn = document.getElementById("cancelEditBtn");

  const today = new Date().toISOString().slice(0, 10);
  date.value = today;

  document.querySelectorAll(".toolbar [data-command]").forEach(btn => {
    btn.addEventListener("mousedown", e => e.preventDefault());
    btn.addEventListener("click", () => {
      details.focus();
      document.execCommand(btn.dataset.command, false, null);
    });
  });

  document.getElementById("fontSize").addEventListener("change", e => {
    details.focus();
    document.execCommand("fontSize", false, e.target.value);
  });

  const highlightButton = document.getElementById("highlightButton");
  const palette = document.getElementById("highlightPalette");

  highlightButton.addEventListener("click", e => {
    e.stopPropagation();
    palette.classList.toggle("open");
  });

  document.addEventListener("click", () => palette.classList.remove("open"));

  const theme = getTheme();
  theme.highlights.forEach(color => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "color-dot";
    dot.style.background = color;
    dot.title = "Highlight";
    dot.addEventListener("mousedown", e => e.preventDefault());
    dot.addEventListener("click", e => {
      e.stopPropagation();
      details.focus();
      document.execCommand("hiliteColor", false, color);
      palette.classList.remove("open");
    });
    palette.appendChild(dot);
  });

  document.getElementById("newTaskBtn").addEventListener("click", () => resetEditor());

  cancelBtn.addEventListener("click", resetEditor);

  form.addEventListener("submit", e => {
    e.preventDefault();

    const tasks = loadTasks();
    const data = {
      id: taskId.value || makeId(),
      title: title.value.trim(),
      date: date.value,
      time: time.value,
      details: details.innerHTML.trim(),
      completed: false,
      createdAt: Date.now()
    };

    if (!data.title || !data.date) return;

    const existingIndex = tasks.findIndex(t => t.id === data.id);

    if (existingIndex >= 0) {
      data.completed = tasks[existingIndex].completed;
      data.createdAt = tasks[existingIndex].createdAt || Date.now();
      tasks[existingIndex] = data;
    } else {
      tasks.push(data);
    }

    saveTasks(tasks);
    resetEditor();
    renderTasks();
  });

  document.getElementById("clearCompletedBtn").addEventListener("click", () => {
    const remaining = loadTasks().filter(task => !task.completed);
    saveTasks(remaining);
    renderTasks();
  });

  renderTasks();
  loadTaskFromUrl();

  function resetEditor() {
    form.reset();
    taskId.value = "";
    date.value = new Date().toISOString().slice(0, 10);
    details.innerHTML = "";
    heading.textContent = "Create a task";
    saveBtn.textContent = "Save task";
    cancelBtn.classList.add("hidden");
  }

  function editTask(id) {
    const task = loadTasks().find(t => t.id === id);
    if (!task) return;

    taskId.value = task.id;
    title.value = task.title;
    date.value = task.date;
    time.value = task.time || "";
    details.innerHTML = task.details || "";
    heading.textContent = "Edit task";
    saveBtn.textContent = "Update task";
    cancelBtn.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function loadTaskFromUrl() {
    const params = new URLSearchParams(location.search);
    const id = params.get("edit");
    const day = params.get("date");

    if (id) editTask(id);
    else if (day) date.value = day;
  }

  function renderTasks() {
    const container = document.getElementById("taskGroups");
    const empty = document.getElementById("emptyTasks");
    const count = document.getElementById("taskCount");
    let tasks = loadTasks();

    tasks.sort((a, b) => {
      const aa = `${a.date} ${a.time || "99:99"}`;
      const bb = `${b.date} ${b.time || "99:99"}`;
      return aa.localeCompare(bb);
    });

    count.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
    container.innerHTML = "";
    empty.style.display = tasks.length ? "none" : "block";

    const groups = {};
    tasks.forEach(task => {
      if (!groups[task.date]) groups[task.date] = [];
      groups[task.date].push(task);
    });

    Object.keys(groups).sort().forEach(day => {
      const group = document.createElement("div");
      group.className = "task-group";
      group.innerHTML = `<div class="group-title">${escapeHtml(formatDate(day))}</div>`;

      groups[day].forEach(task => {
        const row = document.createElement("div");
        row.className = "task-row";
        row.innerHTML = `
          <button class="check ${task.completed ? "done" : ""}" data-action="complete" data-id="${task.id}">
            ${task.completed ? "✓" : ""}
          </button>
          <div class="task-main">
            <h3 class="${task.completed ? "done-text" : ""}">${escapeHtml(task.title)}</h3>
            <div class="task-time">♡ ${escapeHtml(formatTime(task.time))}</div>
            <div class="task-content ${task.completed ? "done-text" : ""}">${task.details || "<span>No extra details.</span>"}</div>
          </div>
          <div class="task-actions">
            <button class="tiny-action" title="Edit" data-action="edit" data-id="${task.id}">✎</button>
            <button class="tiny-action" title="Delete" data-action="delete" data-id="${task.id}">⌫</button>
          </div>
        `;
        group.appendChild(row);
      });

      container.appendChild(group);
    });

    container.querySelectorAll("[data-action]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const action = btn.dataset.action;
        let tasks = loadTasks();

        if (action === "complete") {
          tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
          saveTasks(tasks);
          renderTasks();
        }

        if (action === "delete") {
          tasks = tasks.filter(t => t.id !== id);
          saveTasks(tasks);
          renderTasks();
        }

        if (action === "edit") {
          editTask(id);
        }
      });
    });
  }
}

/* -----------------------------
   POMODORO
------------------------------ */

function initPomodoro() {
  const display = document.getElementById("timerDisplay");
  if (!display) return;

  const startBtn = document.getElementById("timerStart");
  const cancelBtn = document.getElementById("timerCancel");
  const setBtn = document.getElementById("setTimerBtn");
  const taskInput = document.getElementById("pomTask");
  const minInput = document.getElementById("pomMinutes");
  const secInput = document.getElementById("pomSeconds");
  const status = document.getElementById("timerStatus");
  const progress = document.getElementById("timerProgress");

  let totalSeconds = 25 * 60;
  let remainingSeconds = totalSeconds;
  let timerId = null;
  let running = false;

  function render() {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    display.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    const percent = totalSeconds ? remainingSeconds / totalSeconds : 0;
    progress.style.transform = `scaleX(${Math.max(0, percent)})`;
  }

  function startPause() {
    if (remainingSeconds <= 0) return;

    if (running) {
      clearInterval(timerId);
      timerId = null;
      running = false;
      startBtn.textContent = "Resume";
      status.textContent = "paused ♡";
      return;
    }

    running = true;
    startBtn.textContent = "Pause";
    status.textContent = taskInput.value.trim() ? `focusing on: ${taskInput.value.trim()}` : "focus time ♡";

    timerId = setInterval(() => {
      remainingSeconds--;
      render();

      if (remainingSeconds <= 0) {
        clearInterval(timerId);
        timerId = null;
        running = false;
        startBtn.textContent = "Start";
        status.textContent = "done! lovely work ♡";
        try { new AudioContext(); } catch {}
        alert(`Pomodoro complete!${taskInput.value.trim() ? ` You finished "${taskInput.value.trim()}".` : ""}`);
      }
    }, 1000);
  }

  function cancel() {
    clearInterval(timerId);
    timerId = null;
    running = false;
    totalSeconds = 25 * 60;
    remainingSeconds = totalSeconds;
    taskInput.value = "";
    minInput.value = 25;
    secInput.value = 0;
    startBtn.textContent = "Start";
    status.textContent = "ready when you are";
    render();
  }

  setBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    running = false;

    const mins = Math.max(0, Number(minInput.value) || 0);
    const secs = Math.min(59, Math.max(0, Number(secInput.value) || 0));
    const value = mins * 60 + secs;

    if (value < 1) {
      alert("Please set at least 1 second.");
      return;
    }

    totalSeconds = value;
    remainingSeconds = value;
    startBtn.textContent = "Start";
    status.textContent = "timer set ♡";
    render();
  });

  startBtn.addEventListener("click", startPause);
  cancelBtn.addEventListener("click", cancel);

  render();
}

/* -----------------------------
   CALENDAR
------------------------------ */

function initCalendar() {
  const grid = document.getElementById("calendarGrid");
  if (!grid) return;

  const title = document.getElementById("monthTitle");
  let current = new Date();
  current.setDate(1);

  document.getElementById("prevMonth").addEventListener("click", () => {
    current.setMonth(current.getMonth() - 1);
    renderCalendar();
  });

  document.getElementById("nextMonth").addEventListener("click", () => {
    current.setMonth(current.getMonth() + 1);
    renderCalendar();
  });

  document.getElementById("todayBtn").addEventListener("click", () => {
    current = new Date();
    current.setDate(1);
    renderCalendar();
  });

  function localDateKey(year, month, day) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function renderCalendar() {
    const tasks = loadTasks();
    const year = current.getFullYear();
    const month = current.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const previousDays = new Date(year, month, 0).getDate();

    title.textContent = current.toLocaleDateString(undefined, { month: "long", year: "numeric" });
    grid.innerHTML = "";

    for (let i = 0; i < 42; i++) {
      const cell = document.createElement("div");
      cell.className = "calendar-cell";

      let day;
      let cellDate;
      if (i < firstDay) {
        day = previousDays - firstDay + i + 1;
        cellDate = new Date(year, month - 1, day);
        cell.classList.add("muted-day");
      } else if (i >= firstDay + days) {
        day = i - firstDay - days + 1;
        cellDate = new Date(year, month + 1, day);
        cell.classList.add("muted-day");
      } else {
        day = i - firstDay + 1;
        cellDate = new Date(year, month, day);
      }

      const key = localDateKey(cellDate.getFullYear(), cellDate.getMonth(), cellDate.getDate());
      const dayTasks = tasks.filter(t => t.date === key);
      const todayKey = new Date().toISOString().slice(0, 10);

      if (key === todayKey) cell.classList.add("today");

      cell.innerHTML = `<div class="day-number">${day}</div>`;
      dayTasks.slice(0, 3).forEach(task => {
        const item = document.createElement("div");
        item.className = "calendar-task";
        item.textContent = task.title;
        item.title = task.title;
        cell.appendChild(item);
      });

      if (dayTasks.length > 3) {
        const more = document.createElement("div");
        more.className = "calendar-more";
        more.textContent = `+${dayTasks.length - 3} more`;
        cell.appendChild(more);
      }

      grid.appendChild(cell);
    }

    renderDayCards(tasks);
  }

  function renderDayCards(tasks) {
    const cards = document.getElementById("dayCards");
    const empty = document.getElementById("emptyCalendar");
    cards.innerHTML = "";

    const groups = {};
    tasks.forEach(task => {
      if (!groups[task.date]) groups[task.date] = [];
      groups[task.date].push(task);
    });

    const days = Object.keys(groups).sort();
    empty.style.display = days.length ? "none" : "block";

    days.forEach(day => {
      const card = document.createElement("article");
      card.className = "day-card";

      const sortedTasks = groups[day].slice().sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));

      card.innerHTML = `
        <div class="day-card-title">
          <strong>${escapeHtml(formatShortDate(day))}</strong>
          <small>${escapeHtml(formatDate(day))}</small>
        </div>
        <div class="day-card-tasks"></div>
        <button class="card-bin" title="Delete all tasks for this day" data-day="${day}">♲</button>
      `;

      const taskBox = card.querySelector(".day-card-tasks");

      sortedTasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "day-task";
        item.innerHTML = `
          <strong>${escapeHtml(task.title)}</strong>
          <small>${escapeHtml(formatTime(task.time))}</small><br>
          <a class="edit-link" href="todo.html?edit=${encodeURIComponent(task.id)}">edit in to-do ✎</a>
        `;
        taskBox.appendChild(item);
      });

      card.querySelector(".card-bin").addEventListener("click", () => {
        const okay = confirm(`Delete every task saved for ${formatDate(day)}?`);
        if (!okay) return;

        saveTasks(loadTasks().filter(t => t.date !== day));
        renderCalendar();
      });

      cards.appendChild(card);
    });
  }

  renderCalendar();
}

/* -----------------------------
   THEME PAGE
------------------------------ */

function initThemePage() {
  const options = document.getElementById("themeOptions");
  if (!options) return;

  const selectedText = document.getElementById("selectedThemeText");

  Object.entries(THEMES).forEach(([key, theme]) => {
    const button = document.createElement("button");
    button.className = "theme-option";
    button.type = "button";
    button.style.background = theme.main;
    button.title = theme.name;
    button.dataset.theme = key;

    button.addEventListener("click", () => {
      localStorage.setItem(STORAGE.theme, key);
      applyTheme();
      updateSelection();
    });

    options.appendChild(button);
  });

  function updateSelection() {
    const key = getThemeKey();
    const theme = getTheme();

    options.querySelectorAll(".theme-option").forEach(button => {
      button.classList.toggle("selected", button.dataset.theme === key);
    });

    selectedText.textContent = `Current theme: ${theme.name}`;
  }

  updateSelection();
}

/* -----------------------------
   STARTUP
------------------------------ */

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  initTodo();
  initPomodoro();
  initCalendar();
  initThemePage();
});
