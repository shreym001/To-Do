

const tasks = [];
const priorityRank = { High: 1, Medium: 2, Low: 3 };

const inputEl = document.getElementById('inputTask');
const priorityEl = document.getElementById('prioritySelect');
const addBtn = document.getElementById('addBtn');
const taskListEl = document.getElementById('taskList');

function formatTime(dateObj) {
    return dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function renderTasks() {
    tasks.sort((a, b) => {
        if (priorityRank[a.priority] !== priorityRank[b.priority]) {
            return priorityRank[a.priority] - priorityRank[b.priority];
        }
        return a.time - b.time;
    });

    taskListEl.innerHTML = "";

    tasks.forEach(t => {
        const li = document.createElement("li");

        const left = document.createElement("div");
        left.className = "task-left";

        const badge = document.createElement("span");
        badge.className = "badge badge-" + t.priority.toLowerCase();
        badge.textContent = t.priority;

        const text = document.createElement("div");
        text.className = "task-text";
        text.textContent = t.text;

        left.appendChild(badge);
        left.appendChild(text);

        const right = document.createElement("div");
        right.style.display = "flex";
        right.style.flexDirection = "column";
        right.style.alignItems = "flex-end";
        right.style.gap = "4px";

        const time = document.createElement("div");
        time.className = "time";
        time.textContent = t.timeString;

        const del = document.createElement("button");
        del.className = "delete-btn";
        del.textContent = "Delete";

        del.onclick = () => {
            const index = tasks.indexOf(t);
            tasks.splice(index, 1);
            renderTasks();
        };

        right.appendChild(time);
        right.appendChild(del);

        li.appendChild(left);
        li.appendChild(right);

        taskListEl.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {
    const txt = inputEl.value.trim();
    if (txt === "") return;

    const priority = priorityEl.value;

    const now = new Date();

    tasks.push({
        text: txt,
        priority: priority,
        time: now,
        timeString: formatTime(now)
    });

    inputEl.value = "";
    renderTasks();
});

inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addBtn.click();
});
