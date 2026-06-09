// # Knight restrictions
// Can only move, per turn, two squares in one direction, then one square in an perpendicular direction;
// Example: Up two squares, then one square left.

// A board consists of a grid with 8x8 tiles on the x and y axes;
// 7 [][][][][][][][]
// 6 [][][][][][][][]
// 5 [][][][][][][][]
// 4 [][][][][][][][]
// 3 [][][][][][][][]
// 2 [][][][][][][][]
// 1 [][][][][][][][]
// 0 [][][][][][][][]
// - 0 1 2 3 4 5 6 7

// Coordinates array: [x, y];

const boardSize = 8;
const turnDistance = 1;
const straightDistance = 2;

const vertices = boardSize * boardSize;

function getAvaliableMoves(coords) {
  let [x, y] = coords;

  let moves = [];

  let isSpaceOnLeft = (distance) => x >= distance;
  let isSpaceOnRight = (distance) => x + distance < boardSize;
  let isSpaceOnBottom = (distance) => y >= distance;
  let isSpaceOnTop = (distance) => y + distance < boardSize;

  // Bottem Left

  if (isSpaceOnLeft(turnDistance) && isSpaceOnBottom(straightDistance)) {
    moves.push([x - turnDistance, y - straightDistance]);
  }
  // Bottom Right
  if (isSpaceOnRight(turnDistance) && isSpaceOnBottom(straightDistance)) {
    moves.push([x + turnDistance, y - straightDistance]);
  }

  // Top Left
  if (isSpaceOnLeft(turnDistance) && isSpaceOnTop(straightDistance)) {
    moves.push([x - turnDistance, y + straightDistance]);
  }
  // Top Right
  if (isSpaceOnRight(turnDistance) && isSpaceOnTop(straightDistance)) {
    moves.push([x + turnDistance, y + straightDistance]);
  }

  // Left Bottem
  if (isSpaceOnLeft(straightDistance) && isSpaceOnBottom(turnDistance)) {
    moves.push([x - straightDistance, y - turnDistance]);
  }
  // Left Top
  if (isSpaceOnLeft(straightDistance) && isSpaceOnTop(turnDistance)) {
    moves.push([x - straightDistance, y + turnDistance]);
  }

  // Right Bottem
  if (isSpaceOnRight(straightDistance) && isSpaceOnBottom(turnDistance)) {
    moves.push([x + straightDistance, y - turnDistance]);
  }
  // Right Top
  if (isSpaceOnRight(straightDistance) && isSpaceOnTop(turnDistance)) {
    moves.push([x + straightDistance, y + turnDistance]);
  }

  return moves;
}

function indexToCoords(index) {
  let x = index % boardSize;
  let y = Math.floor(index / boardSize);

  return [x, y];
}

function coordsToIndex(coords) {
  return coords[1] * boardSize + coords[0];
}

const adjList = [];

for (let i = 0; i < boardSize * boardSize; i++) {
  let coords = indexToCoords(i);

  adjList.push({
    coords,
    edges: getAvaliableMoves(coords),
  });
}

function knightMoves(source, dest) {
  let sourceIndex = coordsToIndex(source);

  let queue = [source];
  let dist = new Array(vertices).fill(Infinity);
  let parents = new Array(vertices).fill(-1);

  dist[sourceIndex] = 0;

  while (queue.length > 0) {
    let coords = queue.shift();
    let coordsIndex = coordsToIndex(coords);
    let cell = adjList[coordsToIndex(coords)];
    let edges = cell.edges;

    edges.forEach((move) => {
      let moveIndex = coordsToIndex(move);

      if (dist[moveIndex] !== Infinity) {
        return;
      }

      parents[moveIndex] = coords;
      dist[moveIndex] = dist[coordsIndex] + 1;

      queue.push(move);
    });
  }

  let path = [];

  let currCell = dest;
  let currIndex = coordsToIndex(currCell);
  path.push(dest);

  while (parents[currIndex] !== -1) {
    path.push(parents[currIndex]);
    currCell = parents[currIndex];
    currIndex = coordsToIndex(currCell);
  }

  path = path.reverse();

  console.log(
    `Shortest path found in ${path.length - 1} steps:\n ${path.join("\n  🡓\n ")}`,
  );
}

knightMoves([3, 3], [4, 3]);
