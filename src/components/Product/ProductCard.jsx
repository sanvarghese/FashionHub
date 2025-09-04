import React, { useState } from 'react';

export default function ProductCard({ product }) {
    const [isWishlisted, setIsWishlisted] = useState(false);

    const handleWishlist = () => {
        setIsWishlisted(!isWishlisted);
    };

    // Generate star rating display
    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        return (
            <>
                {'★'.repeat(fullStars)}
                {hasHalfStar ? '☆' : ''}
                {'☆'.repeat(emptyStars)}
            </>
        );
    };

    return (
        <div className="product-card">
            <div
                className="wishlist"
                onClick={handleWishlist}
                aria-label="Add to wishlist"
                role="button"
                tabIndex={0}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 
            6.42 3.42 5 5.5 5c1.54 0 3.04 1.01 3.57 2.36h1.87C13.46 6.01 
            14.96 5 16.5 5 18.58 5 20 6.42 20 8.5c0 3.78-3.4 6.86-8.55 
            11.54L12 21.35z"
                        style={{ fill: isWishlisted ? '#f74d4d' : 'none', stroke: isWishlisted ? '#f74d4d' : '#939bab' }}
                    ></path>
                </svg>
            </div>

            <img
                src={product.image}
                alt={product.title}
                className="product-img"
            />

            <div>
                <span className="product-title">{product.title}</span>
                <span className="product-price">₹ {product.price}</span>
            </div>

            <div className="availability">
                {product.category}
            </div>

            <div className="rating" aria-label={`${product.rating.rate} star rating`}>
                <span>{renderStars(product.rating.rate)}</span>
                <small>({product.rating.count})</small>
            </div>

            <div className="buttons">
                <button className="btn-cart">Add To Cart</button>
                <button className="btn-shortlist">Add Shortlist</button>
            </div>
        </div>
    );
}