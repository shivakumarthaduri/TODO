// Select elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

// Load tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display tasks
function displayTasks(filter = "all") {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        if (filter === "pending" && task.completed) return;
        if (filter === "completed" && !task.completed) return;

        let li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

// Add task
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (text === "") return;

    tasks.push({ text, completed: false });
    saveAndRender();
    taskInput.value = "";
});

// Toggle task complete
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveAndRender();
}

// Save to localStorage
function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks(document.querySelector(".filter-btn.active").dataset.filter);
}

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".filter-btn.active").classList.remove("active");
        btn.classList.add("active");
        displayTasks(btn.dataset.filter);
    });
});

// Initial render
displayTasks();
