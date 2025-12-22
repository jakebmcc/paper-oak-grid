import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

interface Product {
  name: string;
  description: string;
  url?: string;
  status: 'live' | 'development' | 'archived';
}

const products: Product[] = [
  {
    name: "Status At",
    description: "Track Status, Deliver Results",
    url: "https://statusat.com/",
    status: "live"
  },
  {
    name: "Crochet Crafters",
    description: "Start your next crochet masterpiece today!",
    url: "https://crochetcrafters.com/",
    status: "live"
  },
  {
    name: "PromptRef",
    description: "Reference once. Reuse forever.",
    url: "https://promptref.com/",
    status: "development"
  },
  {
    name: "Schedule.Events",
    description: "Scheduled messages throughout your event.",
    url: "https://schedule.events/",
    status: "development"
  },
  {
    name: "More soon…",
    description: "",
    status: "development"
  },
  {
    name: "Suber Oak Reports",
    description: "Weekly property market reports.",
    status: "archived"
  }
];

const ProductCard = ({ product }: { product: Product }) => {
  const content = (
    <Card className="border-warm-gray hover:border-maroon transition-colors h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-serif flex items-center gap-2">
          {product.name}
          {product.url && <ExternalLink className="w-4 h-4" />}
        </CardTitle>
      </CardHeader>
      {product.description && (
        <CardContent className="pt-0">
          <p className="text-sm text-muted-foreground">{product.description}</p>
        </CardContent>
      )}
    </Card>
  );

  if (product.url) {
    return (
      <a 
        href={product.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="block hover:no-underline"
      >
        {content}
      </a>
    );
  }

  return content;
};

const ProductColumn = ({ title, products }: { title: string; products: Product[] }) => (
  <div className="space-y-4">
    <h2 className="font-serif small-caps text-lg font-semibold text-maroon mb-3">
      {title}
    </h2>
    <div className="space-y-4">
      {products.map((product, index) => (
        <ProductCard key={index} product={product} />
      ))}
    </div>
  </div>
);

const ProductsGrid = () => {
  const liveProducts = products.filter(p => p.status === 'live');
  const developmentProducts = products.filter(p => p.status === 'development');
  const archivedProducts = products.filter(p => p.status === 'archived');

  return (
    <section id="products" className="container-suber py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
        <ProductColumn title="Live" products={liveProducts} />
        <ProductColumn title="In Development" products={developmentProducts} />
        <ProductColumn title="Didn't work out" products={archivedProducts} />
      </div>
    </section>
  );
};

export default ProductsGrid;