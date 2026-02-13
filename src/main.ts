import "./style.css";
import { setupTodo } from "./counter.ts";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <input type="text" id="taskInput" placeholder="Enter task" />
  <button id="addBtn">Add</button>

  <ul id="taskList"></ul>

`;
const input = document.querySelector("#taskInput");
const button = document.querySelector("#addBtn");
const list = document.querySelector("#taskList");

if (
  input instanceof HTMLInputElement &&
  button instanceof HTMLButtonElement &&
  list instanceof HTMLUListElement
) {
  setupTodo(input, button, list);
} else {
  console.error("One or more elements not found in DOM");
}
