{
  "name": "Product",
  "type": "object",
  "properties": {
    "title": {
      "type": "string",
      "description": "Product title/name"
    },
    "original_url": {
      "type": "string",
      "description": "Original product URL"
    },
    "price": {
      "type": "number",
      "description": "Current price"
    },
    "original_price": {
      "type": "number",
      "description": "Original price before discount"
    },
    "currency": {
      "type": "string",
      "default": "USD",
      "description": "Price currency"
    },
    "discount_percentage": {
      "type": "number",
      "description": "Discount percentage"
    },
    "image_url": {
      "type": "string",
      "description": "Main product image URL (highest quality)"
    },
    "additional_images": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Additional product images"
    },
    "description": {
      "type": "string",
      "description": "Product description"
    },
    "specifications": {
      "type": "string",
      "description": "Product specifications"
    },
    "features": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Key product features"
    },
    "rating": {
      "type": "number",
      "description": "Product rating (out of 5)"
    },
    "review_count": {
      "type": "number",
      "description": "Number of reviews"
    },
    "availability": {
      "type": "string",
      "enum": [
        "in_stock",
        "out_of_stock",
        "limited",
        "unknown"
      ],
      "default": "unknown",
      "description": "Product availability status"
    },
    "brand": {
      "type": "string",
      "description": "Product brand"
    },
    "category": {
      "type": "string",
      "description": "Product category"
    },
    "size_options": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Available sizes"
    },
    "color_options": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Available colors"
    },
    "seller_name": {
      "type": "string",
      "description": "Seller/vendor name"
    },
    "delivery_info": {
      "type": "string",
      "description": "Delivery time and shipping information"
    },
    "return_policy": {
      "type": "string",
      "description": "Return policy information"
    },
    "warranty": {
      "type": "string",
      "description": "Warranty information"
    },
    "tags": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Product tags and keywords"
    },
    "source_platform": {
      "type": "string",
      "description": "Source platform (Amazon, Flipkart, etc.)"
    },
    "sku": {
      "type": "string",
      "description": "Product SKU or model number"
    },
    "extraction_method": {
      "type": "string",
      "enum": [
        "ai_full",
        "metadata_fallback",
        "manual"
      ],
      "default": "ai_full",
      "description": "How the data was extracted"
    },
    "extraction_quality": {
      "type": "string",
      "enum": [
        "excellent",
        "good",
        "partial",
        "poor"
      ],
      "default": "good",
      "description": "Quality of data extraction"
    }
  },
  "required": [
    "title",
    "original_url"
  ]
}