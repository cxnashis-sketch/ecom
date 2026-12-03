
import Profile from "./Profile";

function Navbar(props) {

  return (
    <nav className="navbar">

      <h2>Women's Fashion</h2>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <a href="#">About</a>
        <a href="#">Category</a>
      </div>

      <div className="nav-actions">

<input
  type="text"
  placeholder="Search products..."
  value={props.search}
  onChange={(e) => props.setSearch(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      props.onSearch();
    }
  }}
/>

        <button
  className="cart-btn"
  onClick={props.openCart}
>
  🛍️ Cart ({props.cartCount})
</button>
        <Profile />

      </div>

    </nav>
  );

}

export default Navbar;
