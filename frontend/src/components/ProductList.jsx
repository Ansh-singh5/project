import Productcard from "./Productcard"

function ProductList({ products,onAddtocart,onEdit,onDelete }) {
  if (!products || products.length === 0) {
    return <div className="empty-state">No products available.</div>
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <Productcard key={product._id} product={product} onAddtocart={onAddtocart} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default ProductList
