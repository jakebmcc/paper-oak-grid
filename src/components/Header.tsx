import { Trees } from "lucide-react";

const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="container-suber sticky top-0 bg-background/95 backdrop-blur-sm z-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 flex items-center justify-center">
            <img 
              src="/lovable-uploads/suberoaktree.webp" 
              alt="Suber Oak Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-serif font-semibold text-maroon">
              Suber Oak
            </h1>
          </div>
        </div>
        
        <nav aria-label="Primary navigation" className="flex gap-6">
          <button 
            onClick={() => scrollToSection('products')}
            className="text-foreground hover:text-accent transition-colors hover:underline text-sm md:text-base"
          >
            Products
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="text-foreground hover:text-accent transition-colors hover:underline text-sm md:text-base"
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;