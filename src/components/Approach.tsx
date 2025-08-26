const Approach = () => {
  const principles = [
    "Small team.",
    "Clear scope.", 
    "Ship."
  ];

  return (
    <section className="container-suber py-12">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-serif font-semibold text-maroon mb-8 text-center">
          Our Approach
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {principles.map((principle, index) => (
            <div key={index} className="py-4">
              <p className="text-lg font-medium text-foreground">
                {principle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;