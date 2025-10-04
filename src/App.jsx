import React, { useCallback, useEffect } from 'react';
import { useTheme } from './ThemeContext';
import { useTodos } from './hooks/useTodos';
import TodoItem from './components/TodoItem';
import AddTodoForm from './components/AddTodoForm';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import './App.css';

function App() {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    categories
  } = useTodos();

  // Keyboard shortcuts
  const handleKeyPress = useCallback((event) => {
    // Escape key functionality - clear search and blur inputs
    if (event.key === 'Escape') {
      setSearchTerm('');
      const activeElement = document.activeElement;
      if (activeElement && (activeElement.classList.contains('search-input') || 
                            activeElement.tagName === 'INPUT' || 
                            activeElement.tagName === 'SELECT' ||
                            activeElement.tagName === 'TEXTAREA')) {
        activeElement.blur();
      }
    }
    
    // Ctrl/Cmd + K for search
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
      event.preventDefault();
      const searchInput = document.querySelector('.search-input');
      if (searchInput) {
        searchInput.focus();
        // Move cursor to end of text
        const length = searchInput.value.length;
        searchInput.setSelectionRange(length, length);
      }
    }
    
    // Ctrl/Cmd + D for dark mode toggle
    if ((event.ctrlKey || event.metaKey) && event.key === 'd') {
      event.preventDefault();
      toggleDarkMode();
    }
    
    // Ctrl/Cmd + R for focusing on "What needs to be done" input
    if ((event.ctrlKey || event.metaKey) && event.key === 'r') {
      event.preventDefault();
      const todoInput = document.querySelector('input[type="text"]');
      if (todoInput) {
        todoInput.focus();
        // Move cursor to end of text
        const length = todoInput.value.length;
        todoInput.setSelectionRange(length, length);
      }
    }
  }, [toggleDarkMode, setSearchTerm]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  const stats = {
    total: todos.length,
    completed: todos.filter(todo => todo.completed).length,
    pending: todos.filter(todo => !todo.completed).length
  };

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="container">
        <header className="header">
          <h1>Todo List</h1>
          <button
            onClick={toggleDarkMode}
            className="theme-toggle"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </header>

        <div className="controls">
          <AddTodoForm onSubmit={addTodo} categories={categories} />
          
          <div className="filters">
            <SearchBar 
              searchTerm={searchTerm} 
              onSearchChange={setSearchTerm} 
            />
            
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            <div className="filter-buttons">
              {['all', 'active', 'completed'].map(filterType => (
                <button
                  key={filterType}
                  onClick={() => setFilter(filterType)}
                  className={`filter-btn ${filter === filterType ? 'active' : ''}`}
                >
                  {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="stats">
          <span>Total: {stats.total}</span>
          <span>Completed: {stats.completed}</span>
          <span>Pending: {stats.pending}</span>
        </div>

        <div className="todos-list">
          {todos.length === 0 ? (
            <div className="empty-state">
              {searchTerm || selectedCategory !== 'all' || filter !== 'all' 
                ? 'No todos match your filters' 
                : 'No todos yet. Add one above!'}
            </div>
          ) : (
            todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </div>

        <footer className="footer">
          <p>
            Created by N.Rejiya sulthana |
            GitHub: <a href="https://github.com/yourusername/todo-list-app" target="_blank" rel="noopener noreferrer">
              github.com/yourusername/todo-list-app
            </a>
          </p>
          <div className="keyboard-shortcuts">
            <small>Shortcuts: Ctrl+K (Search) • Ctrl+D (Dark Mode) • Ctrl+R (New Todo) • Esc (Clear/Blur)</small>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;