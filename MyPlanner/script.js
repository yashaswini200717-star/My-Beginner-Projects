
// =================================
// MY PLANNER - JAVASCRIPT
// =================================

// Load saved information
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let targets = JSON.parse(localStorage.getItem("targets")) || [];
let schedules = JSON.parse(localStorage.getItem("schedules")) || [];

// Save data
function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("targets", JSON.stringify(targets));
    localStorage.setItem("schedules", JSON.stringify(schedules));
}

// Display current date
document.getElementById("current-date").textContent =
    new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// =================================
// TASK MANAGEMENT
// =================================

function addTask() {
    const input = document.getElementById("task-input");
    const value = input.value.trim();

    if (!value) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: value,
        completed: false
    });

    input.value = "";
    saveData();
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveData();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveData();
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById("task-list");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const label = document.createElement("span");
        label.textContent = task.text;
        label.style.cursor = "pointer";

        if (task.completed) {
            label.classList.add("completed");
        }

        label.addEventListener("click", () => toggleTask(task.id));

        const button = document.createElement("button");
        button.textContent = "Delete";
        button.addEventListener("click", () => deleteTask(task.id));

        li.append(label, button);
        list.appendChild(li);
    });

    updateStats();
}

// =================================
// TARGET MANAGEMENT
// =================================

function addTarget() {
    const input = document.getElementById("target-input");
    const value = input.value.trim();

    if (!value) {
        alert("Please enter a target!");
        return;
    }

    targets.push({
        id: Date.now(),
        text: value
    });

    input.value = "";
    saveData();
    renderTargets();
}

function deleteTarget(id) {
    targets = targets.filter(target => target.id !== id);
    saveData();
    renderTargets();
}

function renderTargets() {
    const list = document.getElementById("target-list");
    list.innerHTML = "";

    targets.forEach(target => {
        const li = document.createElement("li");
        const label = document.createElement("span");
        label.textContent = target.text;

        const button = document.createElement("button");
        button.textContent = "Delete";
        button.addEventListener("click", () => deleteTarget(target.id));

        li.append(label, button);
        list.appendChild(li);
    });

    updateStats();
}

// =================================
// DAILY SCHEDULE
// =================================

function addSchedule() {
    const timeInput = document.getElementById("schedule-time");
    const activityInput = document.getElementById("schedule-input");

    const time = timeInput.value;
    const activity = activityInput.value.trim();

    if (!time || !activity) {
        alert("Please enter both time and activity!");
        return;
    }

    schedules.push({
        id: Date.now(),
        time: time,
        activity: activity
    });

    schedules.sort((a, b) => a.time.localeCompare(b.time));

    timeInput.value = "";
    activityInput.value = "";

    saveData();
    renderSchedules();
}

function deleteSchedule(id) {
    schedules = schedules.filter(item => item.id !== id);
    saveData();
    renderSchedules();
}

function renderSchedules() {
    const list = document.getElementById("schedule-list");
    list.innerHTML = "";

    schedules.forEach(item => {
        const li = document.createElement("li");

        const label = document.createElement("span");
        label.textContent = `${item.time} - ${item.activity}`;

        const button = document.createElement("button");
        button.textContent = "Delete";
        button.addEventListener("click", () => deleteSchedule(item.id));

        li.append(label, button);
        list.appendChild(li);
    });
}

// =================================
// AUTOMATIC NOTES SAVING
// =================================

const notesInput = document.getElementById("notes-input");
const saveStatus = document.getElementById("save-status");

notesInput.value = localStorage.getItem("myNotes") || "";

notesInput.addEventListener("input", () => {
    localStorage.setItem("myNotes", notesInput.value);
    saveStatus.textContent = "✓ Notes saved automatically!";
});

// =================================
// DASHBOARD STATISTICS
// =================================

function updateStats() {
    const completed = tasks.filter(task => task.completed).length;

    document.getElementById("total-tasks").textContent = tasks.length;

    document.getElementById("completed-tasks").textContent = completed;

    document.getElementById("total-targets").textContent = targets.length;

    const percentage = tasks.length
        ? Math.round((completed / tasks.length) * 100)
        : 0;

    document.getElementById("progress").textContent =
        percentage + "%";
}

// =================================
// LOAD SAVED DATA
// =================================

renderTasks();
renderTargets();
renderSchedules();
updateStats();
