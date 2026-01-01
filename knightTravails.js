function validPos(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
}

function nextMoves(r, c) {
    const DIRS = [[2,1], [2,-1], [-2,1], [-2,-1], [-1,2], [-1,-2], [1,2], [1,-2]];
    return DIRS.map(dir => [r + dir[0], c + dir[1]]).filter(pos => validPos(...pos));
}

function knightMoves(start, end) {
    const visited = Array.from(Array(8), () => Array(8).fill(false));
    const back =  Array.from(Array(8), () => Array(8).fill(null));
    const queue = [];
    
    queue.push(start);
    visited[start[0]][start[1]] = true;

    while (queue.length > 0) {
        for (let len = queue.length; len > 0; len--) {
            const pos = queue.shift();
            if (pos[0] == end[0] && pos[1] == end[1]) break;

            const nexts = nextMoves(...pos);
            for (const [a, b] of nexts) {
                if (visited[a][b]) continue;
                visited[a][b] = true;
                back[a][b] = pos;
                queue.push([a, b]);
            }
        }
    }

    if (back[end[0]][end[1]] == null) return [];

    const path = [end];
    let next = back[end[0]][end[1]];
    while (next != null) {
        path.push(next);
        next = back[next[0]][next[1]];
    }
    path.reverse();
    return path;
}

console.log(knightMoves([3,3],[0,0]));
