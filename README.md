# Meal Prep App

A simple web-based meal planning app for weekly meal prep.

## Features

- Plan meals for the current week and next week
- Dropdown menus for breakfast, lunch, and dinner each day
- Automatic saving of selections to local storage
- Mobile-friendly responsive design
- Ingredients list displayed for each selected meal

## Usage

1. Open `index.html` in your web browser
2. Use the "This Week" or "Next Week" buttons to switch between weeks
3. Select meals from the dropdowns for each day and meal
4. Ingredients will be displayed below each selection
5. Your selections are automatically saved and will persist when you reopen the app

## Deployment

This app is static and can be deployed to any web server or GitHub Pages.

### Deploy to GitHub Pages

1. Create a new repository on GitHub
2. Push these files to the repository
3. Go to Settings > Pages and select the main branch as source
4. Your app will be available at `https://yourusername.github.io/repository-name/`

## Customization

To add your own meals and ingredients, edit the `meals` object in `script.js`.

Example:
```javascript
const meals = {
    breakfast: [
        { name: 'Your Meal', ingredients: ['Ingredient 1', 'Ingredient 2'] }
    ],
    // etc.
};
```