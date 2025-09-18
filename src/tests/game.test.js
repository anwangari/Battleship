import Game from '../game.js';

describe('Game', () => {
  test('should create a game with two players', () => {
    const game = new Game();
    expect(game.humanPlayer.name).toBe('Human');
    expect(game.computerPlayer.name).toBe('Computer');
    expect(game.computerPlayer.isComputer).toBe(true);
  });

  test('should start with human player turn', () => {
    const game = new Game();
    expect(game.currentPlayer).toBe(game.humanPlayer);
  });

  test('should switch turns', () => {
    const game = new Game();
    const initialPlayer = game.currentPlayer;
    game.switchTurn();
    expect(game.currentPlayer).not.toBe(initialPlayer);
  });

//   test('should detect game over when all ships sunk', () => {
//     const game = new Game();
    
//     // Place minimal ships for testing
//     game.computerPlayer.gameboard.placeShip(1, 0, 0, 'horizontal');
    
//     expect(game.isGameOver()).toBe(false);
    
//     // Sink all computer ships
//     game.humanPlayer.attack(game.computerPlayer.gameboard, 0, 0);
    
//     expect(game.isGameOver()).toBe(true);
//     expect(game.getWinner()).toBe(game.humanPlayer);
//   });
});