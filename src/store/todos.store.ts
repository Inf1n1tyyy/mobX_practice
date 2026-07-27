import { action, makeAutoObservable, reaction, runInAction, when } from "mobx";
import axios from "axios";

interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

class TodosStore {
  todos: Todo[] = [];
  isLoading = false;
  constructor() {
    makeAutoObservable(this);

    reaction(
      () => this.todos.length,
      (newLength) => {
        console.log(`Количество задач изменилось: ${newLength}`);
        if (newLength > 0) {
          console.log(`Есть задачи`);
        }
      },
    );

    when(
      () => !this.isLoading && this.todos.length > 0,
      () => console.log("Todos успешно загружены"),
    );
  }

  getAll = () => {
    this.isLoading = true;
    axios
      .get("https://dummyjson.com/todos")
      .then((res) => {
        runInAction(() => {
          const todos = res.data.todos;
          this.todos = todos;
        });
      })
      .catch((error) => {
        console.log("error", error);
      })
      .finally(() => {
        runInAction(() => {
          this.isLoading = false;
        });
      });
  };

  // getAll = action(async () => {
  //   this.isLoading = true;

  //   try {
  //     const response = await axios.get("https://dummyjson.com/todos");
  //     this.todos = response.data.todos;
  //   } catch (error) {
  //     console.log("error", error);
  //   } finally {
  //     this.isLoading = false;
  //   }
  // });
}

export default new TodosStore();
