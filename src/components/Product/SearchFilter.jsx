import React, { useState } from 'react';
import '../../styles/Product.css';

export default function SearchFilter({ onSearch }) {
    const [searchTerm, setSearchTerm] = useState('');

    const handleChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        onSearch(value);
    };

    return (
        <div className="search-filter">
            <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={handleChange}
                className="search-input"
            />
        </div>
    );
}