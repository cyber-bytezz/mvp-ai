import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ImageOff, RefreshCw, X } from "lucide-react";
import { AdvancedProductExtractor } from "../extraction/AdvancedExtractor";

export default function ImagePreview({ imageUrl, onUrlChange, onRemove }) {
    const [hasError, setHasError] = useState(false);
    const [isEnhancing, setIsEnhancing] = useState(false);

    useEffect(() => {
        setHasError(false);
    }, [imageUrl]);

    const handleEnhance = () => {
        setIsEnhancing(true);
        const enhancedUrl = AdvancedProductExtractor.enhanceImageUrl(imageUrl);
        onUrlChange(enhancedUrl);
        // Give it a moment to re-render before clearing loading state
        setTimeout(() => setIsEnhancing(false), 300);
    };

    return (
        <div className="space-y-2">
            <div className="flex gap-2 items-center">
                <Input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => onUrlChange(e.target.value)}
                    placeholder="Image URL"
                    className="h-10 text-sm"
                />
                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={handleEnhance}
                    disabled={isEnhancing}
                    title="Attempt to enhance image URL"
                    className="h-10 w-10 flex-shrink-0"
                >
                    <RefreshCw className={`w-4 h-4 ${isEnhancing ? 'animate-spin' : ''}`} />
                </Button>
                {onRemove && (
                    <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={onRemove}
                        className="h-10 w-10 flex-shrink-0"
                    >
                        <X className="w-4 h-4" />
                    </Button>
                )}
            </div>
            
            {imageUrl && (
                <div className="p-2 border rounded-lg w-40 h-40 flex items-center justify-center">
                    {hasError ? (
                        <div className="text-center text-red-500">
                            <ImageOff className="mx-auto w-8 h-8" />
                            <p className="text-xs mt-1">Invalid Link</p>
                        </div>
                    ) : (
                        <img
                            src={imageUrl}
                            alt="Product Preview"
                            className="max-w-full max-h-full object-contain"
                            onError={() => setHasError(true)}
                        />
                    )}
                </div>
            )}
        </div>
    );
}