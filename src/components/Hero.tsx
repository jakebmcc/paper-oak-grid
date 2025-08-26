const Hero = () => {
  return (
    <section className="container-suber py-16 md:py-24">
      <div className="max-w-4xl mx-auto text-center">
        <img 
          src="/lovable-uploads/3f30e95a-b58e-43e7-8ff0-b5d963631ddf.png" 
          alt="Oak tree illustration" 
          className="w-32 h-32 md:w-48 md:h-48 mx-auto mb-8 object-contain"
        />
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-semibold text-maroon mb-6 tracking-wide">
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