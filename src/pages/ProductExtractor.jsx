import React, { useState, useEffect } from "react";
import { Product } from "@/entities/Product";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Plus, Search, AlertCircle, Sparkles, Zap, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

import ProductUrlModal from "../components/modals/ProductUrlModal";
import ProductForm from "../components/forms/ProductForm";
import ProductGrid from "../components/dashboard/ProductGrid";
import StatsOverview from "../components/dashboard/StatsOverview";
import { AdvancedProductExtractor } from "../components/extraction/AdvancedExtractor";

export default function ProductExtractor() {
    const [products, setProducts] = useState([]);
    const [showUrlModal, setShowUrlModal] = useState(true);
    const [showProductForm, setShowProductForm] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        setIsLoading(true);
        try {
            const data = await Product.list('-created_date');
            setProducts(data);
        } catch (err) {
            setError("Failed to load products");
        } finally {
            setIsLoading(false);
        }
    };

    const extractProductData = async (url) => {
        try {
            console.log("🚀 Starting advanced product extraction for:", url);
            
            const productData = await AdvancedProductExtractor.extractProductData(url);
            
            console.log("✅ Extraction completed:", {
                title: productData.title,
                method: productData.extraction_method,
                quality: productData.extraction_quality,
                hasImage: !!productData.image_url,
                hasPrice: !!productData.price
            });
            
            setCurrentProduct(productData);
            setShowProductForm(true);
            
        } catch (err) {
            console.error("❌ Extraction failed:", err);
            throw new Error("Unable to extract product data. Please try again or enter details manually.");
        }
    };

    const handleSaveProduct = async (productData) => {
        try {
            if (currentProduct?.id) {
                await Product.update(currentProduct.id, productData);
            } else {
                await Product.create(productData);
            }
            
            setShowProductForm(false);
            setCurrentProduct(null);
            await loadProducts();
        } catch (err) {
            throw new Error("Failed to save product");
        }
    };

    const handleEditProduct = (product) => {
        setCurrentProduct(product);
        setShowProductForm(true);
    };

    const handleDeleteProduct = async (product) => {
        if (window.confirm(`Are you sure you want to delete "${product.title}"?`)) {
            try {
                await Product.delete(product.id);
                await loadProducts();
            } catch (err) {
                setError("Failed to delete product");
            }
        }
    };

    const handleCancelForm = () => {
        setShowProductForm(false);
        setCurrentProduct(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
            {/* Enhanced Header */}
            <div className="bg-white border-b border-slate-200 px-6 py-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                                    <Zap className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                                        Advanced Product Extractor
                                    </h1>
                                    <p className="text-slate-600 mt-1 flex items-center gap-2">
                                        <TrendingUp className="w-4 h-4 text-blue-600" />
                                        AI-powered professional e-commerce data extraction
                                    </p>
                                </div>
                            </div>
                            
                            {/* Feature highlights */}
                            <div className="flex flex-wrap gap-3 mt-4">
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full text-xs font-medium text-blue-700">
                                    <Sparkles className="w-3 h-3" />
                                    High-Quality Image Extraction
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full text-xs font-medium text-green-700">
                                    <Zap className="w-3 h-3" />
                                    Advanced AI Scraping
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 rounded-full text-xs font-medium text-purple-700">
                                    <TrendingUp className="w-3 h-3" />
                                    Smart Fallback System
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-4 w-full lg:w-auto">
                            <div className="relative flex-1 lg:w-80">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input
                                    placeholder="Search products..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10 h-11 border-slate-200 focus:border-blue-500"
                                />
                            </div>
                            <Button
                                onClick={() => setShowUrlModal(true)}
                                className="h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg whitespace-nowrap"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Extract Product
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                {error && (
                    <Alert variant="destructive" className="mb-6">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {!isLoading && !showProductForm && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        <StatsOverview products={products} />
                        <ProductGrid 
                            products={products}
                            onEdit={handleEditProduct}
                            onDelete={handleDeleteProduct}
                            searchTerm={searchTerm}
                        />
                    </motion.div>
                )}

                {showProductForm && (
                    <ProductForm
                        product={currentProduct}
                        onSave={handleSaveProduct}
                        onCancel={handleCancelForm}
                        isEditing={!!currentProduct?.id}
                    />
                )}
            </div>

            {/* Modals */}
            <ProductUrlModal
                isOpen={showUrlModal}
                onClose={() => setShowUrlModal(false)}
                onExtract={extractProductData}
            />
        </div>
    );
}