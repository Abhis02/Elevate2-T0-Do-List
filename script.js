document.addEventListener("DOMContentLoaded", () => {
  const addButton = document.getElementById("add-task");
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");

  addButton.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
      const li = document.createElement("li");
      li.className = "task";

      const span = document.createElement("span");
      span.textContent = taskText;

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";

      // Toggle completed state
      span.addEventListener("click", () => {
        li.classList.toggle("completed");
      });

      // Delete task
      deleteBtn.addEventListener("click", () => {
        li.remove();
      });

      li.appendChild(span);
      li.appendChild(deleteBtn);
      taskList.appendChild(li);

      // Clear input
      taskInput.value = "";
    }
  });

  // Optional: Press Enter to add task
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addButton.click();
    }
  });
});
