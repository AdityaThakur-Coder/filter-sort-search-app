import { useState, useEffect } from "react";
import "./App.css";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [filterCategory, setFilterCategory] = useState("all");

  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce effect — updates debouncedSearch 500ms after typing stops
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);

    return () => clearTimeout(handler); // Cleanup timeout on re-render
  }, [searchTerm]);

  // Fetch data once
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch((err) => console.error(err));
  }, []);

  // Filter, search, and sort
  useEffect(() => {
    let updatedList = [...products];

    // Filter by category
    if (filterCategory !== "all") {
      updatedList = updatedList.filter(
        (p) => p.category.toLowerCase() === filterCategory.toLowerCase()
      );
    }

    // Search
    if (debouncedSearch.trim() !== "") {
      updatedList = updatedList.filter((p) =>
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    // Sort
    updatedList.sort((a, b) => {
      if (sortOrder === "asc") {
        return a.title.localeCompare(b.title);
      } else {
        return b.title.localeCompare(a.title);
      }
    });

    setFilteredProducts(updatedList);
  }, [products, filterCategory, sortOrder, debouncedSearch]);

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>Product List</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      {/* Filter */}
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      >
        <option value="all">All Categories</option>
        <option value="men's clothing">Men's Clothing</option>
        <option value="women's clothing">Women's Clothing</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewelery</option>
      </select>

      {/* Sort */}
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        style={{ padding: "8px" }}
      >
        <option value="asc">Sort A-Z</option>
        <option value="desc">Sort Z-A</option>
      </select>

      {/* Product List */}
      <ul style={{ marginTop: "20px" }}>
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((p) => (
            <li key={p.id} style={{ marginBottom: "8px" }}>
              <strong>{p.title}</strong> — ${p.price}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
