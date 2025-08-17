
import React from "react";
import { InvokeLLM } from "@/integrations/Core";

export class AdvancedProductExtractor {
    static async extractProductData(url) {
        try {
            const prompt = `
                ULTRA-ADVANCED PRODUCT EXTRACTION TASK
                URL: ${url}
                
                You are a world-class scraping AI. Your mission is to extract product data with extreme precision, focusing critically on images.
                
                **PRIMARY DIRECTIVE: IMAGE EXTRACTION (HIGHEST PRIORITY)**
                
                You MUST inspect the raw HTML of the product page for image tags. Your process for each image should be:
                
                1.  **Find the Main Image:** Locate the primary product image element.
                2.  **Inspect 'srcset':**
                    - CRITICAL: Check for a 'srcset' attribute. It contains multiple image resolutions.
                    - Example: \`srcset=".../832/832/... 2x, .../416/416/... 1x"\`
                    - **You MUST parse this attribute and extract the URL associated with the highest resolution descriptor (e.g., '2x', '3x', or the largest 'w' unit).** For the example above, you must return the '.../832/832/...' URL. This is non-negotiable.
                3.  **Fallback to 'src':** If 'srcset' is not available, use the 'src' attribute.
                4.  **Find Additional Images:**
                    - Locate the gallery of thumbnails.
                    - For each thumbnail, repeat the 'srcset'/'src' inspection to get the best possible thumbnail URL.
                    - **More Importantly:** Find the link to the FULL-SIZE image associated with each thumbnail. This might be in a parent \`<a>\` tag's \`href\` or a \`data-zoom-image\` attribute. Extract this full-size URL for the 'additional_images' array.
                
                **SECONDARY DIRECTIVES: FULL DATA SPECTRUM**
                - Extract all other fields as before: price, description, rating, features, variants (size/color), seller, logistics, etc.
                - Be meticulous.
                
                Return the most complete, highest-quality data possible in the requested JSON format. The quality of your image extraction is the primary measure of success.
            `;

            const response = await InvokeLLM({
                prompt: prompt,
                add_context_from_internet: true,
                response_json_schema: {
                    type: "object",
                    properties: {
                        title: { type: "string" },
                        price: { type: "number" },
                        original_price: { type: "number" },
                        currency: { type: "string" },
                        image_url: { type: "string" },
                        additional_images: { 
                            type: "array", 
                            items: { type: "string" } 
                        },
                        description: { type: "string" },
                        specifications: { type: "string" },
                        features: { 
                            type: "array", 
                            items: { type: "string" } 
                        },
                        rating: { type: "number" },
                        review_count: { type: "number" },
                        brand: { type: "string" },
                        category: { type: "string" },
                        size_options: { 
                            type: "array", 
                            items: { type: "string" } 
                        },
                        color_options: { 
                            type: "array", 
                            items: { type: "string" } 
                        },
                        availability: { 
                            type: "string", 
                            enum: ["in_stock", "out_of_stock", "limited", "unknown"] 
                        },
                        seller_name: { type: "string" },
                        delivery_info: { type: "string" },
                        return_policy: { type: "string" },
                        warranty: { type: "string" },
                        source_platform: { type: "string" },
                        sku: { type: "string" },
                        tags: { 
                            type: "array", 
                            items: { type: "string" } 
                        }
                    }
                }
            });

            // Run all URLs through the client-side enhancer for final polish
            const polishedData = this.polishAllImageUrls(response);
            
            // Add metadata
            const finalData = this.enhanceExtractedData(polishedData, url);
            
            return finalData;
            
        } catch (error) {
            console.error("Advanced extraction failed:", error);
            return this.fallbackExtraction(url);
        }
    }

    static polishAllImageUrls(data) {
        if (!data) return data;
        
        const polished = { ...data };
        
        if (polished.image_url) {
            polished.image_url = this.enhanceImageUrl(polished.image_url);
        }
        
        if (polished.additional_images && Array.isArray(polished.additional_images)) {
            polished.additional_images = polished.additional_images.map(imgUrl => 
                this.enhanceImageUrl(imgUrl)
            );
        }
        
        return polished;
    }

