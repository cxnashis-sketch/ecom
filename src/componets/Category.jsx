
const categories = [
  {
    name: "All",
    image: "/images/all.jpg"
  },
  {
    name: "Tops",
    image: "/images/top1.jpg"
  },
  {
    name: "Kurtis",
    image: "/images/top1.jpg"
  },
  {
    name: "Shoes",
    image: "/images/top1.jpg"
  },
  {
    name: "Dresses",
    image: "/images/top1.jpg"
  },
  {
    name: "Jeans",
    image: "/images/top1.jpg"
  }
];

function Category({ category, setCategory }) {

  return (

    <section className="category-section">

      <h2>Shop By Category</h2>

      <div className="category-list">

        {categories.map((item) => (

          <div
            className={`category-card ${
              category === item.name ? "active" : ""
            }`}
            key={item.name}
            onClick={() => setCategory(item.name)}
          >

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

          </div>

        ))}

      </div>

    </section>

  );

}

export default Category;
