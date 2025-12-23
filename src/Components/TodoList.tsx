type Todo = {
    id: number;
    text: string;
}

export const TodoList = () => {
    const todos: Todo[] = [
        { id: 1, text: 'Learn TypeScript' },
        { id: 2, text: 'Build a React App' },
        { id: 3, text: 'Write Unit Tests' },
    ];

    return (
        <>
            <h1>My tasks</h1>
            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>{todo.text}</li>
                ))}
            </ul>
        </>
    )
}