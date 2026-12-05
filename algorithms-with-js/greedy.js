// Working with greedy algorithms (locally optimal solution)
// Task: find the combination and the least number of coins to reach a value
// Value is divisible by 5, coins available: 25, 10, 5

const makeChange = (coins, value) => {
    console.log("\nTotal change: ",value);
    let totalCoins = 0;
    coins.sort((a,b) => b - a).forEach(coin => { // Sorting since may not be given sorted
        const count = Math.floor(value/coin);
        console.log("No. of ",coin,":",count);
        value -= count*coin;
        totalCoins += count;
    });
    console.log("Total no of coins: ", totalCoins);
};

makeChange([25, 10, 5],Math.floor(Math.random()*20)*5);
makeChange([1, 6, 10], 12); // In this case the best solution is 2 coins with 2 coins of 6
// Another approach could be to sort the array and have an index pointed to the coin to give
// If the coin is greater than the change, choose a different coin

// Now Greedy Approach may look like it works mostly, but it may not ALWAYS work, like above
// That is why it is sometimes preferred to check every combination (bruteforce) then optimize lateer

const bruteForce = (coins, change) => {
    cache = {}; // To implement memoization (Dynamic programming)
    const recursiveAlgo = (change) => {
        if (change in cache) return cache[change]; 
        if (change === 0) return 0;
        let minCoins;
        coins.forEach(coin => {
            if (change - coin >= 0) {
                let curMinCoins = recursiveAlgo(change - coin);
                if (minCoins === undefined || curMinCoins < minCoins){
                    minCoins = curMinCoins;
                };
            };
        });
        return minCoins + 1; // +1 since we are going one level higher in the call stack
    };
    return recursiveAlgo(change);
}; // Time complexity is exponential for bruteforce

const totalCoins = bruteForce([1, 6, 10], 12);
console.log("\nTotal no of coins by Bruteforce:",totalCoins);