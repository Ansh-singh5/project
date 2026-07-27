function Navbar() {
  return (
    <nav className="app-navbar">
      <div className="nav-brand">
        <span className="brand-mark">E</span>
        <div>
          <p className="nav-title">Ecommerce Catalog</p>
          <p className="nav-subtitle">Fashion, Laptop, Mobile</p>
        </div>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#catalog">Catalog</a>
        <a href="#about">About</a>
      </div>
    </nav>
  )
}

export default Navbar