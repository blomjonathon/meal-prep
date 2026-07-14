const meals = {
    breakfast: [
        { name: 'Oatmeal', ingredients: ['Oats', 'Milk', 'Banana'] },
        { name: 'Eggs', ingredients: ['Eggs', 'Bread', 'Butter'] },
        { name: 'Pancakes', ingredients: ['Flour', 'Milk', 'Eggs'] }
    ],
    lunch: [
        { name: 'Salad', ingredients: ['Lettuce', 'Tomato', 'Dressing'] },
        { name: 'Sandwich', ingredients: ['Bread', 'Ham', 'Cheese'] },
        { name: 'Pasta', ingredients: ['Pasta', 'Sauce', 'Cheese'] }
    ],
    dinner: [
        { name: 'Brats', ingredients: ['Brats', 'Buns', 'Mustard', 'Ketchup', 'Waffle fries'] },
        { name: 'Frozen Pizza', ingredients: ['Frozen pizza'] },
        { name: 'Eggroll Bowl', ingredients: ['Egg rolls', 'Cabbage'] },
        { name: 'Tacos', ingredients: ['Beef', 'Cheese', 'Sour cream', 'Lettuce', 'Taco sauce', 'Limes'] },
        {
            name: 'Mexican Tacos',
            ingredients: [
                'Flank or skirt steak', 'Garlic', 'Limes', 'Orange', 'Vegetable oil',
                'Ground cumin', 'Chili powder', 'Dried oregano', 'Salt', 'Black pepper',
                'Corn tortillas', 'White onion', 'Cilantro', 'Salsa roja or verde', 'Radishes (optional)'
            ],
            recipe: {
                ingredients: {
                    'For the meat': [
                        '2 lbs (900 g) flank steak or skirt steak',
                        '3 cloves garlic, minced',
                        'Juice of 2 limes',
                        'Juice of 1 orange',
                        '2 tbsp vegetable oil',
                        '1 tsp ground cumin',
                        '1 tsp chili powder (optional; many traditional recipes omit it)',
                        '1 tsp dried oregano (preferably Mexican oregano)',
                        '1 tsp salt',
                        '½ tsp black pepper'
                    ],
                    'For serving': [
                        '12 small corn tortillas',
                        '1 white onion, finely diced',
                        '1 bunch fresh cilantro, chopped',
                        'Lime wedges',
                        'Salsa roja or salsa verde',
                        'Optional: sliced radishes'
                    ]
                },
                instructions: [
                    'Marinate the steak: Combine garlic, lime juice, orange juice, oil, cumin, oregano, salt, pepper, and chili powder (if using). Coat the steak thoroughly. Refrigerate for at least 2 hours, preferably overnight.',
                    'Cook the meat: Heat a grill or cast-iron skillet over high heat. Cook the steak for about 3–5 minutes per side, depending on thickness, until nicely charred. Let it rest for 5–10 minutes.',
                    'Chop the steak: Slice against the grain, then chop into small bite-sized pieces.',
                    'Warm the tortillas: Heat corn tortillas on a dry skillet for about 30 seconds per side until soft and lightly toasted. Keep them wrapped in a clean towel to stay warm.',
                    'Assemble the tacos: Fill each tortilla with chopped carne asada. Top with diced onion and cilantro. Serve with fresh lime wedges and your favorite salsa.'
                ],
                toppings: ['Diced white onion', 'Fresh cilantro', 'Lime juice', 'Salsa roja or salsa verde'],
                tips: [
                    "Skirt steak is the traditional choice because it's tender and flavorful.",
                    'Use 100% corn tortillas rather than flour tortillas for classic street tacos.',
                    'Warming the tortillas before serving makes a big difference in flavor and texture.',
                    "Double up the tortillas if they're very thin to help hold the filling.",
                    'Enjoy with Mexican rice, charro beans, or grilled onions for a complete meal.'
                ]
            }
        },
        { name: 'Burgers', ingredients: ['Burger meat or patties', 'Cheese', 'Pickles', 'Buns', 'Ketchup', 'Mustard', 'Chips or fries'] },
        { name: 'Chicken Tacos', ingredients: ['Chicken', 'Tortillas'] },
        { name: 'Quesadillas', ingredients: ['Tortillas', 'Cheese', 'Chicken or beef', 'Hot sauce'] }
    ]
};

