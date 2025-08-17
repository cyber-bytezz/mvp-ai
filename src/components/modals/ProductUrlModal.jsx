import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Globe, Zap, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductUrlModal({ isOpen, onClose, onExtract }) {
    const [url, setUrl] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const validateUrl = (urlString) => {
        try {
            const validUrl = new URL(urlString);
            return validUrl.protocol === 'http:' || validUrl.protocol === 'https:';
        } catch {
            return false;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!url.trim()) {
            setError("Please enter a product URL");
            return;
        }

        if (!validateUrl(url)) {
            setError("Please enter a valid URL (including http:// or https://)");
            return;
        }

        setIsLoading(true);
        try {
            await onExtract(url.trim());
            setUrl("");
            onClose();
        } catch (err) {
            setError(err.message || "Failed to extract product data. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md border-0 shadow-2xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    <DialogHeader className="text-center pb-6">
                        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                            <Globe className="w-8 h-8 text-white" />
                        </div>
                        <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                            Extract Product Details
                        </DialogTitle>
                        <p className="text-slate-600 mt-2">
                            Paste any product URL from Amazon, Flipkart, Myntra, or other stores
                        </p>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-3">
                            <Label htmlFor="url" className="text-sm font-medium text-slate-700">
                                Product URL
                            </Label>
                            <div className="relative">
                                <Input
                                    id="url"
                                    type="url"
                                    placeholder="https://www.amazon.com/product/..."
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    className="pr-12 h-12 text-base border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                                    disabled={isLoading}
                                />
                                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                    <Globe className="w-5 h-5 text-slate-400" />
                                </div>
                            </div>
                        </div>

                        {error && (
                            <Alert variant="destructive" className="border-red-200 bg-red-50">
                                <AlertCircle className="h-4 w-4" />
                                <AlertDescription className="text-red-700">
                                    {error}
                                </AlertDescription>
                            </Alert>
                        )}

                        <div className="flex gap-3 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onClose}
                                disabled={isLoading}
                                className="flex-1 h-12"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={isLoading || !url.trim()}
                                className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Extracting...
                                    </>
                                ) : (
                                    <>
                                        <Zap className="w-4 h-4 mr-2" />
                                        Extract Product
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>

                    <div className="mt-6 p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5">
                                <Zap className="w-3 h-3 text-blue-600" />
                            </div>
                            <div className="text-xs text-slate-600">
                                <strong className="text-slate-700">Smart Extraction:</strong> Our AI will attempt to extract all product details. If blocked, we'll provide editable fields with available metadata.
                            </div>
                        </div>
                    </div>
                </motion.div>
            </DialogContent>
        </Dialog>
    );
}