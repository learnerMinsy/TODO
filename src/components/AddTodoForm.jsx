import React from 'react';
import { useForm } from 'react-hook-form';

const AddTodoForm = ({ onSubmit, categories }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const handleFormSubmit = (data) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="add-todo-form">
      <div className="form-group">
        <input
          type="text"
          placeholder="What needs to be done? (Ctrl+R to focus)"
          {...register('text', { 
            required: 'Todo text is required',
            minLength: { value: 2, message: 'Todo must be at least 2 characters' }
          })}
          className={errors.text ? 'error' : ''}
        />
        {errors.text && <span className="error-message">{errors.text.message}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <select
            {...register('category')}
            defaultValue="personal"
          >
            {categories.filter(cat => cat !== 'all').map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <input
            type="date"
            {...register('dueDate')}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <button type="submit" className="add-btn">
          Add Todo
        </button>
      </div>
    </form>
  );
};

export default AddTodoForm;