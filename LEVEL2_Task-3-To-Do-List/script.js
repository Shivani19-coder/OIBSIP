
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const pendingList = document.getElementById("pending-list");
const completedList = document.getElementById("completed-list");
const pendingCount = document.getElementById("pending-count");
const completedCount = document.getElementById("completed-count");

// Load saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];

function saveTasks() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function formatDate(date) {
    return new Date(date).toLocaleString();
}

// Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({
        id: Date.now() + Math.random(),
        text: text,
        completed: false,
        addedAt: new Date().toISOString(),
        completedAt: null
    });

    taskInput.value = "";
    saveTasks();
    renderTasks();
});

// Display tasks
function renderTasks() {
    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    const pendingTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter(task => task.completed);

    pendingCount.textContent = `${pendingTasks.length} pending`;
    completedCount.textContent = `${completedTasks.length} completed`;

    if (pendingTasks.length === 0) {
        pendingList.innerHTML =
            '<li class="empty-message">No pending tasks. Great job!</li>';
    }

    if (completedTasks.length === 0) {
        completedList.innerHTML =
            '<li class="empty-message">No completed tasks yet.</li>';
    }

    pendingTasks.forEach(task => {
        pendingList.appendChild(createTaskElement(task));
    });

    completedTasks.forEach(task => {
        completedList.appendChild(createTaskElement(task));
    });
}

// Create task element
function createTaskElement(task) {
    const li = document.createElement("li");
    li.className = "task-item";

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    li.appendChild(taskText);

    const addedTime = document.createElement("small");
    addedTime.className = "task-time";
    addedTime.textContent = "Added: " + formatDate(task.addedAt);
    li.appendChild(addedTime);

    if (task.completedAt) {
        const completedTime = document.createElement("small");
        completedTime.className = "task-time";
        completedTime.textContent =
            "Completed: " + formatDate(task.completedAt);
        li.appendChild(completedTime);
    }

    const actions = document.createElement("div");
    actions.className = "task-actions";

    if (!task.completed) {
        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent = "Mark Complete";

        completeButton.addEventListener("click", function() {
            task.completed = true;
            task.completedAt = new Date().toISOString();
            saveTasks();
            renderTasks();
        });

        actions.appendChild(completeButton);
    } else {
        const pendingButton = document.createElement("button");
        pendingButton.className = "complete-btn";
        pendingButton.textContent = "Move to Pending";

        pendingButton.addEventListener("click", function() {
            task.completed = false;
            task.completedAt = null;
            saveTasks();
            renderTasks();
        });

        actions.appendChild(pendingButton);
    }

    const editButton = document.createElement("button");
    editButton.className = "edit-btn";
    editButton.textContent = "Edit";

    editButton.addEventListener("click", function() {
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = task.text;
        editInput.maxLength = 120;
        editInput.className = "edit-input";

        const saveButton = document.createElement("button");
        saveButton.className = "save-btn";
        saveButton.textContent = "Save";

        taskText.replaceWith(editInput);
        editButton.replaceWith(saveButton);

        saveButton.addEventListener("click", function() {
            const newText = editInput.value.trim();

            if (newText === "") {
                alert("Task cannot be empty!");
                return;
            }

            task.text = newText;
            saveTasks();
            renderTasks();
        });

        editInput.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                saveButton.click();
            }
        });

        editInput.focus();
    });

    actions.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
        tasks = tasks.filter(item => item.id !== task.id);
        saveTasks();
        renderTasks();
    });

    actions.appendChild(deleteButton);
    li.appendChild(actions);

    return li;
}

// Show saved tasks when page loads
renderTasks();
