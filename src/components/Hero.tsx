const Hero = () => {
  return (
    <section className="container-suber py-8 md:py-12 lg:py-16">
      <div className="max-w-4xl mx-auto text-center">
        {/* Hero Tree Image */}
        <div className="mb-12 flex justify-center">
          <picture>
            <source srcSet="/lovable-uploads/suberoaktree.webp" type="image/webp" />
            <img 
              src="/lovable-uploads/suberoaktree.webp" 
              alt="Suber Oak Tree" 
              width="400" 
              height="300" 
              loading="lazy" 
              decoding="async"
              className="w-64 h-48 sm:w-80 sm:h-60 md:w-96 md:h-72 lg:w-[500px] lg:h-[375px] xl:w-[600px] xl:h-[450px] object-contain"
            />
          </picture>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-maroon mb-8">
          Suber Oak
        </h1>
        <p className="text-lg md:text-xl text-foreground mb-4 max-w-2xl mx-auto">
          We build simple software products that fit specific needs.
        </p>
      </div>
    </section>
  );
};

export default Hero;