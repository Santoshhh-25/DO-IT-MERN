// frontend/src/components/Todos.jsx

import { FaCheckCircle, FaRegCircle, FaTrashAlt } from "react-icons/fa";

export function Todos({ todos, onMarkAsCompleted, onDelete, isLoading }) {
    if (isLoading) {
        return <div className="info-state">Loading tasks...</div>;
    }

    if (todos.length === 0) {
        return <div className="info-state">All clear! You have no tasks.</div>;
    }

    return (
        <div className="todos-container">
            {todos.map(function (todo) {
                return (
                    <div className={`card todo-card ${todo.completed ? 'completed' : ''}`} key={todo._id}>

                        <button
                            className={`icon-button ${todo.completed ? 'completed-icon' : 'mark-button'}`}
                            onClick={() => {
                                if (!todo.completed) {
                                    onMarkAsCompleted(todo._id);
                                }
                            }}
                        >
                            {todo.completed ? <FaCheckCircle /> : <FaRegCircle />}
                        </button>

                        <div className="todo-content">
                            <h1>{todo.title}</h1>
                            <h2>{todo.description}</h2>
                        </div>

                        <div className="todo-actions">
                            <button
                                className="icon-button delete-button"
                                onClick={() => onDelete(todo._id)}
                            >
                                <FaTrashAlt />
                            </button>
                        </div>

                    </div>
                );
            })}
        </div>
    );
}