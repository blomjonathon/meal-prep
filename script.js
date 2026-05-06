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

function generateTable() {
    const tbody = document.querySelector('#meal-plan tbody');
    tbody.innerHTML = '';
    daysOfWeek.forEach(day => {
        const tr = document.createElement('tr');
        const tdDay = document.createElement('td');
        tdDay.textContent = day;
        tr.appendChild(tdDay);
        ['breakfast', 'lunch', 'dinner'].forEach(mealType => {
            const td = document.createElement('td');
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
            td.appendChild(select);
            const ingredientsDiv = document.createElement('div');
            ingredientsDiv.className = 'ingredients';
            if (mealPlan[day] && mealPlan[day][mealType]) {
                const selectedMeal = meals[mealType].find(m => m.name === mealPlan[day][mealType]);
                if (selectedMeal) {
                    ingredientsDiv.textContent = 'Ingredients: ' + selectedMeal.ingredients.join(', ');
                }
            }
            td.appendChild(ingredientsDiv);
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
}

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
    generateTable();
}

// Event listeners
document.getElementById('thisWeek').addEventListener('click', () => updateWeek(0));
document.getElementById('nextWeek').addEventListener('click', () => updateWeek(1));

// Initial setup
updateWeek(0);