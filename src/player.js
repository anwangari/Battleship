import Gameboard from './gameboard.js';

class Player {
  constructor(name, isComputer = false) {
    this.name = name;
    this.isComputer = isComputer;
    this.gameboard = new Gameboard();
  }

  attack(enemyGameboard, x, y) {
    return enemyGameboard.receiveAttack(x, y);
  }

  getRandomCoordinate(enemyGameboard) {
    let x, y, coordinate;
    
    do {
      x = Math.floor(Math.random() * 10);
      y = Math.floor(Math.random() * 10);
      coordinate = `${x},${y}`;
    } while (
      enemyGameboard.missedAttacks.has(coordinate) || 
      enemyGameboard.hitAttacks.has(coordinate)
    );
    
    return { x, y };
  }

  makeRandomAttack(enemyGameboard) {
    if (!this.isComputer) {
      throw new Error('Only computer players can make random attacks');
    }
    
    const { x, y } = this.getRandomCoordinate(enemyGameboard);
    return this.attack(enemyGameboard, x, y);
  }
}

export default Player;