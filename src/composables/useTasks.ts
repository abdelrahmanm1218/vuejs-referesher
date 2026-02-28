import { ref, Ref, computed } from "vue";
import { Task } from "../models/Task";

const tasks = ref<Task[]>([
  { id: 1, title: "task 1", status: "Active" },
  { id: 2, title: "task 2", status: "Completed" },
]);

const filter = ref<"All" | "Completed" | "Active">("All");

export function useTasks() {
  function searchByTask(searchText: string) {
    const task = tasks.value.find((t) => t.title === searchText);

    return task;
  }

  const filteredTasks = computed(() => {
    if (filter.value === "All") return tasks.value;

    return tasks.value.filter((task) => task.status === filter.value);
  });

  function setFilter(value: "All" | "Active" | "Completed"): void {
    filter.value = value;
  }

  function addTask(title: string): void {
    if (title) {
      tasks.value.push({
        id: Date.now(),
        title: title,
        status: "Active",
      });
    }
  }

  function toggleTask(id: number): void {
    const task = tasks.value.find((t) => t.id === id);
    if (task) {
      task.status = task.status === "Active" ? "Completed" : "Active";
    }
  }

  function deleteTask(id: number): void {
    tasks.value = tasks.value.filter((t) => t.id !== id);
  }

  return {
    tasks: tasks as Ref<Task[]>,
    filteredTasks,
    filter,
    setFilter,
    toggleTask,
    deleteTask,
    addTask,
  };
}
