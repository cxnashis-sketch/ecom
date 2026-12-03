
import { useState, useRef, useEffect } from "react";

import Navbar from "./componets/Navbar";
import Hero from "./componets/Hero";
import Category from "./componets/Category";
import Product from "./componets/Product";
import Cart from "./componets/Cart";
import OfferBanner from "./componets/OfferBanner";
import Footer from "./componets/Footer";

import products from "./data/Products";

import "./App.css";

function App() {

  // STEP 1: STATES

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // STEP 2: PAGINATION STATE

  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 6;

  // STEP 3: PRODUCT SECTION REFERENCE

  const productSectionRef = useRef(null);

  // STEP 4: RESET PAGE WHEN SEARCH OR CATEGORY CHANGES

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);

  // STEP 5: SEARCH BUTTON FUNCTION

  const handleSearch = () => {
    productSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  // STEP 6: ADD TO CART

  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {

      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );

    } else {

      setCart([
        ...cart,
        { ...product, quantity: 1 }
      ]);

    }

  };

  // STEP 7: CART COUNT

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // STEP 8: REMOVE FROM CART

  const removeFromCart = (id) => {

    setCart(
      cart.filter((item) => item.id !== id)
    );

  };

  // STEP 9: SEARCH AND CATEGORY FILTER

  const filteredProducts = products.filter((item) => {

    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;

  });

  // STEP 10: PAGINATION LOGIC

  const indexOfLastProduct = currentPage * productsPerPage;

  const indexOfFirstProduct =
    indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  // STEP 11: DISPLAY WEBSITE

  return (

    <div>

      <Navbar
        search={search}
        setSearch={setSearch}
        cartCount={cartCount}
        openCart={() => setShowCart(true)}
        onSearch={handleSearch}
      />

      <Hero />

      <Category
        category={category}
        setCategory={setCategory}
      />

      {/* PRODUCTS SECTION */}

      <section
        className="products"
        ref={productSectionRef}
      >

        <h2>Our Best Sellers</h2>

        <div className="product-list">

          {currentProducts.length > 0 ? (

            currentProducts.map((item) => (

              <Product
                key={item.id}
                product={item}
                addToCart={addToCart}
              />

            ))

          ) : (

            <h3>No products found!</h3>

          )}

        </div>

        {/* PAGINATION */}

        {totalPages > 1 && (

          <div className="pagination">

            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (

              <button
                key={page}
                className={
                  currentPage === page ? "active" : ""
                }
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>

            ))}

            <button
              disabled={
                currentPage === totalPages ||
                totalPages === 0
              }
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>

          </div>

        )}

      </section>

      {/* CART */}

      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
        showCart={showCart}
        closeCart={() => setShowCart(false)}
      />

      {/* OFFER BANNER */}

      <OfferBanner />

      {/* FOOTER */}

      <Footer />

    </div>

  );

}

export default App;
