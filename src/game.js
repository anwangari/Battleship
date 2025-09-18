import Player from './player.js';

class Game {
  constructor() {
    this.humanPlayer = new Player('Human');
    this.computerPlayer = new Player('Computer', true);
    this.currentPlayer = this.humanPlayer;
    this.gameOver = false;
    
    this.setupDefaultShips();
  }

  setupDefaultShips() {
    // Standard battleship setup: 1 carrier (5), 1 battleship (4), 1 cruiser (3), 1 submarine (3), 1 destroyer (2)
    const ships = [5, 4, 3, 3, 2];
    
    // Place ships for both players with predetermined coordinates for now
    this.placeShipsRandomly(this.humanPlayer.gameboard, ships);
    this.placeShipsRandomly(this.computerPlayer.gameboard, ships);
  }

  placeShipsRandomly(gameboard, ships) {
    ships.forEach(shipLength => {
      let placed = false;
      let attempts = 0;
      
      while (!placed && attempts < 100) {
        const x = Math.floor(Math.random() * 10);
        const y = Math.floor(Math.random() * 10);
        const orientation = Math.random() < 0.5 ? 'horizontal' : 'vertical';
        
        if (gameboard.placeShip(shipLength, x, y, orientation)) {
          placed = true;
        }
        attempts++;
      }
      
      if (!placed) {
        throw new Error(`Could not place ship of length ${shipLength}`);
      }
    });
  }

  switchTurn() {
    this.currentPlayer = this.currentPlayer === this.humanPlayer 
      ? this.computerPlayer 
      : this.humanPlayer;
  }

  isGameOver() {
    return this.humanPlayer.gameboard.allShipsSunk() || 
           this.computerPlayer.gameboard.allShipsSunk();
  }

  getWinner() {
    if (this.humanPlayer.gameboard.allShipsSunk()) {
      return this.computerPlayer;
    } else if (this.computerPlayer.gameboard.allShipsSunk()) {
      return this.humanPlayer;
    }
    return null;
  }

  makeMove(x, y) {
    if (this.gameOver) return null;
    
    if (this.currentPlayer === this.humanPlayer) {
      const result = this.humanPlayer.attack(this.computerPlayer.gameboard, x, y);
      if (result === 'already-attacked') return result;
      
      if (!this.isGameOver()) {
        this.switchTurn();
        
        // Computer makes its move
        setTimeout(() => {
          if (this.currentPlayer === this.computerPlayer && !this.isGameOver()) {
            this.computerPlayer.makeRandomAttack(this.humanPlayer.gameboard);
            if (!this.isGameOver()) {
              this.switchTurn();
            }
          }
        }, 500);
      }
      
      return result;
    }
    
    return null;
  }
}

export default Game;