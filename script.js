const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.querySelector(".task-list");

addBtn.addEventListener("click", function () {
  const taskText = taskInput.value;

  if (taskText !== "") {
    const li = document.createElement("li");

    li.innerHTML = `
            <span>${taskText}</span>
            <button class="delete-btn">حذف</button>
        `;

    taskList.appendChild(li);
    taskInput.value = "";

    saveData();
  } else {
    alert("من فضلك اكتب مهمة أولاً!");
  }
});

taskList.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    e.target.parentElement.remove();

    saveData();
  }

  if (e.target.tagName === "SPAN") {
    e.target.parentElement.classList.toggle("completed");

    saveData();
  }
});

taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

function saveData() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

function showTask() {
  taskList.innerHTML = localStorage.getItem("tasks");
}
showTask();
