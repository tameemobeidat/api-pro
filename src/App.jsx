import React, { useEffect, useState } from "react";
import axios from "axios";
import MealDetails from "./MealDetails";
import "bootstrap/dist/css/bootstrap.css"

function App() {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedMealId, setSelectedMealId] = useState(null);

  useEffect(() => {
    fetchMeals("chicken");
    fetchCategories();
  }, []);

  const fetchMeals = async (query) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      setMeals(res.data.meals || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/list.php?c=list"
      );
      setCategories(res.data.meals);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchByCategory = async (category) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
      );
      setMeals(res.data.meals || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">

      <h1 className="text-center mb-4">Amazing Meals Explorer</h1>

      {/* Search + Category Filter */}
      <div className="row mb-3 g-3">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Search meals..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              fetchMeals(e.target.value);
            }}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              fetchByCategory(e.target.value);
            }}
          >
            <option value="">Filter by category</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat.strCategory}>
                {cat.strCategory}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading */}
      {loading && <h3 className="text-center">Loading...</h3>}

      {/* Cards */}
      <div className="row">
        {meals.map((meal) => (
          <div key={meal.idMeal} className="col-md-4 col-lg-3 mb-4">
            <div
              className="card shadow h-100"
              style={{ borderRadius: "12px", cursor: "pointer" }}
              onClick={() => setSelectedMealId(meal.idMeal)}
            >
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="card-img-top"
                style={{
                  height: "200px",
                  objectFit: "cover",
                  borderTopLeftRadius: "12px",
                  borderTopRightRadius: "12px",
                }}
              />
              <div className="card-body">
                <h5 className="card-title">{meal.strMeal}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedMealId && (
        <MealDetails
          mealId={selectedMealId}
          close={() => setSelectedMealId(null)}
        />
      )}
    </div>
  );
}

export default App;