import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.css"


export default function MealDetails({ mealId, close }) {
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    const fetchOne = async () => {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
      );
      setMeal(res.data.meals[0]);
    };
    fetchOne();
  }, [mealId]);

  if (!meal) return null;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim() !== "") {
      ingredients.push(`${ing} - ${measure}`);
    }
  }

  return (
    <div
      className="modal show fade"
      style={{ display: "block", background: "rgba(0,0,0,0.6)" }}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">{meal.strMeal}</h5>
            <button className="btn-close" onClick={close}></button>
          </div>

          <div className="modal-body">
            <img
              src={meal.strMealThumb}
              className="img-fluid mb-3 d-block mx-auto"
              style={{ borderRadius: "12px" }}
              alt=""
            />

            <h4>Ingredients</h4>
            <ul>
              {ingredients.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <h4 className="mt-4">Instructions</h4>
            <p>{meal.strInstructions}</p>

            {meal.strYoutube && (
              <div className="mt-3">
                <h5>YouTube Tutorial</h5>
                <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                  {meal.strYoutube}
                </a>
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={close}>
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}