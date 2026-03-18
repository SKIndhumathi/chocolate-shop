import { getAllProducts, getCategories } from "@/lib/notion";
import { ProductType } from "@/components/ProductCard";
import ProductGrid from "@/components/ProductGrid";

export const revalidate = 60;

export default async function ShopPage(props: { searchParams: Promise<{ category?: string }> }) {
  const searchParams = await props.searchParams;
  const activeCategory = searchParams.category;
  
  let allProducts: ProductType[] = [];
  let categories: any[] = [];
  
  try {
    [allProducts, categories] = await Promise.all([
      getAllProducts(),
      getCategories()
    ]);
  } catch (e) {
    console.error("Notion fetch failed:", e);
  }
  
  // Filter products by category (done on server)
  const filteredByCategory = activeCategory 
    ? allProducts.filter((p) => p.category?.name?.toLowerCase() === activeCategory.toLowerCase() || p.slug?.current === activeCategory)
    : allProducts;

  return (
    <div className="bg-brown-950 min-h-screen pb-32">
      {/* Shop Header */}
      <div className="relative py-24 md:py-32 text-center px-4 overflow-hidden border-b border-gold/10">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] -translate-y-1/2"></div>
        </div>
        
        <div className="relative z-10 space-y-6">
          <span className="text-gold tracking-[0.5em] uppercase text-[10px] font-black block mb-4">Discovery</span>
          <h1 className="text-5xl md:text-7xl font-serif text-gold-gradient tracking-tighter font-bold drop-shadow-2xl">Made with love</h1>
          <p className="text-brown-200 max-w-xl mx-auto font-light text-base leading-relaxed tracking-wide opacity-80">
            Explore our complete collection of artisanal chocolates, handcrafted for the most precious moments.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProductGrid 
          products={filteredByCategory} 
          categories={categories} 
          activeCategory={activeCategory} 
        />
      </div>
    </div>
  );
}
