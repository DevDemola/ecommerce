import { useState, useEffect } from "react";
import "./ShowProducts.css";
import Categories from "../Categories/Categories";

const ShowProduct = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(0);

  const getProducts = async (category) => {
    try {
      let url =
        category === "all"
          ? "https://fakestoreapi.com/products"
          : `https://fakestoreapi.com/products/category/${category}`;

      const res = await fetch(url);
      const data = await res.json();
      setProducts(data);
      console.log("Products:", data);
    } catch (err) {
      console.log("Error fetching products", err);
    }
  };


  useEffect(() => {
    getProducts(selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <Categories
        setSelectedCategory={setSelectedCategory}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />

      <div className="card_wrapper">
        {products.map((item) => (
          <div key={item.id} className="card">
            <img src={item.image} alt={item.title} className="img" />
            <h4>{item.title}</h4>
            <p>${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShowProduct;
