import { useParams } from 'react-router-dom';
import { useGetMealByIdQuery } from '../services/mealApi';


function RecipeDetail() {
  const { id } = useParams();
  const { data, isLoading } = useGetMealByIdQuery(id);

  if (isLoading || !data) return <p>Loading...</p>;

  const meal = data.meals[0];

  // Split instructions into paragraphs
  const instructions = meal.strInstructions
    .split('\r\n')
    .filter(p => p.trim() !== '');

  // Extract ingredients dynamically
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient) ingredients.push(`${measure} ${ingredient}`);
  }

  return (
    <div className="detail-container">
      <button onClick={() => window.history.back()} className="back-btn">← Back</button>
      <h1>{meal.strMeal}</h1>

      <div className="detail-content">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="detail-img" />

        <div className="detail-text">
          <h2>Ingredients</h2>
          <ul>
            {ingredients.map((ing, idx) => <li key={idx}>{ing}</li>)}
          </ul>

          <h2>Instructions</h2>
          {instructions.map((inst, idx) => <p key={idx}>{inst}</p>)}
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;