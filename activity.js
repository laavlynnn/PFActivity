const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

todoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const li = document.createElement("li");
    const span = document.createElement("span");
    const deleteBtn = document.createElement("Button");

    span.textContent = taskText;

    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.type = "button";

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
});

taskList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {
        event.target.parentElement.remove();
        return;
    }

    const clickedTask = event.target.closest("li");

    if (clickedTask) {
        clickedTask.classList.toggle("done");
    }
});