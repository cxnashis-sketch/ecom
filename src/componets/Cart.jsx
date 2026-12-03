
function Cart(props) {

  const total = props.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (!props.showCart) {
    return null;
  }

  return (

    <div className="cart-overlay">

      <div className="cart-box">

        <div className="cart-header">

          <h2>My Shopping Cart 🛍️</h2>

          <button onClick={props.closeCart}>
            ✕
          </button>

        </div>

        {props.cart.length === 0 ? (

          <p>Your cart is empty!</p>

        ) : (

          props.cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
              />

              <div className="cart-details">

                <h3>{item.name}</h3>

                <p>Price: ₹{item.price}</p>

                <p>Quantity: {item.quantity}</p>

                <p>
                  Subtotal: ₹{item.price * item.quantity}
                </p>

                <button
                  onClick={() => props.removeFromCart(item.id)}
                >
                  Remove
                </button>

              </div>

            </div>

          ))

        )}

        <div className="cart-total">

          <h3>Total: ₹{total}</h3>

        </div>

      </div>

    </div>

  );

}

export default Cart;
