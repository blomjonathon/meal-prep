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
        { name: 'Steak', ingredients: ['Steak', 'Potatoes', 'Broccoli'] },
        { name: 'Chicken', ingredients: ['Chicken', 'Rice', 'Vegetables'] },
        { name: 'Fish', ingredients: ['Fish', 'Lemon', 'Herbs'] }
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

function savePlan(event) {
    const select = event.target;
    const day = select.dataset.day;
    const meal = select.dataset.meal;
    const value = select.value;
    if (!mealPlan[day]) mealPlan[day] = {};
    mealPlan[day][meal] = value;
    localStorage.setItem(weekKey, JSON.stringify(mealPlan));
    // Update ingredients
    const ingredientsDiv = select.nextElementSibling;
    if (value) {
        const selectedMeal = meals[meal].find(m => m.name === value);
        ingredientsDiv.textContent = 'Ingredients: ' + selectedMeal.ingredients.join(', ');
    } else {
        ingredientsDiv.textContent = '';
    }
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
            if (mealPlan[day] && mealPlan[day][mealType]) {
                const selectedMeal = meals[mealType].find(m => m.name === mealPlan[day][mealType]);
                if (selectedMeal) {
                    ingredientsDiv.textContent = 'Ingredients: ' + selectedMeal.ingredients.join(', ');
                }
            }
            mealItem.appendChild(ingredientsDiv);
            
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
document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('shopping-list-modal').style.display = 'none';
});

window.addEventListener('click', (event) => {
    const modal = document.getElementById('shopping-list-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Initial setup
updateWeek(0);