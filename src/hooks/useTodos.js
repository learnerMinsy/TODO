import { useState, useEffect, useCallback } from 'react';

export const useTodos = () => {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Add new todo
  const addTodo = useCallback((todoData) => {
    const newTodo = {
      id: Date.now().toString(),
      text: todoData.text,
      completed: false,
      category: todoData.category || 'personal',
      dueDate: todoData.dueDate || null,
      createdAt: new Date().toISOString()
    };
    setTodos(prev => [...prev, newTodo]);
  }, []);

  // Toggle todo completion
  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);

  // Delete todo
  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  // Filter and search todos
  const filteredTodos = useCallback(() => {
    return todos.filter(todo => {
      const matchesFilter = filter === 'all' || 
        (filter === 'active' && !todo.completed) || 
        (filter === 'completed' && todo.completed);
      
      const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || todo.category === selectedCategory;
      
      return matchesFilter && matchesSearch && matchesCategory;
    });
  }, [todos, filter, searchTerm, selectedCategory]);

  // Get all categories
  const categories = ['all', 'work', 'personal', 'shopping'];

  return {
    todos: filteredTodos(),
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
  };
};