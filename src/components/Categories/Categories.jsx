import { useEffect, useState } from "react";
import "./Categories.css";

const Categories = ({ setSelectedCategory, activeIndex, setActiveIndex }) => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const getAllCategories = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products/categories");
        const data = await res.json();

        // ✅ remove duplicates & add "all" at the start
        const uniqueCategories = ["all", ...new Set(data)];

        setCategories(uniqueCategories);
      } catch (error) {
        console.error(error);
      }
    };

    getAllCategories();
  }, []);

  return (
    <div className="category-wrapper">
      {categories.map((category, index) => (
        <div
          key={index}
          onClick={() => {
            setActiveIndex(index);
            setSelectedCategory(category); // ✅ tell ShowProduct which category was clicked
          }}
          className={`Category ${index === activeIndex ? "active" : ""}`}
        >
          <span>{category}</span>
        </div>
      ))}
    </div>
  );
};

export default Categories;
