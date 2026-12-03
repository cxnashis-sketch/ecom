
function Category(props) {

  const categories = [
    "All",
    "Dresses",
    "Tops",
    "Jeans",
    "Accessories"
  ];

  return (
    <section className="category">

      <h2>Shop by Category</h2>

      <div className="category-list">

        {categories.map((item) => (

          <button
            key={item}
            onClick={() => props.setCategory(item)}
            className={
              props.category === item ? "active" : ""
            }
          >
            {item}
          </button>

        ))}

      </div>

    </section>
  );
}

export default Category;
