import React, { useState, useEffect, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { products as fallbackIndividualProducts } from '../data';
import type { Product } from '../types';
import ItemDetailModal from '../components/ItemDetailModal';

// Type for API response
interface ApiProduct {
  product_id: number;
  product_name: string;
  category: string;
  description: string;
  photo_url: string;
  price: string;
}

// Helper to construct a valid URL from a potentially relative path
const createFullImageUrl = (path: string, baseUrl: string): string => {
    try {
        // If path is an absolute URL, this will work.
        // If path is relative, it will be joined with the base URL.
        return new URL(path, baseUrl).href;
    } catch (e) {
        // Fallback for malformed URLs.
        return path;
    }
};

// Skeleton component for loading state
const ProductCardSkeleton: React.FC = () => (
  <div className="bg-white border border-gray-200 animate-pulse rounded-lg overflow-hidden">
    <div className="relative overflow-hidden bg-gray-200 w-full h-56 sm:h-64"></div>
    <div className="p-4">
      <div className="h-6 bg-gray-200 rounded w-full mb-4"></div>
      <div className="h-5 bg-gray-200 rounded w-1/2"></div>
    </div>
  </div>
);

const Products: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            const apiBaseUrl = 'https://api-ddc.bizpro.my.id';
            const proxyUrl = 'https://cors.eu.org/';
            const apiUrl = `${proxyUrl}${apiBaseUrl}/api/products/`;

            try {
                const response = await fetch(apiUrl);
                if (!response.ok) {
                    throw new Error(`Gagal mengambil data produk: ${response.statusText}`);
                }
                const result = await response.json();

                if (!result.success || !Array.isArray(result.data)) {
                    throw new Error('Format respons API tidak valid.');
                }
                
                const data: ApiProduct[] = result.data;
                const mappedProducts: Product[] = data.map(p => {
                    return {
                        id: String(p.product_id),
                        name: p.product_name,
                        description: p.description,
                        imageUrl: createFullImageUrl(p.photo_url, apiBaseUrl),
                        category: p.category.trim() || 'Uncategorized', // Default category for safety
                        price: parseFloat(p.price),
                        shopeeUrl: 'http://shopee.co.id/dermaluv', // Default Shopee URL
                    };
                });

                setProducts(mappedProducts);
            } catch (err) {
                // Silently use fallback data
                console.warn("Error fetching products, using fallback data:", err);
                setProducts(fallbackIndividualProducts);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const categories = useMemo(() => {
        if (products.length === 0) return [];
        const uniqueCategories = [...new Set(products.map(p => p.category))];
        return ['All', ...uniqueCategories.sort()];
    }, [products]);
    
    const filteredProducts = useMemo(() => {
        if (activeCategory === 'All') {
            return products;
        }
        return products.filter(product => product.category === activeCategory);
    }, [activeCategory, products]);

    const handleProductClick = (product: Product) => {
        setSelectedProduct(product);
    };

    const handleCloseModal = () => {
        setSelectedProduct(null);
    };
    
    const renderContent = () => {
        if (loading) {
            return (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {[...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)}
                </div>
            );
        }

        if (filteredProducts.length === 0) {
            return (
                <div className="text-center py-20 col-span-full">
                    <h3 className="text-xl font-semibold text-brand-dark">No products found</h3>
                    <p className="text-gray-500 mt-2">Please try a different filter or check back later.</p>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} onClick={() => handleProductClick(product)} />
                ))}
            </div>
        );
    };

    return (
        <>
            <div className="bg-brand-secondary">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Our Products</h1>
                        <p className="mt-4 max-w-2xl mx-auto text-gray-600">
                            Carefully curated skincare products and packages to complement your treatments and enhance your daily routine.
                        </p>
                    </div>
                    
                    {!loading && categories.length > 1 && (
                        <div className="flex justify-center flex-wrap gap-2 mb-12">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${
                                        activeCategory === category
                                            ? 'bg-brand-primary text-white shadow'
                                            : 'bg-white text-gray-700 hover:bg-gray-100 border'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    )}
                    
                    {renderContent()}
                </div>
            </div>
            <ItemDetailModal item={selectedProduct} onClose={handleCloseModal} />
        </>
    );
};

export default Products;