    static enhanceExtractedData(data, originalUrl) {
        const enhanced = { ...data };
        
        // Image URLs are now enhanced by polishAllImageUrls before this function is called.
        // So, the direct enhancement logic for image_url and additional_images is no longer needed here.
        
        // Add metadata
        enhanced.original_url = originalUrl;
        enhanced.extraction_method = this.determineExtractionMethod(enhanced);
        enhanced.extraction_quality = this.assessExtractionQuality(enhanced);
        
        // Auto-detect platform from URL
        if (!enhanced.source_platform) {
            enhanced.source_platform = this.detectPlatform(originalUrl);
        }
        
        return enhanced;
    }

    static enhanceImageUrl(imageUrl) {
        if (!imageUrl) return imageUrl;
        
        try {
            const url = new URL(imageUrl);
            
            // Flipkart image enhancement
            if (url.hostname.includes('flixcart.com')) {
                // Replace with highest quality version
                let enhanced = imageUrl;
                enhanced = enhanced.replace('/416/416/', '/832/832/');
                enhanced = enhanced.replace('/128/128/', '/832/832/'); // <-- Added this rule for thumbnails
                enhanced = enhanced.replace('?q=70', '?q=90');
                enhanced = enhanced.replace('&crop=false', '');
                return enhanced;
            }
            
            // Amazon image enhancement
            if (url.hostname.includes('amazon')) {
                // Extract ASIN and construct high-res URL
                const enhanced = imageUrl.replace(/\._[A-Z0-9,]+_\./, '._SL1500_.');
                return enhanced;
            }
            
            // Myntra image enhancement
            if (url.hostname.includes('myntra')) {
                return imageUrl.replace('/w_108,q_70/', '/w_1080,q_90/');
            }
            
            return imageUrl;
            
        } catch (error) {
            return imageUrl;
        }
    }

    static detectPlatform(url) {
        const hostname = new URL(url).hostname.toLowerCase();
        
        if (hostname.includes('amazon')) return 'Amazon';
        if (hostname.includes('flipkart')) return 'Flipkart';
        if (hostname.includes('myntra')) return 'Myntra';
        if (hostname.includes('ajio')) return 'Ajio';
        if (hostname.includes('nykaa')) return 'Nykaa';
        if (hostname.includes('meesho')) return 'Meesho';
        if (hostname.includes('snapdeal')) return 'Snapdeal';
        if (hostname.includes('paytm')) return 'Paytm Mall';
        
        return hostname.replace('www.', '');
    }

    static determineExtractionMethod(data) {
        const fieldCount = Object.values(data).filter(value => 
            value !== null && value !== undefined && value !== ''
        ).length;
        
        if (fieldCount >= 8 && data.image_url && data.price && data.description) {
            return 'ai_full';
        } else if (fieldCount >= 4) {
            return 'metadata_fallback';
        }
        return 'manual';
    }

    static assessExtractionQuality(data) {
        let score = 0;
        
        // Essential fields
        if (data.title) score += 2;
        if (data.price) score += 2;
        if (data.image_url) score += 2;
        
        // Important fields
        if (data.description) score += 1;
        if (data.rating) score += 1;
        if (data.brand) score += 1;
        
        // Nice to have
        if (data.specifications) score += 1;
        if (data.features?.length > 0) score += 1;
        if (data.additional_images?.length > 0) score += 1;
        if (data.delivery_info) score += 1;
        
        if (score >= 9) return 'excellent';
        if (score >= 6) return 'good';
        if (score >= 4) return 'partial';
        return 'poor';
    }

    static async fallbackExtraction(url) {
        try {
            const prompt = `
                FALLBACK EXTRACTION for URL: ${url}
                
                The primary extraction failed. Please extract whatever basic information you can find:
                - Page title (clean product name)
                - Any price information visible
                - Basic meta description
                - Any available image URLs
                - Platform/domain identification
                
                Even minimal data is helpful. Return whatever you can extract.
            `;

            const response = await InvokeLLM({
                prompt: prompt,
                add_context_from_internet: true,
                response_json_schema: {
                    type: "object",
                    properties: {
                        title: { type: "string" },
                        price: { type: "number" },
                        image_url: { type: "string" },
                        description: { type: "string" },
                        source_platform: { type: "string" }
                    }
                }
            });

            return {
                ...response,
                original_url: url,
                extraction_method: 'metadata_fallback',
                extraction_quality: 'poor'
            };
            
        } catch (error) {
            // Last resort - create minimal product from URL
            const hostname = new URL(url).hostname;
            return {
                title: `Product from ${hostname}`,
                original_url: url,
                source_platform: this.detectPlatform(url),
                extraction_method: 'manual',
                extraction_quality: 'poor'
            };
        }
    }
}

export default AdvancedProductExtractor;
