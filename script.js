// To-do list with checkbox + localStorage

let todos = JSON.parse(localStorage.getItem("todos")) || [];

const ul = document.getElementById("todoList");
const input = document.getElementById("taskname");

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  ul.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("completed");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo.text;

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';

    checkbox.addEventListener("change", () => {
      todos[index].done = checkbox.checked;
      saveTodos();
      renderTodos();
    });

    delBtn.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    ul.appendChild(li);
  });
}

function addToList() {
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text, done: false });
  saveTodos();
  input.value = "";
  renderTodos();
}

renderTodos();
