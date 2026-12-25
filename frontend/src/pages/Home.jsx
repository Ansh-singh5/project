import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import SearchBar from "../components/searchbar"
import { getProducts, createProduct, updateProduct, deleteProduct, getCategories } from "../services/productservices"
import Categoryfilter from "../components/Categoryfilter"
import Sortdropdown from "../components/Sortdropdown"
import ProductForm from "../components/Productform"
import ProductList from "../components/ProductList"
import Pagination from "../components/Pagination"
import Footer from "../components/Footer"

const defaultCategories = ["mobile", "laptop", "fashion"]

function Home() {
  const [search, setSearch] = useState("")
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState("All")
  const [categories, setCategories] = useState([])
  const [sort, setSort] = useState("")
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [cart,setCart]=useState([])
  const handleAddtocart=(product)=>{setCart([...cart,product])}
  const initialForm = {
    name: "",
    description: "",
    price: "",
    brand: "",
    category: "",
    stock: "",
    rating: "",
  }

  const [formData, setFormData] = useState(initialForm)
  const [submitErrors, setSubmitErrors] = useState([])
  const [submitError, setSubmitError] = useState("")

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchProducts(search, category, sort, page)
  }, [search, category, sort, page])

  const fetchProducts = async (
    searchText = "",
    selectedCategory = "All",
    sortType = "",
    pageNumber = 1,
    limit = 10
  ) => {
    try {
      const response = await getProducts(searchText, selectedCategory, sortType, pageNumber, limit)
      const responseProducts = response.data.products ?? response.data
      setProducts(responseProducts)
      setTotalPages(response.data.totalPages ?? 1)
    } catch (err) {
      console.log(err)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await getCategories()
      setCategories(response.data)
    } catch (err) {
      console.log(err)
    }
  }

  const handleEdit = (product) => {
    setEditProduct(product)
    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      brand: product.brand || "",
      category: product.category || "",
      stock: product.stock ?? "",
      rating: product.rating ?? "",
    })
  }

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id)
      await fetchProducts(search, category, sort, page)
    } catch (err) {
      console.log(err)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setSubmitError("")
    setSubmitErrors([])
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setSubmitError("")
    setSubmitErrors([])

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        rating: Number(formData.rating),
      }

      if (editProduct) {
        await updateProduct(editProduct._id, payload)
      } else {
        await createProduct(payload)
      }

      setFormData(initialForm)
      setEditProduct(null)
      setPage(1)
      await fetchProducts(search, category, sort, 1)
    } catch (err) {
      if (err.response?.data?.errors) {
        setSubmitErrors(err.response.data.errors.map((error) => `${error.param}: ${error.msg}`))
      } else if (err.response?.data?.message) {
        setSubmitError(err.response.data.message)
      } else if (editProduct) {
        setSubmitError("Unable to update product. Please try again.")
      } else {
        setSubmitError("Unable to create product. Please try again.")
      }
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const categoryOptions = Array.from(
    new Set([...(categories || []).map((item) => item.name), ...defaultCategories])
  )

  const handleSearchChange = (value) => {
    setPage(1)
    setSearch(value)
  }

  const handleCategoryChange = (value) => {
    setPage(1)
    setCategory(value)
  }

  const handleSortChange = (value) => {
    setPage(1)
    setSort(value)
  }
  <h2> CartItems:{cart.length} </h2>

  return (
    <div className="home-shell" id="home">
      <Navbar />

      <main className="home-content">
        <section className="hero-card">
          <div className="hero-content">
            <div>
              <p className="eyebrow">Fashion • Laptop • Mobile</p>
              <h1>Discover the latest essentials in one elegant shop.</h1>
              <p className="hero-copy">
                Browse premium products, filter by category, sort by preference, and manage your catalog with a clean dashboard built for modern shopping.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#catalog">Shop Now</a>
                <a className="button button-secondary" href="#about">Learn More</a>
              </div>
            </div>
            <div className="hero-highlight">
              <p>Featured Picks</p>
              <ul>
                <li>Trending fashion arrivals</li>
                <li>Powerful laptop deals</li>
                <li>Latest mobile releases</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="search-filter-row">
          <SearchBar search={search} setSearch={handleSearchChange} />
          <div className="filter-row">
            <Categoryfilter
              selectedCategory={category}
              setCategory={handleCategoryChange}
              categories={categoryOptions}
            />
            <Sortdropdown sort={sort} setSort={handleSortChange} />
          </div>
        </section>

        <section className="panel-grid" id="catalog">
          <div className="panel panel-form">
            <div className="panel-header">
              <h2>{editProduct ? "Edit Product" : "Add Product"}</h2>
              <p>Fill in product details for fashion, laptop, mobile, or all categories.</p>
            </div>
            <ProductForm
              formData={formData}
              categories={categoryOptions}
              loading={loading}
              onChange={handleChange}
              onSubmit={handleSubmit}
              error={submitError}
              errors={submitErrors}
              isEditing={Boolean(editProduct)}
            />
          </div>

          <div className="panel panel-list">
            <div className="panel-header">
              <h2>Product List</h2>
              <p>{products.length} products available</p>
            </div>
            <ProductList products={products} onAddtocart={handleAddtocart} onEdit={handleEdit} onDelete={handleDelete} />
            <Pagination page={page} setPage={setPage} totalPages={totalPages} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Home