function getWeekStart(offset = 0) {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday
    const diff = now.getDate() - day + (day === 0 ? -6 : 1); // Monday
    const monday = new Date(now);
    monday.setDate(now.getDate() + diff + offset * 7);
    return monday;
}

let currentWeekOffset = 0;
let weekStart = getWeekStart(currentWeekOffset);
let weekKey = `mealPlan_${weekStart.toISOString().split('T')[0]}`;
let mealPlan = JSON.parse(localStorage.getItem(weekKey)) || {};

function getDays() {
    const days = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + i);
        days.push(date.toLocaleDateString('en-US', { weekday: 'long' }));
    }
    return days;
}

const daysOfWeek = getDays();

function showRecipe(recipe, mealName) {
    const content = document.getElementById('recipe-content');
    content.innerHTML = '';

    const title = document.createElement('h2');
    title.textContent = mealName;
    content.appendChild(title);

    Object.entries(recipe.ingredients).forEach(([groupName, items]) => {
        const groupTitle = document.createElement('h3');
        groupTitle.textContent = groupName;
        content.appendChild(groupTitle);
        const ul = document.createElement('ul');
        items.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
        });
        content.appendChild(ul);
    });

    const instructionsTitle = document.createElement('h3');
    instructionsTitle.textContent = 'Instructions';
    content.appendChild(instructionsTitle);
    const ol = document.createElement('ol');
    recipe.instructions.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        ol.appendChild(li);
    });
    content.appendChild(ol);

    if (recipe.tips && recipe.tips.length) {
        const tipsTitle = document.createElement('h3');
        tipsTitle.textContent = 'Tips';
        content.appendChild(tipsTitle);
        const tipsUl = document.createElement('ul');
        recipe.tips.forEach(tip => {
            const li = document.createElement('li');
            li.textContent = tip;
            tipsUl.appendChild(li);
        });
        content.appendChild(tipsUl);
    }

    document.getElementById('recipe-modal').style.display = 'block';
}

function updateMealItemDisplay(mealType, value, ingredientsDiv, recipeBtn) {
    const selectedMeal = value ? meals[mealType].find(m => m.name === value) : null;
    if (selectedMeal) {
        ingredientsDiv.textContent = 'Ingredients: ' + selectedMeal.ingredients.join(', ');
    } else {
        ingredientsDiv.textContent = '';
    }
    if (selectedMeal && selectedMeal.recipe) {
        recipeBtn.style.display = 'inline-block';
        recipeBtn.onclick = () => showRecipe(selectedMeal.recipe, selectedMeal.name);
    } else {
        recipeBtn.style.display = 'none';
        recipeBtn.onclick = null;
    }
}

function savePlan(event) {
    const select = event.target;
    const day = select.dataset.day;
    const meal = select.dataset.meal;
    const value = select.value;
    if (!mealPlan[day]) mealPlan[day] = {};
    mealPlan[day][meal] = value;
    localStorage.setItem(weekKey, JSON.stringify(mealPlan));
    // Update ingredients and recipe button
    const ingredientsDiv = select.nextElementSibling;
    const recipeBtn = ingredientsDiv.nextElementSibling;
    updateMealItemDisplay(meal, value, ingredientsDiv, recipeBtn);
}

