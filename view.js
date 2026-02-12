// view.js

// Classe abstraite
class TaskRenderer {
  render(task) {
    throw new Error("Méthode render() doit être implémentée");
  }
}

// Renderers concrets
class WorkRenderer extends TaskRenderer {
  render(task) {
    return this.createElement(task, "red");
  }
  createElement(task, color) {
    const li = document.createElement("li");
    li.textContent = task.name;
    li.style.backgroundColor = color;
    return li;
  }
}

class HomeRenderer extends TaskRenderer {
  render(task) {
    return this.createElement(task, "blue");
  }
  createElement(task, color) {
    const li = document.createElement("li");
    li.textContent = task.name;
    li.style.backgroundColor = color;
    return li;
  }
}

class MiscRenderer extends TaskRenderer {
  render(task) {
    return this.createElement(task, "green");
  }
  createElement(task, color) {
    const li = document.createElement("li");
    li.textContent = task.name;
    li.style.backgroundColor = color;
    return li;
  }
}

export class TaskView {
  constructor() {
    this.taskList = document.getElementById("task-list");
    this.form = document.getElementById("task-form");
    this.input = document.getElementById("task-input");
    this.categorySelect = document.getElementById("task-category");
    this.filterSelect = document.getElementById("filter-category");
  }

  getRenderer(category) {
    switch(category) {
      case "travail": return new WorkRenderer();
      case "maison": return new HomeRenderer();
      case "divers": return new MiscRenderer();
    }
  }

  render(tasks) {
    this.taskList.innerHTML = "";
    tasks.forEach(task => {
      const renderer = this.getRenderer(task.category);
      const li = renderer.render(task);
      this.taskList.appendChild(li);
    });
  }

  bindAddTask(handler) {
    this.form.addEventListener("submit", e => {
      e.preventDefault();
      handler(this.input.value, this.categorySelect.value);
      this.input.value = "";
    });
  }

  bindFilter(handler) {
    this.filterSelect.addEventListener("change", e => {
      handler(e.target.value);
    });
  }
}

