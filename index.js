function getRecipe() {
    try {
        const recipeInput = document.querySelector("#searchRecipe");
        const recipeName = recipeInput.value;

        const recipeRes = fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${recipeName}`
        );

        // Promise Handling
        recipeRes
            .then((data) => {
                return data.json();
            })
            .then((data) => {
                const container = document.querySelector("#recipeContainer");

                if (!data.meals) {
                    container.innerHTML = "<h3>No recipe found!</h3>";
                    return;
                }

                // .map() query se har recipe ka html block banana
                const mealsHtml = data.meals.map((meal) => {
                    return `
                        <div>
                            <h2>${meal.strMeal}</h2>
                            <p><b>Category:</b> ${meal.strCategory}</p>
                            <p><b>Area:</b> ${meal.strArea}</p>
                            <img src="${meal.strMealThumb}" width="200" alt="${meal.strMeal}" />
                            <p><b>Instructions:</b> ${meal.strInstructions}</p>
                            <hr />
                        </div>
                    `;
                });

                // Screen par display karwana
                container.innerHTML = mealsHtml.join("");
            })
            .catch((err) => {
                console.log(err);
            });

    } catch (err) {
        console.log(err);
        alert("Something went wrong");
    }
}