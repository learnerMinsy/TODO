import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString();
  };

  const isOverdue = () => {
    if (!todo.dueDate || todo.completed) return false;
    return new Date(todo.dueDate) < new Date();
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue() ? 'overdue' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        <div className="todo-text">
          <span className="text">{todo.text}</span>
          <div className="todo-meta">
            <span className={`category ${todo.category}`}>
              {todo.category}
            </span>
            {todo.dueDate && (
              <span className={`due-date ${isOverdue() ? 'overdue' : ''}`}>
                📅 {formatDate(todo.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="delete-btn"
        aria-label="Delete todo"
      >
        🗑️
      </button>
    </div>
  );
};

export default TodoItem;