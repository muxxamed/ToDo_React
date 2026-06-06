import { useState} from "react";

function App() {
	// State со списком задач
	// State для input
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");

	// Добавление новой задачи
    const addToDo = () => {
		if (!text.trim()) return;

		// Создаем новый массив и копируем туда старые значения
		setTodos([
			...todos,
			{ id: Date.now(), text, done: false}
		]);

		setText("");
    };

	// Переключатель(зачеркиватель)
	const toggleToDo = (id) => {
		setTodos(
			todos.map(todo =>
				todo.id === id
					? {...todo, done: !todo.done}
					:todo
			)
		)
	};

	// Кнопка удаление
	const deleteToDo = (id) => {
		setTodos(todos.filter(todo => todo.id !== id));
	};

    //Вывод списка (UI)
	return (
    	<div>
      		<h1>Todo</h1>

			<input
				value={text}
				onChange={(e) => setText(e.target.value)}
			/>

			<button onClick={addToDo}>Добавить</button>

			
			{todos.map(todo => ( // Рендер списка задач
				<div key={todo.id}>
					<span onClick={() => toggleToDo(todo.id)}>
						{todo.text}
					</span>

					<button onClick={() => deleteToDo(todo.id)}>
						Delete
					</button>
				</div>
			))}
    	</div>
  	);
}

export default App;