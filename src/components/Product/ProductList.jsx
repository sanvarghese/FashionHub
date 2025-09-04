import React, { useState, useEffect } from 'react';
import { getProducts } from '../../services/api';
import ProductCard from './ProductCard';
import SearchFilter from './SearchFilter';
import '../../styles/Product.css';
import Banner from './Banner';
import Footer from '../Layout/Footer';
// import Banner from './Banner.css';

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage] = useState(8); // Number of products per page

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
                setFilteredProducts(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleSearch = (searchTerm) => {
        if (!searchTerm) {
            setFilteredProducts(products);
            setCurrentPage(1); // Reset to first page when search is cleared
            return;
        }

        const filtered = products.filter(product =>
            product.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredProducts(filtered);
        setCurrentPage(1); // Reset to first page on new search
    };

    // Get current products for the current page
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    // Calculate total pages
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    // Change page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    // Go to next page
    const nextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    // Go to previous page
    const prevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    // Generate page numbers for pagination
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    // Show limited page numbers with ellipsis for better UX
    const getDisplayedPageNumbers = () => {
        const maxVisiblePages = 5;
        if (totalPages <= maxVisiblePages) {
            return pageNumbers;
        }

        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        const pages = [];
        if (startPage > 1) {
            pages.push(1);
            if (startPage > 2) {
                pages.push('...');
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                pages.push('...');
            }
            pages.push(totalPages);
        }

        return pages;
    };

    if (loading) return <div className="loading">Loading products...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="product-page">
            <div className="promo-banner-container">
                <div className="promo-banner">
                    <div className="promo-banner-contents">
                        <div className="promo-text">
                            Grab Upto 50% Off On Selected Headphone
                        </div>
                        <button>Buy Now</button>
                    </div>
                   
                    <img
                        className="bannerImg"
                        src="../assets/banner.png"
                        alt="Promotional banner"
                    />
                </div>
            </div>

            {/* <Banner/> */}

            <SearchFilter onSearch={handleSearch} />

            <div className="product-grid">
                {currentProducts.length > 0 ? (
                    currentProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div className="no-products">No products found</div>
                )}
            </div>

            {filteredProducts.length > productsPerPage && (
                <div className="pagination">
                    <button
                        onClick={prevPage}
                        disabled={currentPage === 1}
                        className={currentPage === 1 ? 'disabled' : ''}
                    >
                        Previous
                    </button>

                    {getDisplayedPageNumbers().map((pageNumber, index) => (
                        <button
                            key={index}
                            onClick={() => typeof pageNumber === 'number' ? paginate(pageNumber) : null}
                            className={currentPage === pageNumber ? 'active' : ''}
                            disabled={typeof pageNumber !== 'number'}
                        >
                            {pageNumber}
                        </button>
                    ))}

                    <button
                        onClick={nextPage}
                        disabled={currentPage === totalPages}
                        className={currentPage === totalPages ? 'disabled' : ''}
                    >
                        Next
                    </button>
                </div>
            )}
            <Footer />
        </div>
    );
}