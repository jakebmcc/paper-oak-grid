const Hero = () => {
  return (
    <section className="container-suber py-16 md:py-24">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <img 
            src="/lovable-uploads/8cff56c8-319c-4796-bf69-4dc95e288091.png" 
            alt="Suber Oak - Beautiful red oak tree logo" 
            className="w-48 md:w-64 lg:w-72 mx-auto"
          />
        </div>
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