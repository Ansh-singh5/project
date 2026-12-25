function Productcard({ product, onAddtocart, onEdit, onDelete }) {
  const price = Number(product.price || 0).toFixed(2)

  const handleDelete = () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?")

    if (confirmDelete && onDelete) {
      onDelete(product._id)
    }
  }

  return (
    <article className="product-card">
      <div className="product-card-header">
        <div>
          <p className="product-category-label">{product.category || "Uncategorized"}</p>
          <h3>{product.name}</h3>
        </div>
        <span className="product-price">${price}</span>
      </div>
    <button onClick={()=>onAddtocart(product)}>
      Add to cart
    </button>
      <p className="product-brand">{product.brand}</p>
      <p className="product-description">{product.description}</p>

      <div className="product-card-footer">
        <span>{product.stock ?? 0} in stock</span>
        <span>{product.rating ?? 0} ★</span>
      </div>
      <div className="product-card-actions">
        <button type="button" onClick={() => onEdit(product)}>
          Edit
        </button>
        <button type="button" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </article>
  )
}

export default Productcard