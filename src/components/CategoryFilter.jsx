import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
    return (
        <div className="category-filter">
            <select
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="category-select"
            >
                {categories.map(category => (
                    <option key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default CategoryFilter;