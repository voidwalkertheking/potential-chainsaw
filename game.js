// Puzzle Game - 67x67 Grid
class PuzzleGame {
  constructor() {
    this.gridSize = 67;
    this.grid = [];
    this.moves = 0;
    this.solved = false;
    this.initializeGrid();
  }

  // Create empty grid
  initializeGrid() {
    this.grid = Array(this.gridSize)
      .fill(null)
      .map(() => Array(this.gridSize).fill(0));
    console.log(`Grid initialized: ${this.gridSize}x${this.gridSize}`);
  }

  // Random puzzle generation
  generatePuzzle() {
    for (let i = 0; i < this.gridSize; i++) {
      for (let j = 0; j < this.gridSize; j++) {
        this.grid[i][j] = Math.random() > 0.5 ? 1 : 0;
      }
    }
    console.log('Puzzle generated!');
  }

  // Toggle a cell (click handler)
  toggleCell(row, col) {
    if (row >= 0 && row < this.gridSize && col >= 0 && col < this.gridSize) {
      this.grid[row][col] = this.grid[row][col] === 0 ? 1 : 0;
      this.moves++;
      console.log(`Toggled [${row}, ${col}] - Moves: ${this.moves}`);
      this.checkWin();
    }
  }

  // Check if puzzle is solved (all cells are 1)
  checkWin() {
    const allOnes = this.grid.every(row => row.every(cell => cell === 1));
    if (allOnes) {
      this.solved = true;
      console.log(`🎉 Puzzle Solved! Total moves: ${this.moves}`);
    }
  }

  // Reset game
  reset() {
    this.moves = 0;
    this.solved = false;
    this.initializeGrid();
    console.log('Game reset!');
  }

  // Get grid state
  getGrid() {
    return this.grid;
  }
}

// Example usage
const game = new PuzzleGame();
game.generatePuzzle();
game.toggleCell(0, 0);
game.toggleCell(1, 5);
