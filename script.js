let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        // Checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onchange = function () {
            tasks[index].completed = checkbox.checked;
            saveTasks();
        };

        // Task text
        let span = document.createElement("span");
        span.innerText = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        // Delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        let editBtn = document.createElement("button");
        editBtn.innerText = "✏️";

        editBtn.onclick = function () {
              let newText = prompt("Edit your task:", task.text);

              if (newText !== null && newText !== "") {
                  tasks[index].text = newText;
                  saveTasks();
    }
};
        deleteBtn.onclick = function () {
            tasks.splice(index, 1);
            saveTasks();
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        li.appendChild(editBtn);
        list.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value === "") {
        alert("Enter a task");
        return;
    }

    tasks.push({
        text: input.value,
        completed: false
    });

    saveTasks();
    input.value = "";
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

displayTasks();