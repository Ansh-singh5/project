import React from "react"

function ProductForm({ formData, categories, loading, onChange, onSubmit, error, errors, isEditing = false }) {
  return (
    <form className="product-form" onSubmit={onSubmit}>
      {error && <div className="form-error">{error}</div>}
      {errors && errors.length > 0 && (
        <div className="form-error-list">
          {errors.map((err, index) => (
            <div key={index}>{err}</div>
          ))}
        </div>
      )}
      <div className="form-grid">
        <label className="field-group">
          <span>Name</span>
          <input
            className="input-field"
            name="name"
            value={formData.name}
            onChange={onChange}
            placeholder="Product Name"
            required
          />
        </label>

        <label className="field-group">
          <span>Brand</span>
          <input
            className="input-field"
            name="brand"
            value={formData.brand}
            onChange={onChange}
            placeholder="Brand"
            required
          />
        </label>

        <label className="field-group">
          <span>Price</span>
          <input
            className="input-field"
            name="price"
            value={formData.price}
            onChange={onChange}
            placeholder="Price"
            type="number"
            min="0"
            step="0.01"
            required
          />
        </label>

        <label className="field-group">
          <span>Stock</span>
          <input
            className="input-field"
            name="stock"
            value={formData.stock}
            onChange={onChange}
            placeholder="Stock"
            type="number"
            min="0"
          />
        </label>

        <label className="field-group">
          <span>Rating</span>
          <input
            className="input-field"
            name="rating"
            value={formData.rating}
            onChange={onChange}
            placeholder="Rating"
            type="number"
            min="0"
            max="5"
            step="0.1"
          />
        </label>

        <label className="field-group">
          <span>Category</span>
          {categories && categories.length > 0 ? (
            <select
              className="select-field"
              name="category"
              value={formData.category}
              onChange={onChange}
              required
            >
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          ) : (
            <input
              className="input-field"
              name="category"
              value={formData.category}
              onChange={onChange}
              placeholder="Category"
              required
            />
          )}
        </label>
      </div>

      <label className="field-group full-width">
        <span>Description</span>
        <textarea
          className="textarea-field"
          name="description"
          value={formData.description}
          onChange={onChange}
          placeholder="Description"
          rows="4"
        />
      </label>

      <button className="button-primary" type="submit" disabled={loading}>
        {loading ? (isEditing ? "Updating..." : "Creating...") : isEditing ? "Update Product" : "Create Product"}
      </button>
    </form>
  )
}

export default ProductForm
