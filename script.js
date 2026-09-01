const meals = {
    breakfast: [
        { name: 'Oatmeal', ingredients: ['Oats', 'Milk', 'Banana'] },
        { name: 'Eggs', ingredients: ['Eggs', 'Bread', 'Butter'] },
        { name: 'Pancakes', ingredients: ['Flour', 'Milk', 'Eggs'] },
        { name: 'Protein Pancakes', ingredients: [] }
    ],
    lunch: [
        { name: 'Salad', ingredients: ['Lettuce', 'Tomato', 'Dressing'] },
        { name: 'Sandwich', ingredients: ['Bread', 'Ham', 'Cheese'] },
        { name: 'Pasta', ingredients: ['Pasta', 'Sauce', 'Cheese'] },
        { name: 'Chicken Quesadillas', ingredients: ['Shredded or diced chicken', 'Shredded cheese', 'Taco seasoning', 'Tortillas'] },
        { name: 'Paninis', ingredients: [] },
        { name: 'Bean and Corn Quesadillas', ingredients: [] },
        { name: 'Grilled Cheese and Tomato Soup', ingredients: [] },
        { name: 'Hot Sandwiches', ingredients: [] }
    ],
    dinner: [
        { name: 'Brats', ingredients: ['Brats', 'Buns', 'Mustard', 'Ketchup', 'Waffle fries'] },
        { name: 'Frozen Pizza', ingredients: ['Frozen pizza'] },
        { name: 'Eggroll Bowl', ingredients: ['Egg rolls', 'Cabbage'] },
        {
            name: 'Tacos',
            ingredients: [
                'Ground beef', 'Taco seasoning', 'Chicken broth', 'Microwave or ready rice',
                'Soft flour tortillas', 'Shredded lettuce', 'Shredded cheddar or Mexican blend cheese',
                'Sour cream', 'Avocado or guacamole', 'Diced tomatoes or pico de gallo', 'Salsa',
                'Jalapeños', 'Cilantro', 'Lime wedges', 'Hot sauce'
            ],
            recipe: {
                ingredients: {
                    'Taco Meat': [
                        '1 lb ground beef',
                        '2–3 tbsp taco seasoning (or to taste)',
                        '½ cup chicken broth'
                    ],
                    'Rice': [
                        '1 package microwave or ready rice (any flavor you like)'
                    ],
                    'For Serving': [
                        '8–10 soft flour tortillas',
                        'Shredded lettuce',
                        'Shredded cheddar or Mexican blend cheese',
                        'Sour cream',
                        'Diced avocado or guacamole',
                        'Diced tomatoes or pico de gallo',
                        'Salsa',
                        'Sliced jalapeños (optional)',
                        'Fresh cilantro (optional)',
                        'Lime wedges',
                        'Hot sauce (optional)'
                    ]
                },
                instructions: [
                    'Heat a large skillet over medium-high heat. Add 1 lb ground beef and cook until browned, breaking it into crumbles. Drain any excess grease if needed.',
                    'Stir in 2–3 tbsp taco seasoning (or according to the package directions). Pour in ½ cup chicken broth and stir well. Simmer for 3–5 minutes, until the broth has reduced and the meat is juicy and well coated.',
                    'While the meat simmers, prepare 1 package of microwave or ready rice according to the package directions.',
                    'Warm 8–10 soft flour tortillas in a dry skillet for 20–30 seconds per side, wrap them in foil and warm in a 300°F oven for about 10 minutes, or microwave them wrapped in a damp paper towel for 30 seconds.',
                    'Set out the taco meat, rice, tortillas, and your favorite toppings: shredded lettuce, cheese, sour cream, avocado or guacamole, tomatoes or pico de gallo, salsa, jalapeños, cilantro, lime wedges, and hot sauce.',
                    'Fill each tortilla with taco meat, add a scoop of rice, then pile on your favorite toppings and enjoy!'
                ]
            }
        },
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
        { name: 'Quesadillas', ingredients: ['Tortillas', 'Cheese', 'Chicken or beef', 'Hot sauce'] },
        {
            name: 'Chicken Parmesan',
            ingredients: [
                'Boneless, skinless chicken breasts', 'Butter', 'Olive oil', 'Italian breadcrumbs',
                'Parmesan cheese', 'Garlic powder', 'Onion powder', 'Italian seasoning', 'Paprika',
                'Kosher salt', 'Black pepper', 'Marinara sauce', 'Shredded Parmesan cheese', 'Spaghetti'
            ],
            recipe: {
                ingredients: {
                    'For the Chicken': [
                        '3 large boneless, skinless chicken breasts',
                        '3 tablespoons melted butter',
                        '2 tablespoons olive oil (optional)',
                        '1 cup Italian breadcrumbs',
                        '1 cup grated Parmesan cheese (for the breading)',
                        '1 teaspoon garlic powder',
                        '1 teaspoon onion powder',
                        '1 teaspoon Italian seasoning',
                        '½ teaspoon paprika',
                        '½ teaspoon kosher salt',
                        '½ teaspoon black pepper'
                    ],
                    'For Topping & Serving': [
                        '1½ cups marinara sauce',
                        '½–¾ cup shredded Parmesan cheese (for topping)',
                        '1 pound spaghetti',
                        'Butter, for tossing with the cooked spaghetti'
                    ]
                },
                instructions: [
                    'Preheat your oven to 425°F. Line a baking sheet with parchment paper or lightly grease a 9x13 baking dish.',
                    'Butterfly 3 large chicken breasts into 6 thinner cutlets. Pat them dry with paper towels.',
                    'In one shallow bowl, combine 3 tablespoons melted butter with 2 tablespoons olive oil (or use all butter if you prefer).',
                    'In another shallow bowl, stir together 1 cup Italian breadcrumbs, 1 cup grated Parmesan cheese, 1 teaspoon garlic powder, 1 teaspoon onion powder, 1 teaspoon Italian seasoning, ½ teaspoon paprika, ½ teaspoon kosher salt, and ½ teaspoon black pepper.',
                    'Dip each chicken cutlet into the butter mixture, then coat well in the breadcrumb mixture, pressing gently so the coating sticks.',
                    'Place the coated chicken on the prepared baking sheet and bake at 425°F for 18–22 minutes, or until the chicken reaches 165°F and the coating is golden brown.',
                    'Spoon about 2–3 tablespoons marinara sauce onto the center of each piece of chicken, leaving the edges uncovered so they stay crispy. Sprinkle each piece with shredded Parmesan cheese (about ½–¾ cup total) and return the pan to the oven for 5–8 minutes, just until the Parmesan is hot and lightly golden.',
                    'While the chicken finishes, cook 1 pound spaghetti according to the package directions. Drain, then toss with 2–3 tablespoons butter to keep the noodles from sticking.'
                ]
            }
        },
        {
            name: 'Chicken Alfredo',
            ingredients: [
                'Boneless, skinless chicken breasts', 'Penne pasta', 'Olive oil', 'Garlic powder',
                'Onion powder', 'Italian seasoning', 'Paprika', 'Kosher salt', 'Black pepper',
                'Butter', 'Garlic', 'Chicken broth', 'Half-and-half', 'Parmesan cheese', 'Lemon juice'
            ],
            recipe: {
                ingredients: {
                    'Chicken': ['2 boneless, skinless chicken breasts', '1 tablespoon olive oil'],
                    'Chicken Seasoning': [
                        '1 teaspoon garlic powder', '1 teaspoon onion powder', '1 teaspoon Italian seasoning',
                        '½ teaspoon paprika', '¾ teaspoon kosher salt', '½ teaspoon black pepper'
                    ],
                    'Pasta': ['12 ounces penne pasta'],
                    'Alfredo Sauce': [
                        '1 tablespoon butter', '4 cloves garlic, minced', '¾ cup chicken broth',
                        '¾ cup half-and-half', '¾ cup freshly grated Parmesan cheese', '1 tablespoon lemon juice',
                        'Reserved pasta water, as needed'
                    ],
                    'Optional': ['Chopped fresh parsley, for garnish', 'Steamed broccoli']
                },
                instructions: [
                    'Bring a large pot of well-salted water to a boil. Cook 12 ounces penne until al dente according to the package directions. Before draining, reserve 1 cup pasta water, then drain the pasta.',
                    'While the pasta cooks, cut 2 chicken breasts into bite-sized pieces. Toss with 1 tablespoon olive oil, 1 teaspoon garlic powder, 1 teaspoon onion powder, 1 teaspoon Italian seasoning, ½ teaspoon paprika, ¾ teaspoon kosher salt, and ½ teaspoon black pepper until evenly coated.',
                    'Heat a large skillet over medium-high heat. Add the seasoned chicken and cook for 6–8 minutes, stirring occasionally, until golden brown and cooked through. Transfer the chicken to a plate.',
                    'Reduce the heat to medium. In the same skillet, melt 1 tablespoon butter, then add 4 cloves minced garlic and cook for 30 seconds, just until fragrant.',
                    'Pour in ¾ cup chicken broth and let it simmer for 2–3 minutes, scraping up any browned bits from the bottom of the pan.',
                    'Stir in ¾ cup half-and-half and let it gently simmer for another 2–3 minutes. Do not let it boil.',
                    'Remove the skillet from the heat and gradually stir in ¾ cup freshly grated Parmesan cheese until completely melted and smooth. Stir in 1 tablespoon lemon juice.',
                    'Return the cooked chicken to the skillet, then add the drained penne. Toss everything together until evenly coated. If the sauce is thicker than you’d like, stir in a splash of the reserved pasta water a little at a time until it reaches a silky consistency.',
                    'Taste and adjust with a little more salt, pepper, or Parmesan if needed. Garnish with fresh parsley if desired, and serve immediately.'
                ]
            }
        },
        {
            name: 'Chicken Orzo',
            ingredients: [
                'Chicken sausage', 'Olive oil', 'Garlic', 'Orzo', 'Chicken broth', 'Garlic powder',
                'Onion powder', 'Italian seasoning', 'Paprika', 'Kosher salt', 'Black pepper',
                'Broccoli florets', 'Butter', 'Parmesan cheese', 'Lemon'
            ],
            recipe: {
                ingredients: {
                    'Main': [
                        '12 ounces chicken sausage, sliced into ¼-inch rounds (about 3–4 links)',
                        '1 tablespoon olive oil (if needed)',
                        '3 cloves garlic, minced',
                        '1 cup dry orzo',
                        '2¼ cups chicken broth',
                        '1 teaspoon garlic powder',
                        '½ teaspoon onion powder',
                        '1 teaspoon Italian seasoning',
                        '¼ teaspoon paprika',
                        '½ teaspoon kosher salt (adjust depending on your broth and sausage)',
                        '¼ teaspoon black pepper',
                        '2 cups small broccoli florets',
                        '1 tablespoon butter',
                        '½ cup freshly grated Parmesan cheese',
                        'Juice of ½ lemon (about 1 tablespoon)'
                    ]
                },
                instructions: [
                    'Heat a large skillet over medium-high heat. Add 12 ounces sliced chicken sausage and cook for 4–5 minutes, stirring occasionally, until browned. If needed, add 1 tablespoon olive oil. Transfer the sausage to a plate.',
                    'Reduce the heat to medium. Add 3 cloves minced garlic and cook for 30 seconds, just until fragrant.',
                    'Stir in 1 cup dry orzo and cook for 1–2 minutes, stirring often, until lightly toasted.',
                    'Pour in 2¼ cups chicken broth, then stir in 1 teaspoon garlic powder, ½ teaspoon onion powder, 1 teaspoon Italian seasoning, ¼ teaspoon paprika, ½ teaspoon kosher salt, and ¼ teaspoon black pepper. Bring to a gentle simmer.',
                    'Stir in 2 cups small broccoli florets, reduce the heat to medium-low, and cook for 10–12 minutes, stirring every couple of minutes, until the orzo is tender and most of the broth has been absorbed. The broccoli should be crisp-tender.',
                    'Return the cooked chicken sausage to the skillet. Stir in 1 tablespoon butter, ½ cup freshly grated Parmesan cheese, and the juice of ½ lemon until everything is creamy and well combined.',
                    'Taste and adjust the seasoning if needed. If the orzo is thicker than you’d like, stir in a splash of chicken broth until it reaches your desired consistency.'
                ],
                tips: [
                    'Other veggies that would be great: asparagus (cut into 1-inch pieces; add during the last 5–6 minutes)',
                    'Zucchini (dice it and stir in during the last 4–5 minutes)',
                    'Peas (stir in frozen peas during the last 2 minutes)',
                    'Roasted Brussels sprouts (roast separately and fold in at the end)',
                    'Green beans (cut into bite-sized pieces and cook with the orzo)'
                ]
            }
        },
        {
            name: 'Chicken Pesto Pasta',
            ingredients: [
                'Boneless, skinless chicken breasts', 'Pasta', 'Olive oil', 'Garlic powder', 'Onion powder',
                'Italian seasoning', 'Paprika', 'Kosher salt', 'Black pepper', 'Butter', 'Garlic',
                'Chicken broth', 'Half-and-half', 'Basil pesto', 'Parmesan cheese', 'Sun-dried tomatoes',
                'Lemon juice'
            ],
            recipe: {
                ingredients: {
                    'Chicken': [
                        '2–3 boneless, skinless chicken breasts, cut into bite-sized cubes',
                        '12 ounces pasta (penne, rotini, or bow ties all work well)',
                        '1 tablespoon olive oil'
                    ],
                    'Chicken Seasoning': [
                        '1 teaspoon garlic powder', '1 teaspoon onion powder', '1 teaspoon Italian seasoning',
                        '½ teaspoon paprika', '¾ teaspoon kosher salt', '½ teaspoon black pepper'
                    ],
                    'Sauce': [
                        '1 tablespoon butter', '4 cloves garlic, minced', '¾ cup chicken broth',
                        '¾ cup half-and-half', '½ cup basil pesto', '¾ cup freshly grated Parmesan cheese',
                        '½ cup chopped sun-dried tomatoes (optional)', '1 tablespoon lemon juice',
                        'Reserved pasta water, as needed'
                    ],
                    'Optional Garnishes': ['Extra Parmesan', 'Fresh basil']
                },
                instructions: [
                    'Bring a large pot of well-salted water to a boil. Cook 12 ounces of pasta until al dente according to the package directions. Before draining, reserve 1 cup pasta water, then drain the pasta.',
                    'While the pasta cooks, toss 2–3 cubed chicken breasts with 1 tablespoon olive oil, 1 teaspoon garlic powder, 1 teaspoon onion powder, 1 teaspoon Italian seasoning, ½ teaspoon paprika, ¾ teaspoon kosher salt, and ½ teaspoon black pepper.',
                    'Heat a large skillet over medium-high heat. Add the seasoned chicken and cook for 6–8 minutes, stirring occasionally, until golden brown and cooked through. Transfer the chicken to a plate.',
                    'Reduce the heat to medium. In the same skillet, melt 1 tablespoon butter. Add 4 cloves minced garlic and cook for 30 seconds, just until fragrant.',
                    'Pour in ¾ cup chicken broth and simmer for 2–3 minutes, scraping up any browned bits from the bottom of the pan.',
                    'Stir in ¾ cup half-and-half and let it gently simmer for 2–3 minutes.',
                    'Reduce the heat to low. Stir in ½ cup basil pesto, ¾ cup freshly grated Parmesan cheese, and 1 tablespoon lemon juice until the sauce is smooth and creamy. If using them, stir in ½ cup chopped sun-dried tomatoes.',
                    'Return the cooked chicken to the skillet, then add the drained pasta. Toss everything together until evenly coated. If the sauce is thicker than you’d like, stir in a splash of the reserved pasta water a little at a time until it reaches a silky consistency.',
                    'Taste and adjust with additional salt, pepper, Parmesan, or pesto if desired. Garnish with extra Parmesan and fresh basil if you’d like.'
                ]
            }
        },
        {
            name: 'Chicken Noodle Soup',
            ingredients: [
                'Butter', 'Olive oil', 'Boneless, skinless chicken breasts', 'Garlic powder', 'Onion powder',
                'Dried thyme', 'Dried parsley', 'Kosher salt', 'Black pepper', 'Yellow onion', 'Carrots',
                'Celery', 'Garlic', 'Chicken broth', 'Bay leaves', 'Better Than Bouillon chicken base',
                'Wide egg noodles', 'Lemon juice', 'Bread'
            ],
            recipe: {
                ingredients: {
                    'Soup': [
                        '2 tablespoons butter', '2 tablespoons olive oil', '2 boneless, skinless chicken breasts',
                        '1 teaspoon garlic powder', '1 teaspoon onion powder', '1 teaspoon dried thyme',
                        '1 teaspoon dried parsley', '¾ teaspoon kosher salt', '½ teaspoon black pepper',
                        '1 medium yellow onion, diced', '3 carrots, peeled and sliced', '3 celery stalks, sliced',
                        '4 cloves garlic, minced', '8 cups chicken broth', '2 bay leaves',
                        '1 teaspoon Better Than Bouillon chicken base (optional, but highly recommended)',
                        '12 ounces wide egg noodles', '1 tablespoon lemon juice',
                        '2 tablespoons chopped fresh parsley (optional)'
                    ],
                    'Serve With': ['Bread']
                },
                instructions: [
                    'Heat 2 tablespoons butter and 2 tablespoons olive oil in a large Dutch oven or soup pot over medium-high heat.',
                    'Season 2 chicken breasts with 1 teaspoon garlic powder, 1 teaspoon onion powder, 1 teaspoon dried thyme, ½ teaspoon dried parsley, ¾ teaspoon kosher salt, and ½ teaspoon black pepper. Add the chicken to the pot and cook for 3–4 minutes per side, just until lightly golden (it doesn’t need to be fully cooked). Remove it to a plate.',
                    'Reduce the heat to medium. Add 1 diced onion, 3 sliced carrots, and 3 sliced celery stalks to the same pot. Cook for 6–8 minutes, stirring occasionally, until the vegetables begin to soften.',
                    'Stir in 4 cloves minced garlic and cook for 30 seconds, just until fragrant.',
                    'Pour in 8 cups chicken broth, then stir in 2 bay leaves, 1 teaspoon Better Than Bouillon chicken base (if using), and the remaining ½ teaspoon dried parsley. Return the chicken breasts to the pot.',
                    'Bring the soup to a gentle boil, then reduce to a simmer. Cover and cook for 20–25 minutes, or until the chicken reaches 165°F.',
                    'Remove the chicken from the pot and shred or dice it into bite-sized pieces. Return it to the soup.',
                    'Bring the soup back to a gentle boil and stir in 12 ounces wide egg noodles. Cook for 7–9 minutes, or until the noodles are tender.',
                    'Remove the bay leaves. Stir in 1 tablespoon lemon juice and 2 tablespoons chopped fresh parsley, if using. Taste and adjust with additional salt and pepper if needed.'
                ]
            }
        },
        {
            name: 'Cajun Pasta',
            ingredients: [
                'Rigatoni', 'Andouille chicken sausage', 'Broccoli florets', 'Olive oil', 'Garlic', 'Butter',
                'All-purpose flour', 'Chicken broth', 'Heavy cream', 'Parmesan cheese', 'Cajun seasoning',
                'Smoked paprika', 'Garlic powder', 'Salt', 'Black pepper', 'Lemon'
            ],
            recipe: {
                ingredients: {
                    'Creamy Cajun Chicken Sausage Pasta': [
                        '12 oz rigatoni (or any pasta you have)',
                        '1 package (12 oz) andouille chicken sausage, sliced',
                        '3 cups broccoli florets',
                        '2 tbsp olive oil',
                        '3 cloves garlic, minced',
                        '2 tbsp butter',
                        '1 tbsp all-purpose flour',
                        '1½ cups chicken broth',
                        '¾ cup heavy cream',
                        '½ cup grated Parmesan',
                        '1 tbsp Cajun seasoning, plus more to taste',
                        '½ tsp smoked paprika (optional)',
                        '½ tsp garlic powder',
                        'Salt and pepper, to taste',
                        'Juice of ½ lemon (optional)'
                    ]
                },
                instructions: [
                    'Bring a large pot of salted water to a boil and cook 12 oz rigatoni until al dente. Before draining, reserve 1 cup pasta water.',
                    'While the pasta cooks, heat 1 tbsp olive oil in a large skillet over medium-high heat. Add 3 cups broccoli florets and let them cook undisturbed for 2–3 minutes to develop some char. Stir and continue cooking another 3–4 minutes until crisp-tender. Remove to a plate.',
                    'Add the remaining 1 tbsp olive oil to the skillet. Add the sliced andouille chicken sausage and cook for 4–5 minutes until browned. Stir in 3 cloves minced garlic and cook for 30 seconds.',
                    'Reduce the heat to medium. Add 2 tbsp butter and let it melt. Sprinkle in 1 tbsp flour and whisk constantly for 1 minute.',
                    'Slowly pour in 1½ cups chicken broth, whisking until smooth. Stir in ¾ cup heavy cream, 1 tbsp Cajun seasoning, ½ tsp smoked paprika, and ½ tsp garlic powder. Simmer for 3–5 minutes, stirring occasionally, until the sauce begins to thicken.',
                    'Stir in ½ cup grated Parmesan until melted and smooth.',
                    'Add the cooked pasta, browned sausage, and charred broccoli back to the skillet. Toss until everything is coated in the sauce. If needed, add some of the reserved pasta water a little at a time until the sauce reaches your desired consistency.',
                    'Taste and season with salt and pepper as needed. For a little brightness, stir in the juice of ½ lemon before serving.'
                ],
                tips: [
                    'Other veggies that work well: bell peppers, green beans, asparagus, zucchini, mushrooms, spinach (stir in during the last minute)'
                ]
            }
        },
        {
            name: 'Hamburger Helper',
            ingredients: [
                'Ground beef', 'Garlic', 'Chicken broth', 'Milk', 'Elbow macaroni', 'Tomato paste',
                'Paprika', 'Garlic powder', 'Onion powder', 'Italian seasoning', 'Mustard powder',
                'Black pepper', 'Kosher salt', 'Sharp cheddar cheese', 'Heavy cream', 'Butter'
            ],
            recipe: {
                ingredients: {
                    'Main': [
                        '1 lb ground beef (85/15 or 90/10)',
                        '2 cloves garlic, minced',
                        '2 cups low-sodium chicken broth',
                        '1 cup milk',
                        '8 oz elbow macaroni (about 2 cups dry)',
                        '1 tbsp tomato paste (optional, for depth—not tomato-y)',
                        '1 tsp paprika',
                        '1 tsp garlic powder',
                        '1 tsp onion powder',
                        '1 tsp Italian seasoning',
                        '½ tsp mustard powder (optional, but gives it that classic Hamburger Helper flavor)',
                        '½ tsp black pepper',
                        '½–1 tsp kosher salt, to taste',
                        '2 cups shredded sharp cheddar cheese',
                        '¼ cup heavy cream',
                        '1 tbsp butter (optional, for extra richness)'
                    ]
                },
                instructions: [
                    'Heat a large skillet or Dutch oven over medium-high heat. Add 1 lb ground beef and cook until browned, breaking it into small crumbles. Season with ½ tsp kosher salt, ½ tsp black pepper, 1 tsp garlic powder, 1 tsp onion powder, 1 tsp paprika, 1 tsp Italian seasoning, and ½ tsp mustard powder (if using). Drain excess grease if necessary.',
                    'Stir in 2 cloves minced garlic and 1 tbsp tomato paste (if using). Cook for about 30 seconds, just until fragrant.',
                    'Pour in 2 cups chicken broth and 1 cup milk, scraping up any browned bits from the bottom of the pan. Bring to a gentle boil.',
                    'Stir in 8 oz elbow macaroni, making sure the noodles are mostly submerged. Reduce the heat to a simmer, cover, and cook for 10–12 minutes, stirring every few minutes, until the pasta is tender. If the liquid reduces too quickly before the noodles are done, add an extra splash of chicken broth.',
                    'Once the pasta is cooked, reduce the heat to low. Stir in 2 cups shredded sharp cheddar cheese, a handful at a time, until completely melted. Stir in ¼ cup heavy cream and 1 tbsp butter (if using) until the sauce is smooth and creamy.',
                    'Taste and adjust with additional salt, pepper, or paprika if needed. Let the skillet rest for 2–3 minutes before serving—the sauce will thicken as it cools slightly.'
                ]
            }
        },
        {
            name: 'Spaghetti and Meatballs',
            ingredients: [
                'Ground beef', 'Soda crackers', 'Milk', 'Egg', 'Italian seasoning', 'Garlic powder',
                'Onion powder', 'Kosher salt', 'Black pepper', 'Fresh parsley', 'Olive oil', 'Spaghetti',
                'Marinara sauce', 'Frozen Italian-style meatballs', 'Parmesan cheese', 'Fresh basil',
                'French or Italian bread', 'Butter', 'Garlic'
            ],
            recipe: {
                ingredients: {
                    'Homemade Meatballs (Optional)': [
                        '2 lbs ground beef (or half beef, half pork)',
                        'About 20 soda crackers, crushed (about 1½ cups)',
                        '½ cup milk',
                        '1 large egg',
                        '2 tsp Italian seasoning',
                        '1 tsp garlic powder',
                        '1 tsp onion powder',
                        '1 tsp kosher salt',
                        '½ tsp black pepper',
                        '2 tbsp chopped fresh parsley (optional)',
                        '1 tbsp olive oil (for searing)'
                    ],
                    'Pasta': [
                        '1 lb spaghetti',
                        '1 jar (24–32 oz) marinara sauce',
                        'Homemade meatballs (above) or 1 package (20–24 oz) frozen Italian-style meatballs',
                        '¼ cup grated Parmesan, plus more for serving',
                        'Fresh basil or parsley (optional)'
                    ],
                    'Garlic Butter Bread': [
                        '1 loaf French or Italian bread',
                        '4 tbsp butter, softened',
                        '2 tbsp olive oil',
                        '3 cloves garlic, minced',
                        '1 tsp Italian seasoning',
                        '¼ tsp garlic powder',
                        '¼ tsp kosher salt',
                        '2 tbsp grated Parmesan (optional)'
                    ]
                },
                instructions: [
                    'If making homemade meatballs: In a large bowl, combine 2 lbs ground beef, 20 crushed soda crackers, ½ cup milk, 1 large egg, 3 cloves minced garlic, ½ cup grated Parmesan, 2 tsp Italian seasoning, 1 tsp garlic powder, 1 tsp onion powder, 1 tsp kosher salt, ½ tsp black pepper, and 2 tbsp chopped parsley (if using). Mix just until combined.',
                    'Roll into 1½–2-inch meatballs (about 24 meatballs).',
                    'Heat 1 tbsp olive oil in a large skillet over medium-high heat. Sear the meatballs for 2–3 minutes per side until browned all over. They do not need to be fully cooked.',
                    'Preheat the oven to 375°F.',
                    'Pour 1 jar (24–32 oz) marinara sauce into a large Dutch oven or saucepan and bring to a gentle simmer.',
                    'If using homemade meatballs: Add the browned meatballs, cover, and simmer for 25–35 minutes, until cooked through (160°F internally). If using frozen meatballs: Add 1 package (20–24 oz) frozen meatballs, cover, and simmer for 20–25 minutes, stirring occasionally.',
                    'While the meatballs simmer, bring a large pot of salted water to a boil. Cook 1 lb spaghetti until al dente. Reserve ½ cup pasta water, then drain.',
                    'Add the cooked spaghetti to the sauce and stir in ¼ cup grated Parmesan. If needed, add a splash of the reserved pasta water until the sauce coats the noodles nicely.',
                    'In a small bowl, mix together 4 tbsp softened butter, 2 tbsp olive oil, 3 cloves minced garlic, 1 tsp Italian seasoning, ¼ tsp garlic powder, ¼ tsp kosher salt, and 2 tbsp grated Parmesan (if using).',
                    'Slice 1 loaf French or Italian bread in half lengthwise and spread the garlic butter evenly over both halves. Bake for 10–12 minutes, then broil for 1–2 minutes until golden and crisp.',
                    'Serve the spaghetti and meatballs with warm garlic bread, extra grated Parmesan, and chopped fresh basil or parsley, if desired.'
                ]
            }
        },
        {
            name: 'Sheet Pan Nachos',
            ingredients: [
                'Tortilla chips', 'Ground beef or shredded chicken', 'Taco seasoning',
                'Mexican blend or cheddar cheese', 'Nacho cheese sauce', 'Salsa', 'Jalapeños',
                'Sour cream', 'Avocado or guacamole', 'Shredded lettuce', 'Tomatoes or pico de gallo',
                'Black olives', 'Cilantro', 'Green onions', 'Hot sauce', 'Lime wedges'
            ],
            recipe: {
                ingredients: {
                    'Main': [
                        '1 large bag tortilla chips',
                        '1 lb ground beef, cooked and seasoned with taco seasoning OR 2–3 cups cooked shredded chicken, tossed with taco seasoning',
                        '2–3 cups shredded Mexican blend or cheddar cheese',
                        '1 can (about 15 oz) nacho cheese sauce, warmed',
                        '½–1 cup salsa',
                        'Sliced jalapeños (fresh or pickled)'
                    ],
                    'Optional Toppings': [
                        'Sour cream', 'Diced avocado or guacamole', 'Shredded lettuce',
                        'Diced tomatoes or pico de gallo', 'Black olives', 'Chopped cilantro',
                        'Green onions', 'Hot sauce', 'Lime wedges'
                    ]
                },
                instructions: [
                    'Preheat your oven to 400°F. Line a large sheet pan with parchment paper or foil for easy cleanup.',
                    'Spread 1 large bag of tortilla chips into an even layer on the sheet pan.',
                    'Sprinkle 1 lb seasoned ground beef or 2–3 cups seasoned shredded chicken evenly over the chips.',
                    'Top with 2–3 cups shredded cheese, making sure to distribute it evenly so every bite gets plenty of cheese.',
                    'Bake for 8–10 minutes, or until the shredded cheese is completely melted and bubbly.',
                    'While the nachos bake, warm 1 can (about 15 oz) nacho cheese sauce according to the package directions.',
                    'Remove the nachos from the oven and drizzle the warm nacho cheese sauce over the top. Spoon on ½–1 cup salsa and scatter sliced jalapeños over everything.',
                    'Finish with any additional toppings you’d like, such as sour cream, avocado, lettuce, tomatoes or pico de gallo, cilantro, green onions, hot sauce, or a squeeze of fresh lime.'
                ]
            }
        },
        { name: 'Chili', ingredients: [] },
        { name: 'Fried Rice Stir Fry', ingredients: [] },
        { name: 'Stir Fry with Udon', ingredients: [] },
        { name: 'Potato Soup', ingredients: [] },
        { name: 'Pulled Pork Sandwiches', ingredients: [] },
        { name: 'French Dip Sandwiches', ingredients: [] },
        { name: 'Naan Pizza', ingredients: [] },
        { name: 'Homemade Pizza', ingredients: [] }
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
        days.push({
            name: date.toLocaleDateString('en-US', { weekday: 'long' }),
            label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        });
    }
    return days;
}

