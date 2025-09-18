import Ship from './ship.js';

class Gameboard {
  constructor() {
    this.board = Array(10).fill(null).map(() => Array(10).fill(null));
    this.ships = [];
    this.missedAttacks = new Set();
  }

  placeShip(length, x, y, orientation) {
    // Check if ship fits on board
    if (orientation === 'horizontal') {
      if (x + length > 10) return false;
      
      // Check for collisions
      for (let i = 0; i < length; i++) {
        if (this.board[y][x + i] !== null) return false;
      }
      
      // Place the ship
      const ship = new Ship(length);
      for (let i = 0; i < length; i++) {
        this.board[y][x + i] = ship;
      }
      this.ships.push(ship);
      
    } else if (orientation === 'vertical') {
      if (y + length > 10) return false;
      
      // Check for collisions
      for (let i = 0; i < length; i++) {
        if (this.board[y + i][x] !== null) return false;
      }
      
      // Place the ship
      const ship = new Ship(length);
      for (let i = 0; i < length; i++) {
        this.board[y + i][x] = ship;
      }
      this.ships.push(ship);
    }
    
    return true;
  }
}

export default Gameboard;