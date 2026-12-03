
function Product(props) {

  return (
    <div className="product-card">

      <img
        src={props.product.image}
        alt={props.product.name}
      />

      <h3>{props.product.name}</h3>

      <p>₹{props.product.price}</p>

      <p>{props.product.category}</p>

      <button
        onClick={() => props.addToCart(props.product)}
      >
        Add to Cart
      </button>

    </div>
  );

}

export default Product;
