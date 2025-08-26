const Contact = () => {
  return (
    <section id="contact" className="container-suber py-12">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl font-serif font-semibold text-maroon mb-8">
          Contact
        </h2>
        <p className="text-lg text-foreground">
          Say hello at{" "}
          <a 
            href="mailto:hello@suberoak.co"
            className="text-maroon hover:underline font-medium"
          >
            hello@suberoak.co
          </a>
          .
        </p>
      </div>
    </section>
  );
};

export default Contact;