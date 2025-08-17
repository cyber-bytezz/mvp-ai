
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ExternalLink, Calendar, Edit, Trash2, ImageOff } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function ProductCard({ product, onEdit, onDelete, index = 0 }) {
    const formatPrice = (price, currency = "USD") => {
        const symbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'INR' ? '₹' : currency;
        return `${symbol}${price?.toFixed(2) || '0.00'}`;
    };

    const getAvailabilityColor = (availability) => {
        switch (availability) {
            case 'in_stock': return 'bg-green-100 text-green-800 border-green-200';
            case 'out_of_stock': return 'bg-red-100 text-red-800 border-red-200';
            case 'limited': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getPlatformColor = (platform) => {
        const colors = {
            'Amazon': 'bg-orange-100 text-orange-800',
            'Flipkart': 'bg-blue-100 text-blue-800',
            'Myntra': 'bg-pink-100 text-pink-800',
            'default': 'bg-slate-100 text-slate-800'
        };
        return colors[platform] || colors.default;
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
        >
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md overflow-hidden">
                {/* Image Section */}
                <div className="relative aspect-square bg-gradient-to-br from-slate-50 to-slate-100">
                    <img
                        src={product.image_url || 'invalid-url'} // Provide an invalid URL to always trigger onError if product.image_url is missing
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                            // On error, hide the img tag and show the placeholder
                            e.currentTarget.style.display = 'none';
                            const placeholder = e.currentTarget.nextElementSibling;
                            if (placeholder) {
                                placeholder.style.display = 'flex';
                            }
                        }}
                    />
                    {/* Placeholder for broken images */}
                    <div className="absolute inset-0 w-full h-full flex-col items-center justify-center bg-slate-100" style={{ display: 'none' }}>
                        <div className="text-center text-slate-400">
                            <ImageOff className="mx-auto w-12 h-12" />
                            <p className="text-xs mt-2">Image not available</p>
                        </div>
                    </div>
                    
                    {/* Overlay Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {product.source_platform && (
                            <Badge className={`text-xs ${getPlatformColor(product.source_platform)} border`}>
                                {product.source_platform}
                            </Badge>
                        )}
                        {product.discount_percentage > 0 && (
                            <Badge className="bg-red-500 text-white text-xs">
                                -{product.discount_percentage}%
                            </Badge>
                        )}
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {product.original_url && (
                            <Button
                                size="sm"
                                variant="secondary"
                                className="w-8 h-8 p-0 bg-white/90 hover:bg-white"
                                asChild
                            >
                                <a href={product.original_url} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </Button>
                        )}
                    </div>
                </div>

                <CardContent className="p-5 space-y-4">
                    {/* Title & Brand */}
                    <div className="space-y-2">
                        <h3 className="font-semibold text-slate-800 line-clamp-2 leading-snug">
                            {product.title}
                        </h3>
                        {product.brand && (
                            <p className="text-sm text-slate-600">{product.brand}</p>
                        )}
                    </div>

                    {/* Price Section */}
                    <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-xl font-bold text-slate-900">
                            {formatPrice(product.price, product.currency)}
                        </span>
                        {product.original_price && product.original_price > product.price && (
                            <span className="text-sm text-slate-500 line-through">
                                {formatPrice(product.original_price, product.currency)}
                            </span>
                        )}
                    </div>

                    {/* Rating & Reviews */}
                    {product.rating > 0 && (
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                                <span className="text-sm font-medium">{product.rating}</span>
                            </div>
                            {product.review_count > 0 && (
                                <span className="text-sm text-slate-500">
                                    ({product.review_count.toLocaleString()} reviews)
                                </span>
                            )}
                        </div>
                    )}

                    {/* Availability */}
                    <div className="flex items-center justify-between">
                        <Badge 
                            variant="outline" 
                            className={`text-xs ${getAvailabilityColor(product.availability)}`}
                        >
                            {product.availability?.replace('_', ' ').toUpperCase()}
                        </Badge>
                        
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(product.created_date), 'MMM d')}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onEdit(product)}
                            className="flex-1 h-9"
                        >
                            <Edit className="w-3 h-3 mr-1" />
                            Edit
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onDelete(product)}
                            className="h-9 text-red-600 hover:text-red-700 hover:border-red-300"
                        >
                            <Trash2 className="w-3 h-3" />
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