let daysOfWeek = getDays();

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
    if (selectedMeal && selectedMeal.ingredients.length) {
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

function loadMealVisibility() {
    return JSON.parse(localStorage.getItem('mealVisibility')) || { breakfast: true, lunch: true };
}

function applyMealVisibility() {
    const visibility = loadMealVisibility();
    document.querySelectorAll('.meal-item[data-meal-type="breakfast"]').forEach(el => {
        el.classList.toggle('hidden', !visibility.breakfast);
    });
    document.querySelectorAll('.meal-item[data-meal-type="lunch"]').forEach(el => {
        el.classList.toggle('hidden', !visibility.lunch);
    });
}

function generateCards() {
    const container = document.querySelector('#meal-plan');
    container.innerHTML = '';
    daysOfWeek.forEach(({ name: day, label }) => {
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';

        const dayTitle = document.createElement('div');
        dayTitle.className = 'day-title';
        dayTitle.textContent = day;
        dayCard.appendChild(dayTitle);

        const dayDate = document.createElement('div');
        dayDate.className = 'day-date';
        dayDate.textContent = label;
        dayCard.appendChild(dayDate);

        ['breakfast', 'lunch', 'dinner'].forEach(mealType => {
            const mealItem = document.createElement('div');
            mealItem.className = 'meal-item';
            mealItem.dataset.mealType = mealType;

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
    applyMealVisibility();
}

function loadShoppingMods() {
    return JSON.parse(localStorage.getItem(`shoppingListMods_${weekKey}`)) || { removed: [], renamed: {}, added: [] };
}

function saveShoppingMods(mods) {
    localStorage.setItem(`shoppingListMods_${weekKey}`, JSON.stringify(mods));
}

function createShoppingItem(text, onEdit, onDelete) {
    const li = document.createElement('li');
    li.className = 'shopping-item';

    const span = document.createElement('span');
    span.className = 'shopping-item-text';
    span.textContent = text;
    li.appendChild(span);

    const actions = document.createElement('span');
    actions.className = 'shopping-item-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'item-edit-btn';
    editBtn.textContent = '✎';
    editBtn.title = 'Edit item';
    editBtn.addEventListener('click', onEdit);
    actions.appendChild(editBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'item-delete-btn';
    deleteBtn.textContent = '×';
    deleteBtn.title = 'Remove item';
    deleteBtn.addEventListener('click', onDelete);
    actions.appendChild(deleteBtn);

    li.appendChild(actions);
    return li;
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

    const mods = loadShoppingMods();
    const shoppingList = document.getElementById('shopping-list');
    shoppingList.innerHTML = '';

    const generatedEntries = Object.entries(ingredientCount)
        .filter(([name]) => !mods.removed.includes(name))
        .sort((a, b) => a[0].localeCompare(b[0]));

    if (generatedEntries.length === 0 && mods.added.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No meals selected yet.';
        shoppingList.appendChild(li);
    } else {
        generatedEntries.forEach(([name, count]) => {
            const displayText = mods.renamed[name] || `${name}${count > 1 ? ` (${count})` : ''}`;
            const li = createShoppingItem(displayText, () => {
                const newText = prompt('Edit item:', displayText);
                if (newText !== null && newText.trim() !== '') {
                    mods.renamed[name] = newText.trim();
                    saveShoppingMods(mods);
                    generateShoppingList();
                }
            }, () => {
                mods.removed.push(name);
                saveShoppingMods(mods);
                generateShoppingList();
            });
            shoppingList.appendChild(li);
        });

        mods.added.forEach((text, index) => {
            const li = createShoppingItem(text, () => {
                const newText = prompt('Edit item:', text);
                if (newText !== null && newText.trim() !== '') {
                    mods.added[index] = newText.trim();
                    saveShoppingMods(mods);
                    generateShoppingList();
                }
            }, () => {
                mods.added.splice(index, 1);
                saveShoppingMods(mods);
                generateShoppingList();
            });
            shoppingList.appendChild(li);
        });
    }

    // Show the modal
    document.getElementById('shopping-list-modal').style.display = 'block';
}

function addShoppingListItem() {
    const input = document.getElementById('new-item-input');
    const text = input.value.trim();
    if (!text) return;
    const mods = loadShoppingMods();
    mods.added.push(text);
    saveShoppingMods(mods);
    input.value = '';
    generateShoppingList();
}

function updateWeek(offset) {
    currentWeekOffset = offset;
    weekStart = getWeekStart(currentWeekOffset);
    weekKey = `mealPlan_${weekStart.toISOString().split('T')[0]}`;
    mealPlan = JSON.parse(localStorage.getItem(weekKey)) || {};
    // Update days
    daysOfWeek = getDays();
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
document.getElementById('add-item-btn').addEventListener('click', addShoppingListItem);
document.getElementById('new-item-input').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        addShoppingListItem();
    }
});

const toggleBreakfast = document.getElementById('toggleBreakfast');
const toggleLunch = document.getElementById('toggleLunch');
const initialVisibility = loadMealVisibility();
toggleBreakfast.checked = initialVisibility.breakfast;
toggleLunch.checked = initialVisibility.lunch;
toggleBreakfast.addEventListener('change', (event) => {
    const visibility = loadMealVisibility();
    visibility.breakfast = event.target.checked;
    localStorage.setItem('mealVisibility', JSON.stringify(visibility));
    applyMealVisibility();
});
toggleLunch.addEventListener('change', (event) => {
    const visibility = loadMealVisibility();
    visibility.lunch = event.target.checked;
    localStorage.setItem('mealVisibility', JSON.stringify(visibility));
    applyMealVisibility();
});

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
