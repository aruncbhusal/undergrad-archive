/* You are given two crystal balls that break if dropped from a sufficient distance
The task is to find the exact point where it breaks in the most efficient way
We have several ways to find the point but we need the most efficient one */

/* Let's go through the ways we can go about this:
* Linear Search => O(N)
We start from the first one then go on until it breaks, worst case is N tries

* Binary Search then Linear => O(N)
Since we have two balls, we can use the first one to check if it breaks in middle
If it doesn't we can repeat binary search in upper floors, making more efficient
But if it does break, we need to start linearly again, worst case N/2 tries

* Jump Search then Linear => O(sqrtN)
Since we are almost sure we must use Linear almost all the time, we want to reduce
the number of elements to search linearly. The most efficient division of a list
is by finding its square root. Then we jump sqrtN elements each time and check
After the first one breaks, we can check the last sqrtN elements and find it
Making the worst time 2*sqrtN */

/* From ChatGPT: Most Optimal Solution => O(sqrtN)
This approach reduces the jump step size with each drop since we used one step
so basically k+(k-1)+(k-2)+...+1 >= n so we solve for k by k(k+1)/2 >= n
On solving the quadratic equation, we find the first interval k then start
We then reduce it by 1 each time until it breaks, then retrace from last one linearly
eg. for N=100, k=14 then start from 14 down to 1 so worst case is 14 steps */

export default function two_crystal_balls(breaks: boolean[]): number {

    const jumpAmt = Math.floor(Math.sqrt(breaks.length));

    let i = jumpAmt; // This is outside of for loop because we'll need it later too

    for (; i < breaks.length; i += jumpAmt) {
        if (breaks[i]) {
            break;
        }
    }

    i -= jumpAmt; // Because we want to go back to the last safe floor i.e. no break

    for (let j = 0; j <= jumpAmt && i < breaks.length; j++, i++) {
        // The use of j here is just to control the number of times we loop
        // In the course j <= jumpAmt was suggested but I can't see any reason for it
        /* On second thoughts:
        Since we don't loop anymore after the initial check, we must include the
        i+jumpAmt element too, because that is when it might have broken. If we don't
        have the equals, it would stop and i+jumpAmt-1 for which the ball would not
        break and it would return -1 when the answer is supposed to be i+jumpAmt */

        if (breaks[i]) {
            return i;
        }
    }

    /* ChatGPT:
        for (; i < breaks.length; i++) {
            if (breaks[i]) {
                return i;
            }
        }
    This will work perfectly fine too, since we already know it will break before jumpAmt steps */

    return -1; // If it doesn't break at all, we return a fail condition of -1
}