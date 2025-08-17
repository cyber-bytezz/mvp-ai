import { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus } from 'lucide-react';
import ProductGrid from '@/components/dashboard/ProductGrid';
import StatsOverview from '@/components/dashboard/StatsOverview';
import ProductUrlModal from '@/components/modals/ProductUrlModal';
import { useToast } from '@/components/ui/use-toast';

// Create a client
const queryClient = new QueryClient();

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : [];
  });
  const { toast } = useToast();

  // Save products to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const handleExtractProduct = async (url) => {
    try {
      // In a real app, you would call your API here
      // const response = await fetch('/api/extract', { method: 'POST', body: JSON.stringify({ url }) });
      // const data = await response.json();
      
      // Mock response for demo
      const mockProduct = {
        id: Date.now().toString(),
        title: 'Sample Product',
        price: 99.99,
        original_price: 129.99,
        currency: 'USD',
        image_url: 'https://via.placeholder.com/300',
        description: 'This is a sample product description.',
        brand: 'Sample Brand',
        category: 'Electronics',
        rating: 4.5,
        review_count: 128,
        availability: 'in_stock',
        source_platform: 'Amazon',
        original_url: url,
        created_date: new Date().toISOString(),
        extraction_method: 'ai_full',
        extraction_quality: 'good'
      };
      
      setProducts(prev => [mockProduct, ...prev]);
      toast({
        title: 'Success',
        description: 'Product extracted successfully!',
      });
    } catch (error) {
      console.error('Error extracting product:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to extract product. Please try again.',
      });
    }
  };

  const handleEditProduct = (updatedProduct) => {
    setProducts(prev => 
      prev.map(p => p.id === updatedProduct.id ? updatedProduct : p)
    );
  };

  const handleDeleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    toast({
      title: 'Deleted',
      description: 'Product has been removed.',
    });
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-slate-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">Product Scraper AI</h1>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  className="pl-10 w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Product
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <StatsOverview products={products} />
          <ProductGrid 
            products={products}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
            searchTerm={searchTerm}
          />
        </main>

        <ProductUrlModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onExtract={handleExtractProduct}
        />
        <Toaster />
      </div>
    </QueryClientProvider>
  )
}

export default App;
