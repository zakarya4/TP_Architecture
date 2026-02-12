// model.js

// Classe de base
class Task {
  constructor(name) {
    this.name = name;
  }
}

// Classe avancée avec héritage
export class AdvancedTask extends Task {
  constructor(name, category) {
    super(name);
    this.category = category;
  }
}

// Singleton
class TaskModel {
  constructor() {
    if (TaskModel.instance) {
      return TaskModel.instance;
    }
    this.tasks = [];
    TaskModel.instance = this;
  }

  addTask(task) {
    this.tasks.push(task);
  }

  getTasks() {
    return this.tasks;
  }

  filterByCategory(category) {
    if (category === "all") return this.tasks;
    return this.tasks.filter(t => t.category === category);
  }
}

export const taskModel = new TaskModel();

