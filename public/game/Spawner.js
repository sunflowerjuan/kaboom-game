export class Spawner {
  constructor(lanes) {
    this.lanes = lanes;
    loop(1.5, () => {
      if (chance(0.6)) this.spawnObstacle();
      else this.spawnCoin();
    });
  }

  spawnObstacle() {
    const lane = choose(this.lanes);
    add([
      sprite("spike"),
      pos(lane, -40),
      area(),
      anchor("center"),
      move(DOWN, 200),
      scale(1.5),
      "obstacle",
      { lane },
      z(5),
    ]);
  }

  spawnCoin() {
    const lane = choose(this.lanes);
    add([
      sprite("coin"),
      pos(lane, -40),
      area(),
      anchor("center"),
      move(DOWN, 200),
      scale(1.2),
      "coin",
      { lane },
      z(5),
    ]);
  }
}
