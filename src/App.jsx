
import { useState, useRef} from "react";

import Navbar from "./componets/Navbar";
import Hero from "./componets/Hero";
import Category from "./componets/Category";
import Product from "./componets/Product";
import Cart from "./componets/Cart";
import Profile from "./componets/Profile";

import products from "./data/Products";

import "./App.css";

function App() {

  const productSectionRef = useRef(null);
  const handleSearch = () => {
  productSectionRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
};

  // STEP 1: States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // STEP 2: Add to Cart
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

  // STEP 3: Cart Count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // STEP 4: Remove From Cart
  const removeFromCart = (id) => {

    setCart(
      cart.filter((item) => item.id !== id)
    );

  };

  // STEP 5: Search and Category Filter

const filteredProducts = products.filter((item) => {

  const matchesSearch = item.name
    .toLowerCase()
    .includes(search.trim().toLowerCase());

  const matchesCategory =
    category === "All" || item.category === category;

  return matchesSearch && matchesCategory;

});






  // STEP 6: Display Website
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

<section className="products">

  <h2>Our Best Sellers</h2>

  <div className="product-list" ref={productSectionRef}>

    {filteredProducts.map((item) => (

      <Product
        key={item.id}
        product={item}
        addToCart={addToCart}
      />

    ))}

  </div>

</section>

<Cart
  cart={cart}
  removeFromCart={removeFromCart}
  showCart={showCart}
  closeCart={() => setShowCart(false)}
/>
    </div>

  );

}

export default App;