function generateCards() {
    const container = document.querySelector('#meal-plan');
    container.innerHTML = '';
    daysOfWeek.forEach(day => {
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';
        
        const dayTitle = document.createElement('div');
        dayTitle.className = 'day-title';
        dayTitle.textContent = day;
        dayCard.appendChild(dayTitle);
        
        ['breakfast', 'lunch', 'dinner'].forEach(mealType => {
            const mealItem = document.createElement('div');
            mealItem.className = 'meal-item';
            
            const mealLabel = document.createElement('div');
            mealLabel.className = 'meal-label';
            mealLabel.textContent = mealType.charAt(0).toUpperCase() + mealType.slice(1);
            mealItem.appendChild(mealLabel);
            
            const select = document.createElement('select');
            select.dataset.day = day;
            select.dataset.meal = mealType;
            // Add empty option
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'Select Meal';
            select.appendChild(option);
            meals[mealType].forEach(meal => {
                const option = document.createElement('option');
                option.value = meal.name;
                option.textContent = meal.name;
                if (mealPlan[day] && mealPlan[day][mealType] === meal.name) {
                    option.selected = true;
                }
                select.appendChild(option);
            });
            select.addEventListener('change', savePlan);
            mealItem.appendChild(select);
            
            const ingredientsDiv = document.createElement('div');
            ingredientsDiv.className = 'ingredients';
            mealItem.appendChild(ingredientsDiv);

            const recipeBtn = document.createElement('button');
            recipeBtn.type = 'button';
            recipeBtn.className = 'recipe-btn';
            recipeBtn.textContent = 'View Recipe';
            recipeBtn.style.display = 'none';
            mealItem.appendChild(recipeBtn);

            const currentValue = (mealPlan[day] && mealPlan[day][mealType]) || '';
            updateMealItemDisplay(mealType, currentValue, ingredientsDiv, recipeBtn);

            dayCard.appendChild(mealItem);
        });
        
        container.appendChild(dayCard);
    });
}

function generateShoppingList() {
    const ingredientCount = {};
    
    // Collect all ingredients from selected meals
    Object.values(mealPlan).forEach(dayMeals => {
        Object.entries(dayMeals).forEach(([mealType, mealName]) => {
            if (mealName) {
                const selectedMeal = meals[mealType].find(m => m.name === mealName);
                if (selectedMeal) {
                    selectedMeal.ingredients.forEach(ingredient => {
                        ingredientCount[ingredient] = (ingredientCount[ingredient] || 0) + 1;
                    });
                }
            }
        });
    });
    
    // Display the shopping list
    const shoppingList = document.getElementById('shopping-list');
    shoppingList.innerHTML = '';
    
    if (Object.keys(ingredientCount).length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No meals selected yet.';
        shoppingList.appendChild(li);
    } else {
        Object.entries(ingredientCount).sort().forEach(([ingredient, count]) => {
            const li = document.createElement('li');
            li.textContent = `${ingredient}${count > 1 ? ` (${count})` : ''}`;
            shoppingList.appendChild(li);
        });
    }
    
    // Show the modal
    document.getElementById('shopping-list-modal').style.display = 'block';
}

function updateWeek(offset) {
    currentWeekOffset = offset;
    weekStart = getWeekStart(currentWeekOffset);
    weekKey = `mealPlan_${weekStart.toISOString().split('T')[0]}`;
    mealPlan = JSON.parse(localStorage.getItem(weekKey)) || {};
    // Update days
    const days = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + i);
        days.push(date.toLocaleDateString('en-US', { weekday: 'long' }));
    }
    daysOfWeek.length = 0;
    daysOfWeek.push(...days);
    // Update week info
    document.getElementById('week-info').textContent = `Meal plan for the week starting ${weekStart.toDateString()}`;
    // Update buttons
    document.getElementById('thisWeek').classList.toggle('active', offset === 0);
    document.getElementById('nextWeek').classList.toggle('active', offset === 1);
    generateCards();
}

// Event listeners
document.getElementById('thisWeek').addEventListener('click', () => updateWeek(0));
document.getElementById('nextWeek').addEventListener('click', () => updateWeek(1));
document.getElementById('shopping-list-btn').addEventListener('click', generateShoppingList);

// Modal close functionality
document.querySelectorAll('.modal .close').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
        closeBtn.closest('.modal').style.display = 'none';
    });
});

window.addEventListener('click', (event) => {
    document.querySelectorAll('.modal').forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Initial setup
updateWeek(0);