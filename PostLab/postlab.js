// ==========================================
// Part 1: Product Filtering (Synchronous)
// ==========================================

const products = [
    { id: 1, name: "Laptop", price: 1200, category: "Electronics" },
    { id: 2, name: "Phone", price: 800, category: "Electronics" },
    { id: 3, name: "Headphones", price: 150, category: "Accessories" },
    { id: 4, name: "Monitor", price: 300, category: "Electronics" },
    { id: 5, name: "Keyboard", price: 100, category: "Accessories" }
];

// Display all products
console.log("--- All Products ---");
products.forEach(product => {
    console.log(`${product.name}: $${product.price}`);
});

// Function to filter products by minimum price
function filterProducts(productList, minPrice) {
    return productList.filter(product => product.price >= minPrice);
}

// Example usage of filter
const minPrice = 500;
const expensiveProducts = filterProducts(products, minPrice);
console.log(`\n--- Products with price >= $${minPrice} ---`);
expensiveProducts.forEach(product => {
    console.log(`${product.name}: $${product.price}`);
});


// ==========================================
// Part 2: Async/Await Simulation
// ==========================================

// Simulated fetch function for Product Details
function fetchProductDetails(productId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (productId > 0) {
                resolve({ id: productId, description: "High-performance device", stock: 50 });
            } else {
                reject("Error: Invalid Product ID");
            }
        }, 1000); // Simulates 1s delay
    });
}

// Simulated fetch function for Customer Reviews
function fetchProductReviews(productId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate random failure for demonstration
            // Let's say product ID 99 always fails reviews fetch
            if (productId !== 99) {
                resolve([
                    { user: "Alice", rating: 5, comment: "Great product!" },
                    { user: "Bob", rating: 4, comment: "Good value." }
                ]);
            } else {
                reject("Error: Failed to fetch reviews");
            }
        }, 1500); // Simulates 1.5s delay
    });
}

// Simulating E-commerce Scenario
async function simulateEcommerceFlow(productId) {
    console.log(`\n--- Fetching Data for Product ID: ${productId} ---`);

    try {
        // Fetching independently and in parallel using Promise.allSettled
        // This ensures one failure doesn't stop the other
        const [detailsResult, reviewsResult] = await Promise.allSettled([
            fetchProductDetails(productId),
            fetchProductReviews(productId)
        ]);

        // Process Product Details
        if (detailsResult.status === 'fulfilled') {
            console.log("Product Details Loaded:", detailsResult.value);
        } else {
            console.error("Failed to load Product Details:", detailsResult.reason);
        }

        // Process Product Reviews
        if (reviewsResult.status === 'fulfilled') {
            console.log("Customer Reviews Loaded:", reviewsResult.value);
        } else {
            console.error("Failed to load Customer Reviews:", reviewsResult.reason);
        }

    } catch (error) {
        console.error("Unexpected System Error:", error);
    }
}

// Execute Simulation
// 1. Successful Case
simulateEcommerceFlow(1);

// 2. Partial Failure Case (simulated with ID 99)
// Note: We use setTimeout to run this after the first one completes visually, 
// just to keep the console clean, though they would technically run in parallel if called immediately.
setTimeout(() => {
    simulateEcommerceFlow(99);
}, 3000);
