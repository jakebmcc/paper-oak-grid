const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="container-suber py-8 border-t border-warm-gray">
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          © {currentYear} Suber Oak · suberoak.co
        </p>
      </div>
    </footer>
  );
};

export default Footer;