import Player from '../player.js';

describe('Player', () => {
  test('should be created with a name', () => {
    const player = new Player('Alice');
    expect(player.name).toBe('Alice');
  });

  test('should have a gameboard', () => {
    const player = new Player('Bob');
    expect(player.gameboard).toBeDefined();
  });

  test('should be able to make an attack', () => {
    const player1 = new Player('Player 1');
    const player2 = new Player('Player 2');
    
    // Place a ship on player2's board
    player2.gameboard.placeShip(2, 0, 0, 'horizontal');
    
    // Player 1 attacks player 2
    const result = player1.attack(player2.gameboard, 0, 0);
    expect(result).toBe('hit');
  });

  describe('Computer Player', () => {
    test('should make random valid attacks', () => {
      const computer = new Player('Computer', true);
      const humanPlayer = new Player('Human');
      
      // Make sure computer can attack
      const result = computer.makeRandomAttack(humanPlayer.gameboard);
      expect(['hit', 'miss']).toContain(result);
    });

    test('should not attack the same coordinate twice', () => {
      const computer = new Player('Computer', true);
      const humanPlayer = new Player('Human');
      
      // Make many attacks to test duplicate prevention
      const attackedCoords = new Set();
      
      for (let i = 0; i < 10; i++) {
        const coords = computer.getRandomCoordinate(humanPlayer.gameboard);
        const coordString = `${coords.x},${coords.y}`;
        expect(attackedCoords.has(coordString)).toBe(false);
        attackedCoords.add(coordString);
        
        // Actually make the attack to mark it as used
        computer.makeRandomAttack(humanPlayer.gameboard);
      }
    });
  });
});