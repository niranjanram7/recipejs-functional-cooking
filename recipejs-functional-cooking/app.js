const RecipeApp = (() => {
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
            category: "pasta",
            ingredients: [
                "400g spaghetti",
                "200g pancetta or guanciale",
                "4 large eggs",
                "100g Pecorino Romano cheese",
                "Black pepper",
                "Salt"
            ],
            steps: [
                "Bring a large pot of salted water to boil",
                "Cook spaghetti according to package directions",
                {
                    text: "Prepare the sauce",
                    substeps: [
                        "Beat eggs in a bowl",
                        "Grate cheese and add to eggs",
                        "Add generous black pepper",
                        "Mix well"
                    ]
                },
                "Cook pancetta in a large pan until crispy",
                "Drain pasta, reserve 1 cup pasta water",
                "Add hot pasta to pancetta pan (off heat)",
                "Quickly mix in egg mixture, adding pasta water to create creamy sauce",
                "Serve immediately with extra cheese"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Tender chicken pieces in a creamy, spiced tomato sauce.t has a smoky flavor from the roasted chicken and a mildly spicy, tangy taste from the sauce",
            category: "curry",
            ingredients: [
                "800g boneless chicken breast, cubed",
                "400ml coconut milk",
                "400g canned tomatoes",
                "2 onions, diced",
                "4 cloves garlic, minced",
                "2 tbsp tikka masala spice blend",
                "2 tbsp plain yogurt",
                "2 tbsp vegetable oil",
                "Fresh cilantro"
            ],
            steps: [
                "Mix yogurt and 1 tbsp spices, coat chicken and marinate 15 minutes",
                "Heat oil in a large pan over medium-high heat",
                "Cook marinated chicken until golden, remove and set aside",
                "Add diced onions to pan, cook until soft",
                "Add minced garlic and remaining spices, cook 1 minute",
                "Add canned tomatoes and coconut milk",
                "Return chicken to pan",
                "Simmer for 20 minutes until sauce thickens",
                "Serve over rice with fresh cilantro"
            ]
        },
        {
            id: 3,
            title: "Homemade Croissants",
            time: 180,
            difficulty: "hard",
            description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
            category: "baking",
            ingredients: [
                "500g all-purpose flour",
                "250g cold butter, cubed",
                "300ml warm milk",
                "7g instant yeast",
                "10g salt",
                "25g sugar",
                "1 egg (for egg wash)"
            ],
            steps: [
                {
                    text: "Make dough",
                    substeps: [
                        "Mix warm milk, yeast, and sugar",
                        "Combine flour and salt in a bowl",
                        "Add milk mixture to flour, mix until shaggy dough forms",
                        "Knead for 10 minutes until smooth"
                    ]
                },
                "Wrap dough in plastic, refrigerate 30 minutes",
                {
                    text: "Laminate the dough (folding in butter)",
                    substeps: [
                        "Flatten dough into rectangle",
                        "Place cold butter squares on dough",
                        "Fold dough to enclose butter",
                        "Roll out and fold 6 times, chilling between each fold"
                    ]
                },
                "Final proof in warm place for 45 minutes",
                "Cut into triangle shapes",
                "Roll and shape into croissant form",
                "Egg wash and bake at 200°C for 20 minutes until golden"
            ]
        },
        {
            id: 4,
            title: "Greek Salad",
            time: 15,
            difficulty: "easy",
            description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
            category: "salad",
            ingredients: [
                "4 large tomatoes, diced",
                "1 cucumber, diced",
                "1 red onion, thinly sliced",
                "200g Kalamata olives",
                "250g feta cheese, cubed",
                "3 tbsp olive oil",
                "1 tbsp red wine vinegar",
                "1 tsp dried oregano",
                "Salt and pepper to taste"
            ],
            steps: [
                "Dice tomatoes and cucumber into bite-sized pieces",
                "Slice red onion thinly and place in a large bowl",
                "Add tomatoes, cucumber, and Kalamata olives to bowl",
                "Top with crumbled feta cheese",
                "Whisk together olive oil, vinegar, oregano, salt, and pepper",
                "Drizzle dressing over salad",
                "Toss gently to combine",
                "Serve immediately"
            ]
        },
        {
            id: 5,
            title: "Beef Wellington",
            time: 120,
            difficulty: "hard",
            description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
            category: "meat",
            ingredients: [
                "800g beef fillet",
                "500g mushrooms, finely chopped",
                "2 shallots, minced",
                "3 cloves garlic, minced",
                "300g puff pastry",
                "100g pâté or liver spread",
                "2 tbsp Dijon mustard",
                "400g prosciutto slices",
                "2 tbsp vegetable oil",
                "Salt and pepper"
            ],
            steps: [
                {
                    text: "Prepare the beef",
                    substeps: [
                        "Sear beef on all sides until browned",
                        "Brush with Dijon mustard",
                        "Season with salt and pepper",
                        "Cool to room temperature"
                    ]
                },
                {
                    text: "Make mushroom duxelles",
                    substeps: [
                        "Sauté shallots and garlic",
                        "Add finely chopped mushrooms",
                        "Cook until all moisture evaporates",
                        "Season and cool"
                    ]
                },
                "Spread pâté on beef",
                "Cover with mushroom duxelles",
                "Wrap in overlapping prosciutto slices",
                "Wrap entire package in puff pastry",
                "Egg wash and bake at 200°C for 25-30 minutes",
                "Rest 10 minutes before slicing"
            ]
        },
        {
            id: 6,
            title: "Vegetable Stir Fry",
            time: 20,
            difficulty: "easy",
            description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
            category: "vegetarian",
            ingredients: [
                "3 cups mixed vegetables (bell peppers, broccoli, snap peas, carrots)",
                "3 tbsp soy sauce",
                "1 tbsp sesame oil",
                "1 tbsp rice vinegar",
                "2 cloves garlic, minced",
                "1 tsp ginger, minced",
                "2 tbsp vegetable oil",
                "1 tsp cornstarch",
                "2 tbsp water",
                "Sesame seeds for garnish"
            ],
            steps: [
                "Prepare all vegetables by cutting into uniform bite-sized pieces",
                "Mix soy sauce, sesame oil, rice vinegar, cornstarch, and water",
                "Heat vegetable oil in a wok or large pan over high heat",
                "Add garlic and ginger, cook for 30 seconds until fragrant",
                "Add vegetables in batches, starting with hardest vegetables",
                "Toss constantly for 2-3 minutes until just tender-crisp",
                "Pour sauce over vegetables and stir to coat",
                "Cook 1 more minute until sauce thickens",
                "Garnish with sesame seeds and serve over rice"
            ]
        },
        {
            id: 7,
            title: "Pad Thai",
            time: 30,
            difficulty: "medium",
            description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
            category: "noodles",
            ingredients: [
                "300g rice noodles (3-4mm width)",
                "300g shrimp, peeled",
                "3 eggs",
                "200g bean sprouts",
                "3 green onions, cut into 2-inch pieces",
                "1/4 cup roasted peanuts, crushed",
                "3 tbsp tamarind paste",
                "2 tbsp fish sauce",
                "1 tbsp palm sugar",
                "2 cloves garlic, minced",
                "2 tbsp vegetable oil",
                "Lime wedges for serving"
            ],
            steps: [
                "Soak rice noodles in warm water for 30 minutes, drain",
                "Mix tamarind paste, fish sauce, and palm sugar for sauce",
                "Heat oil in a wok over high heat",
                "Add garlic and cook for 20 seconds",
                "Add shrimp and cook until pink, 2-3 minutes",
                "Push shrimp to side, crack eggs into wok and scramble",
                "Add drained noodles and toss to combine",
                "Pour sauce over noodles and toss until coated",
                "Add half the peanuts, bean sprouts, and green onions",
                "Toss and cook for 1 more minute",
                "Transfer to plate, top with remaining peanuts",
                "Serve with lime wedges"
            ]
        },
        {
            id: 8,
            title: "Margherita Pizza",
            time: 60,
            difficulty: "medium",
            description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
            category: "pizza",
            ingredients: [
                "500g pizza dough (store-bought or homemade)",
                "200ml pizza sauce or tomato sauce",
                "250g fresh mozzarella, sliced",
                "3-4 fresh tomatoes, sliced",
                "Fresh basil leaves",
                "2 tbsp olive oil",
                "1 tsp salt",
                "Cornmeal for dusting"
            ],
            steps: [
                "Preheat oven to 250°C for 30 minutes",
                "Dust pizza stone or baking sheet with cornmeal",
                "Stretch pizza dough to desired thickness",
                "Place dough on prepared surface",
                "Spread thin layer of pizza sauce evenly",
                "Arrange sliced mozzarella over sauce",
                "Add sliced tomatoes in an even layer",
                "Drizzle with olive oil and sprinkle with salt",
                "Bake for 15-18 minutes until crust is golden and cheese bubbles",
                "Remove from oven and top with fresh basil leaves",
                "Let cool for 2-3 minutes before slicing",
                "Serve hot"
            ]
        }
    ];

    let currentFilter = 'all';
    let currentSort = 'none';
    
    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');

    const renderSteps = (steps, level = 0) => {
        if (!steps || steps.length === 0) return '';
        
        return `
            <${level === 0 ? 'ol' : 'ul'} class="${level === 0 ? 'steps-list' : 'substeps-list'}">
                ${steps.map(step => {
                    if (typeof step === 'string') {
                        return `<li>${step}</li>`;
                    } else if (step.substeps && Array.isArray(step.substeps)) {
                        return `
                            <li>
                                ${step.text}
                                ${renderSteps(step.substeps, level + 1)}
                            </li>
                        `;
                    }
                }).join('')}
            </${level === 0 ? 'ol' : 'ul'}>
        `;
    };
    
    const createStepsHTML = (steps) => {
        if (!steps || steps.length === 0) return '<p>No steps available</p>';
        return renderSteps(steps);
    };
    
    const createRecipeCard = (recipe) => {
        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <h3>${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
                </div>
                <p>${recipe.description}</p>
                
                <div class="card-actions">
                    <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">
                        📋 Show Steps
                    </button>
                    <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">
                        🥗 Show Ingredients
                    </button>
                </div>
                
                <div class="ingredients-container" data-recipe-id="${recipe.id}">
                    <h4>Ingredients:</h4>
                    <ul>
                        ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="steps-container" data-recipe-id="${recipe.id}">
                    <h4>Cooking Steps:</h4>
                    ${createStepsHTML(recipe.steps)}
                </div>
            </div>
        `;
    };
    
    const filterByDifficulty = (recipes, difficulty) => {
        return recipes.filter(recipe => recipe.difficulty === difficulty);
    };
    
    const filterByTime = (recipes, maxTime) => {
        return recipes.filter(recipe => recipe.time <= maxTime);
    };
    
    const applyFilter = (recipes, filterType) => {
        switch(filterType) {
            case 'easy':
                return filterByDifficulty(recipes, 'easy');
            case 'medium':
                return filterByDifficulty(recipes, 'medium');
            case 'hard':
                return filterByDifficulty(recipes, 'hard');
            case 'quick':
                return filterByTime(recipes, 30);
            case 'all':
            default:
                return recipes;
        }
    };
    
    const sortByName = (recipes) => {
        return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
    };
    
    const sortByTime = (recipes) => {
        return [...recipes].sort((a, b) => a.time - b.time);
    };
    
    const applySort = (recipes, sortType) => {
        switch(sortType) {
            case 'name':
                return sortByName(recipes);
            case 'time':
                return sortByTime(recipes);
            case 'none':
            default:
                return recipes;
        }
    };
    
    const renderRecipes = (recipesToRender) => {
        const recipeCardsHTML = recipesToRender
            .map(createRecipeCard)
            .join('');
        
        recipeContainer.innerHTML = recipeCardsHTML;
    };
    
    const updateDisplay = () => {
        let recipesToDisplay = recipes;
        recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
        recipesToDisplay = applySort(recipesToDisplay, currentSort);
        renderRecipes(recipesToDisplay);
    };
    
    const updateActiveButtons = () => {
        filterButtons.forEach(btn => {
            const filterType = btn.dataset.filter;
            if (filterType === currentFilter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        sortButtons.forEach(btn => {
            const sortType = btn.dataset.sort;
            if (sortType === currentSort) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };
    
    // ============================================
    // PRIVATE: EVENT HANDLERS
    // ============================================
    
    const handleFilterClick = (event) => {
        const filterType = event.target.dataset.filter;
        currentFilter = filterType;
        updateActiveButtons();
        updateDisplay();
    };
    
    const handleSortClick = (event) => {
        const sortType = event.target.dataset.sort;
        currentSort = sortType;
        updateActiveButtons();
        updateDisplay();
    };
    
    // EVENT DELEGATION: Handle toggle button clicks
    const handleToggleClick = (event) => {
        // Check if clicked element is a toggle button
        if (!event.target.classList.contains('toggle-btn')) {
            return;
        }
        
        const button = event.target;
        const recipeId = button.dataset.recipeId;
        const toggleType = button.dataset.toggle;
        
        // Find the matching container (steps or ingredients)
        const selector = toggleType === 'steps' ? '.steps-container' : '.ingredients-container';
        const container = recipeContainer.querySelector(`${selector}[data-recipe-id="${recipeId}"]`);
        
        if (container) {
            // Toggle visibility
            container.classList.toggle('visible');
            
            // Update button text
            const isVisible = container.classList.contains('visible');
            if (toggleType === 'steps') {
                button.textContent = isVisible ? '📋 Hide Steps' : '📋 Show Steps';
            } else {
                button.textContent = isVisible ? '🥗 Hide Ingredients' : '🥗 Show Ingredients';
            }
        }
    };
    
    // ============================================
    // PRIVATE: INITIALIZATION
    // ============================================
    
    const setupEventListeners = () => {
        // Delegate filter button clicks to their buttons
        filterButtons.forEach(btn => {
            btn.addEventListener('click', handleFilterClick);
        });
        
        // Delegate sort button clicks to their buttons
        sortButtons.forEach(btn => {
            btn.addEventListener('click', handleSortClick);
        });
        
        // Event delegation for toggle buttons on dynamically created recipe cards
        recipeContainer.addEventListener('click', handleToggleClick);
        
        console.log('Event listeners attached!');
    };
    
    const init = () => {
        console.log('RecipeApp initializing...');
        setupEventListeners();
        updateDisplay();
        console.log('RecipeApp ready!');
    };
    
    // ============================================
    // PUBLIC API
    // ============================================
    
    return {
        init: init,
        updateDisplay: updateDisplay
    };
    
})();

// Start the app
RecipeApp.init(); 