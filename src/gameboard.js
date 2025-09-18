import Ship from './ship.js';

class Gameboard {
  constructor() {
    this.board = Array(10).fill(null).map(() => Array(10).fill(null));
    this.ships = [];
    this.missedAttacks = new Set();
    this.hitAttacks = new Set();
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

  receiveAttack(x, y) {
    const coordinate = `${x},${y}`;
    
    // Check if already attacked
    if (this.missedAttacks.has(coordinate) || this.hitAttacks.has(coordinate)) {
      return 'already-attacked';
    }
    
    const target = this.board[y][x];
    
    if (target === null) {
      // Miss
      this.missedAttacks.add(coordinate);
      return 'miss';
    } else {
      // Hit
      this.hitAttacks.add(coordinate);
      target.hit();
      return 'hit';
    }
  }

  allShipsSunk() {
    if (this.ships.length === 0) return false;
    return this.ships.every(ship => ship.isSunk());
  }
}

export default Gameboard;