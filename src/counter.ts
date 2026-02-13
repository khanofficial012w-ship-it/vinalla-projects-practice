export function setupTodo(
  input: HTMLInputElement,
  button: HTMLButtonElement,
  list: HTMLUListElement,
) {
  type Todo = {
    id: number;
    text: string;
    completed: boolean;
  };
  const gettodos = localStorage.getItem("todos");

  let todos: Todo[] = gettodos ? JSON.parse(gettodos) : [];

  const saveToStorage = (): void => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const deleteTodo = (id: number): void => {
    const idToRemove: number = id;

    todos = todos.filter((todo) => todo.id !== idToRemove);

    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const render = (): void => {
    list.innerHTML = "";
    todos.forEach((todo) => {
      const li = document.createElement("li");
      li.textContent = todo.text;

      if (todo.completed) {
        li.style.textDecoration = "line-through";
      }

      li.addEventListener("click", (): void => {
        todo.completed = !todo.completed;
        render();
      });

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";

      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        deleteTodo(todo.id);
        render();
      });
      li.appendChild(delBtn);
      list.appendChild(li);
    });
  };

  const addTodo = () => {
    if (!input.value.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: input.value,
      completed: false,
    };

    todos.push(newTodo);
    saveToStorage();
    input.value = "";

    render();
  };

  button.addEventListener("click", addTodo);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  });
  render();
}
