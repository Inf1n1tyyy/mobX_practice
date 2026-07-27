import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import { Flex, Button, Typography, Spin, List } from "antd";
import { observer } from "mobx-react-lite";
import counter from "./store/counter.store";
import todosStore from "./store/todos.store";

import "./App.css";
import { useEffect } from "react";

const { Title } = Typography;

const App = observer(() => {
  useEffect(() => {
    todosStore.getAll();
  }, [todosStore.getAll]);

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Небольшая практика с MobX</h1>
        </div>
        <Title>Число: {counter.count}</Title>
        <Flex gap={15}>
          <Button variant="solid" onClick={() => counter.increment(3)}>
            Увеличить
          </Button>
          <Button
            color="danger"
            variant="solid"
            onClick={() => counter.decrement(2)}
          >
            Уменьшить
          </Button>
        </Flex>
        <span>Сохраненное число: {counter.savedCount}</span>
        <span>
          {counter.count} * 3 = {counter.total}
        </span>
        <Button color="purple" variant="dashed" onClick={counter.saveCount}>
          Сохранить число
        </Button>
        <Button
          color="cyan"
          variant="outlined"
          onClick={counter.removeSaveCount}
        >
          Удалить число
        </Button>
        {!todosStore.isLoading ? (
          <List
            bordered
            dataSource={todosStore.todos}
            renderItem={(todo) => (
              <List.Item>
                <Typography.Text>
                  {todo.id}: {todo.todo} -{" "}
                  {todo.completed ? "Выполнено" : "В процессе"}
                </Typography.Text>
              </List.Item>
            )}
          />
        ) : (
          <Spin />
        )}
      </section>

      <div className="ticks"></div>
    </>
  );
});

export default App;
