
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Save, Edit3, Star, ExternalLink, Loader2, Plus, X, Zap } from "lucide-react";
import { motion } from "framer-motion";
import ImagePreview from "./ImagePreview";

export default function ProductForm({ product, onSave, onCancel, isEditing = false }) {
    const [formData, setFormData] = useState({
        title: product?.title || "",
        price: product?.price || "",
        original_price: product?.original_price || "",
        currency: product?.currency || "USD",
        image_url: product?.image_url || "",
        additional_images: product?.additional_images || [],
        description: product?.description || "",
        specifications: product?.specifications || "",
        features: product?.features || [],
        rating: product?.rating || "",
        review_count: product?.review_count || "",
        brand: product?.brand || "",
        category: product?.category || "",
        size_options: product?.size_options || [],
        color_options: product?.color_options || [],
        availability: product?.availability || "unknown",
        seller_name: product?.seller_name || "",
        delivery_info: product?.delivery_info || "",
        return_policy: product?.return_policy || "",
        warranty: product?.warranty || "",
        tags: product?.tags || [],
        original_url: product?.original_url || "",
        source_platform: product?.source_platform || "",
        sku: product?.sku || "",
        extraction_method: product?.extraction_method || "manual"
    });

    const [isSaving, setIsSaving] = useState(false);
    const [newFeature, setNewFeature] = useState("");
    const [newTag, setNewTag] = useState("");
    const [newSize, setNewSize] = useState("");
    const [newColor, setNewColor] = useState("");
    // newImage state is removed as per outline, ImagePreview handles its own input

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleArrayAdd = (field, value, setterFunction) => {
        if (value.trim()) {
            setFormData(prev => ({
                ...prev,
                [field]: [...prev[field], value.trim()]
            }));
            setterFunction("");
        }
    };

    const handleArrayRemove = (field, index) => {
        setFormData(prev => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index)
        }));
    };
    
    const handleImageChange = (field, value, index = -1) => {
        if (field === 'image_url') {
            handleInputChange('image_url', value);
        } else if (field === 'additional_images') {
            const newImages = [...formData.additional_images];
            newImages[index] = value;
            handleInputChange('additional_images', newImages);
        }
    };

    const handleAddImage = () => {
        // Add an empty string to additional_images to create a new ImagePreview input
        setFormData(prev => ({
            ...prev,
            additional_images: [...prev.additional_images, '']
        }));
    };

    const calculateDiscount = () => {
        if (formData.price && formData.original_price && formData.original_price > formData.price) {
            return Math.round(((formData.original_price - formData.price) / formData.original_price) * 100);
        }
        return 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        try {
            const productData = {
                ...formData,
                price: parseFloat(formData.price) || 0,
                original_price: parseFloat(formData.original_price) || 0,
                rating: parseFloat(formData.rating) || 0,
                review_count: parseInt(formData.review_count) || 0,
                discount_percentage: calculateDiscount()
            };

            await onSave(productData);
        } catch (error) {
            console.error("Error saving product:", error);
        } finally {
            setIsSaving(false);
        }
    };

    const getExtractionQualityBadge = () => {
        const quality = product?.extraction_quality || 'good';
        const colors = {
            excellent: 'bg-green-100 text-green-800 border-green-200',
            good: 'bg-blue-100 text-blue-800 border-blue-200',
            partial: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            poor: 'bg-red-100 text-red-800 border-red-200'
        };
        
        return (
            <Badge variant="outline" className={`text-xs ${colors[quality]}`}>
                <Zap className="w-3 h-3 mr-1" />
                {quality.toUpperCase()} Quality
            </Badge>
        );
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto"
        >
            <Card className="shadow-xl border-0">
                <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                                <Edit3 className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">
                                    {isEditing ? "Edit Product Details" : "Review & Confirm Product"}
                                </CardTitle>
                                <p className="text-sm text-slate-600 mt-1">
                                    Complete product information extracted with advanced AI
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            {getExtractionQualityBadge()}
                            {product?.extraction_method && (
                                <Badge variant="outline" className="text-xs">
                                    {product.extraction_method === "ai_full" && "AI Full Scan"}
                                    {product.extraction_method === "metadata_fallback" && "Metadata Mode"}
                                    {product.extraction_method === "manual" && "Manual Entry"}
                                </Badge>
                            )}
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Basic Information */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">
                                Basic Information
                            </h3>
                            
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="title" className="text-sm font-medium">Product Title *</Label>
                                    <Input
                                        id="title"
                                        value={formData.title}
                                        onChange={(e) => handleInputChange('title', e.target.value)}
                                        placeholder="Enter product title"
                                        required
                                        className="h-11"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="sku" className="text-sm font-medium">SKU/Model</Label>
                                    <Input
                                        id="sku"
                                        value={formData.sku}
                                        onChange={(e) => handleInputChange('sku', e.target.value)}
                                        placeholder="Product SKU or model number"
                                        className="h-11"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="brand" className="text-sm font-medium">Brand</Label>
                                    <Input
                                        id="brand"
                                        value={formData.brand}
                                        onChange={(e) => handleInputChange('brand', e.target.value)}
                                        placeholder="Brand name"
                                        className="h-11"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="category" className="text-sm font-medium">Category</Label>
                                    <Input
                                        id="category"
                                        value={formData.category}
                                        onChange={(e) => handleInputChange('category', e.target.value)}
                                        placeholder="Product category"
                                        className="h-11"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="availability" className="text-sm font-medium">Availability</Label>
                                    <Select value={formData.availability} onValueChange={(value) => handleInputChange('availability', value)}>
                                        <SelectTrigger className="h-11">
                                            <SelectValue placeholder="Select availability" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="in_stock">In Stock</SelectItem>
                                            <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                                            <SelectItem value="limited">Limited Stock</SelectItem>
                                            <SelectItem value="unknown">Unknown</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="seller_name" className="text-sm font-medium">Seller</Label>
                                    <Input
                                        id="seller_name"
                                        value={formData.seller_name}
                                        onChange={(e) => handleInputChange('seller_name', e.target.value)}
                                        placeholder="Seller or vendor name"
                                        className="h-11"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Pricing */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">
                                Pricing
                            </h3>
                            
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="price" className="text-sm font-medium">Current Price *</Label>
                                    <div className="relative">
                                        <Input
                                            id="price"
                                            type="number"
                                            step="0.01"
                                            value={formData.price}
                                            onChange={(e) => handleInputChange('price', e.target.value)}
                                            placeholder="0.00"
                                            required
                                            className="h-11 pl-8"
                                        />
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
                                            {formData.currency === 'USD' ? '$' : formData.currency === 'INR' ? '₹' : formData.currency}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="original_price" className="text-sm font-medium">Original Price</Label>
                                    <div className="relative">
                                        <Input
                                            id="original_price"
                                            type="number"
                                            step="0.01"
                                            value={formData.original_price}
                                            onChange={(e) => handleInputChange('original_price', e.target.value)}
                                            placeholder="0.00"
                                            className="h-11 pl-8"
                                        />
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
                                            {formData.currency === 'USD' ? '$' : formData.currency === 'INR' ? '₹' : formData.currency}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="currency" className="text-sm font-medium">Currency</Label>
                                    <Select value={formData.currency} onValueChange={(value) => handleInputChange('currency', value)}>
                                        <SelectTrigger className="h-11">
                                            <SelectValue placeholder="Currency" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="USD">USD ($)</SelectItem>
                                            <SelectItem value="EUR">EUR (€)</SelectItem>
                                            <SelectItem value="INR">INR (₹)</SelectItem>
                                            <SelectItem value="GBP">GBP (£)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {calculateDiscount() > 0 && (
                                <div className="flex items-center gap-2 text-sm">
                                    <Badge className="bg-green-100 text-green-800">
                                        {calculateDiscount()}% OFF
                                    </Badge>
                                    <span className="text-slate-600">
                                        Save {formData.currency === 'USD' ? '$' : formData.currency === 'INR' ? '₹' : formData.currency}
                                        {(parseFloat(formData.original_price) - parseFloat(formData.price)).toFixed(2)}
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Media */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">
                                Product Images
                            </h3>
                            
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-sm font-medium">Main Product Image</Label>
                                    <ImagePreview
                                        imageUrl={formData.image_url}
                                        onUrlChange={(url) => handleImageChange('image_url', url)}
                                    />
                                </div>
                                
                                <div className="space-y-3">
                                    <Label className="text-sm font-medium">Additional Images</Label>
                                    <div className="space-y-3">
                                        {formData.additional_images.map((image, index) => (
                                            <ImagePreview
                                                key={index}
                                                imageUrl={image}
                                                onUrlChange={(url) => handleImageChange('additional_images', url, index)}
                                                onRemove={() => handleArrayRemove('additional_images', index)}
                                            />
                                        ))}
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={handleAddImage}
                                        className="mt-2"
                                    >
                                        <Plus className="w-4 h-4 mr-2" /> Add Image
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Product Variants */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">
                                Product Variants
                            </h3>
                            
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <Label className="text-sm font-medium">Size Options</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            value={newSize}
                                            onChange={(e) => setNewSize(e.target.value)}
                                            placeholder="Add size (S, M, L, XL, etc.)"
                                            className="h-10"
                                        />
                                        <Button
                                            type="button"
                                            size="sm"
                                            onClick={() => handleArrayAdd('size_options', newSize, setNewSize)}
                                            className="h-10 px-4"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {formData.size_options.map((size, index) => (
                                            <Badge
                                                key={index}
                                                variant="outline"
                                                className="cursor-pointer hover:bg-red-50"
                                                onClick={() => handleArrayRemove('size_options', index)}
                                            >
                                                {size} <X className="w-3 h-3 ml-1" />
                                            </Badge>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Label className="text-sm font-medium">Color Options</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            value={newColor}
                                            onChange={(e) => setNewColor(e.target.value)}
                                            placeholder="Add color (Red, Blue, etc.)"
                                            className="h-10"
                                        />
                                        <Button
                                            type="button"
                                            size="sm"
                                            onClick={() => handleArrayAdd('color_options', newColor, setNewColor)}
                                            className="h-10 px-4"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {formData.color_options.map((color, index) => (
                                            <Badge
                                                key={index}
                                                variant="outline"
                                                className="cursor-pointer hover:bg-red-50"
                                                onClick={() => handleArrayRemove('color_options', index)}
                                            >
                                                {color} <X className="w-3 h-3 ml-1" />
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">
                                Product Details & Reviews
                            </h3>
                            
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="rating" className="text-sm font-medium">Rating (out of 5)</Label>
                                    <div className="relative">
                                        <Input
                                            id="rating"
                                            type="number"
                                            min="0"
                                            max="5"
                                            step="0.1"
                                            value={formData.rating}
                                            onChange={(e) => handleInputChange('rating', e.target.value)}
                                            placeholder="4.5"
                                            className="h-11 pr-8"
                                        />
                                        <Star className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="review_count" className="text-sm font-medium">Number of Reviews</Label>
                                    <Input
                                        id="review_count"
                                        type="number"
                                        value={formData.review_count}
                                        onChange={(e) => handleInputChange('review_count', e.target.value)}
                                        placeholder="1250"
                                        className="h-11"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description" className="text-sm font-medium">Description</Label>
                                <Textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={(e) => handleInputChange('description', e.target.value)}
                                    placeholder="Product description..."
                                    className="min-h-[100px] resize-y"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="specifications" className="text-sm font-medium">Specifications</Label>
                                <Textarea
                                    id="specifications"
                                    value={formData.specifications}
                                    onChange={(e) => handleInputChange('specifications', e.target.value)}
                                    placeholder="Product specifications and technical details..."
                                    className="min-h-[100px] resize-y"
                                />
                            </div>

                            <div className="space-y-3">
                                <Label className="text-sm font-medium">Key Features</Label>
                                <div className="flex gap-2">
                                    <Input
                                        value={newFeature}
                                        onChange={(e) => setNewFeature(e.target.value)}
                                        placeholder="Add a key feature"
                                        className="h-10"
                                    />
                                    <Button
                                        type="button"
                                        size="sm"
                                        onClick={() => handleArrayAdd('features', newFeature, setNewFeature)}
                                        className="h-10 px-4"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </Button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.features.map((feature, index) => (
                                        <Badge
                                            key={index}
                                            variant="outline"
                                            className="cursor-pointer hover:bg-red-50"
                                            onClick={() => handleArrayRemove('features', index)}
                                        >
                                            {feature} <X className="w-3 h-3 ml-1" />
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Label className="text-sm font-medium">Tags</Label>
                                <div className="flex gap-2">
                                    <Input
                                        value={newTag}
                                        onChange={(e) => setNewTag(e.target.value)}
                                        placeholder="Add product tags"
                                        className="h-10"
                                    />
                                    <Button
                                        type="button"
                                        size="sm"
                                        onClick={() => handleArrayAdd('tags', newTag, setNewTag)}
                                        className="h-10 px-4"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </Button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.tags.map((tag, index) => (
                                        <Badge
                                            key={index}
                                            variant="outline"
                                            className="cursor-pointer hover:bg-red-50"
                                            onClick={() => handleArrayRemove('tags', index)}
                                        >
                                            #{tag} <X className="w-3 h-3 ml-1" />
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Logistics & Policies */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">
                                Logistics & Policies
                            </h3>
                            
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="delivery_info" className="text-sm font-medium">Delivery Information</Label>
                                    <Textarea
                                        id="delivery_info"
                                        value={formData.delivery_info}
                                        onChange={(e) => handleInputChange('delivery_info', e.target.value)}
                                        placeholder="Delivery timeframes, shipping costs, etc."
                                        className="h-20 resize-y"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="return_policy" className="text-sm font-medium">Return Policy</Label>
                                    <Textarea
                                        id="return_policy"
                                        value={formData.return_policy}
                                        onChange={(e) => handleInputChange('return_policy', e.target.value)}
                                        placeholder="Return and exchange policy"
                                        className="h-20 resize-y"
                                    />
                                </div>

                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="warranty" className="text-sm font-medium">Warranty Information</Label>
                                    <Input
                                        id="warranty"
                                        value={formData.warranty}
                                        onChange={(e) => handleInputChange('warranty', e.target.value)}
                                        placeholder="Warranty period and terms"
                                        className="h-11"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Source Information */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">
                                Source Information
                            </h3>
                            
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="source_platform" className="text-sm font-medium">Source Platform</Label>
                                    <Input
                                        id="source_platform"
                                        value={formData.source_platform}
                                        onChange={(e) => handleInputChange('source_platform', e.target.value)}
                                        placeholder="Amazon, Flipkart, etc."
                                        className="h-11"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="original_url" className="text-sm font-medium">Original URL</Label>
                                    <div className="relative">
                                        <Input
                                            id="original_url"
                                            type="url"
                                            value={formData.original_url}
                                            onChange={(e) => handleInputChange('original_url', e.target.value)}
                                            placeholder="https://..."
                                            className="h-11 pr-10"
                                        />
                                        {formData.original_url && (
                                            <a
                                                href={formData.original_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="absolute right-3 top-1/2 -translate-y-1/2"
                                            >
                                                <ExternalLink className="w-4 h-4 text-slate-400 hover:text-blue-600" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-4 pt-6 border-t border-slate-200">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onCancel}
                                disabled={isSaving}
                                className="px-8 h-11"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={isSaving || !formData.title}
                                className="px-8 h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                            >
                                {isSaving ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4 mr-2" />
                                        Save Product
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </motion.div>
    );
}
