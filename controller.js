// controller.js
import { taskModel, AdvancedTask } from "./model.js";
import { TaskView } from "./view.js";

document.addEventListener("DOMContentLoaded", () => {
  const view = new TaskView();

  view.bindAddTask((name, category) => {
    const task = new AdvancedTask(name, category);
    taskModel.addTask(task);
    view.render(taskModel.getTasks());
  });

  view.bindFilter(category => {
    const filtered = taskModel.filterByCategory(category);
    view.render(filtered);
  });

  view.render(taskModel.getTasks());
});

