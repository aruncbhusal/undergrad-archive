/* We have to find a path to the end of the maze from the start
The maze is in a list of string format (square) so length and height same
The point type has two member variables: x and y co ordinate
We can check for stuff and move accordingly

Since this is a recursion experiment, each each recursion we will move one step

I'm just following the course with this one, not using my mind mostly

Note: Use recursion when for loop gets too complicated or impossible */

type Point = {
    x: number,
    y: number,
}

const dir = [ // This is for the directions we need to go
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
]

function move(maze: string[], wall: string, cur: Point, end: Point, visited: boolean[][], path: Point[]): boolean {
    // Returns true if finish reached, else returns false or recurses by moving one by one

    // We need to first handle the base cases. There are multiple cases
    // Case-I: Out of the map
    if (cur.x < 0 || cur.x >= maze[0].length ||
        cur.y < 0 || cur.y >= maze.length
    ) { // If horizontal (length of a row) or vertical (number of rows) exceed
        return false;
    }

    // Case-II: Hit a wall
    if (maze[cur.y][cur.x] === wall) {
        return false;
    }

    // Case-III: Reached the finish
    if (cur.x === end.x && cur.y === end.y) {
        // The path does not include this one unless we push it here
        // because the push happens below these base case checks
        // so if we can walk this path we need to push it
        path.push(cur);
        return true;
    }

    // Case-IV: Already visited the point
    if (visited[cur.y][cur.x]) {
        return false;
    }


    // Now recurse by moving step by step
    // Pre
    visited[cur.y][cur.x] = true;
    path.push(cur);

    // Recurse
    for (let i = 0; i < dir.length; i++) {
        const [x, y] = dir[i];

        if (move(maze, wall, {
            x: cur.x + x,
            y: cur.y + y,
            },
            end, visited, path
        )) {
            return true;
        }
    }

    // Post
    path.pop();

    return false;
}

export default function solve(maze: string[], wall: string, start: Point, end: Point): Point[] {
    const visited: boolean[][] = [];
    const path: Point[] = [];

    // Now we can fill the visited array with falses to begin
    // Techically all elements are already undefined and they get evaluated as false but
    for (let i = 0; i < maze.length; i++) {
        visited.push(new Array(maze[0].length).fill(false));
    }

    move(maze, wall, start, end, visited, path);
    return path;
}