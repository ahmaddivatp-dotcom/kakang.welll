document.getElementById('load-coffee').addEventListener('click', function() {
    // Data statis sebagai fallback jika API gagal
    const staticCoffeeData = [
        {
            title: "Espresso",
            description: "A strong, concentrated coffee brewed by forcing hot water through finely-ground coffee beans.",
            ingredients: ["Coffee beans", "Water"]
        },
        {
            title: "Latte",
            description: "A creamy coffee drink made with espresso and steamed milk.",
            ingredients: ["Espresso", "Milk", "Foam"]
        },
        {
            title: "Cappuccino",
            description: "An Italian coffee drink made with espresso, hot milk, and steamed milk foam.",
            ingredients: ["Espresso", "Milk", "Milk foam"]
        }
    ];

    // Coba API dulu
    fetch('https://api.sampleapis.com/coffee/hot')
        .then(response => response.json())
        .then(data => displayCoffee(data))
        .catch(() => {
            // Jika gagal, gunakan data statis
            displayCoffee(staticCoffeeData);
        });
});

function displayCoffee(data) {
    const coffeeList = document.getElementById('coffee-list');
    coffeeList.innerHTML = '';
    data.forEach(coffee => {
        const coffeeItem = document.createElement('div');
        coffeeItem.className = 'coffee-item';
        coffeeItem.innerHTML = `
            <h3>${coffee.title}</h3>
            <p>${coffee.description}</p>
            <p><strong>Ingredients:</strong> ${coffee.ingredients ? coffee.ingredients.join(', ') : 'N/A'}</p>
        `;
        coffeeList.appendChild(coffeeItem);
    });
}