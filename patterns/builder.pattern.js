class FifaOnlinePlayer {
  constructor(builder) {
    this.name = builder.name;
    this.team = builder.team;
    this.position = builder.position;
    this.goals = builder.goals;
  }

  toString() {
    let player = `Player\n`;
    player += `-Name ${this.name}\n`;
    player += `-Team ${this.team}\n`;
    player += `-Position ${this.position}\n`;
    player += `-Goals ${this.goals}\n`;
    return player;
  }
}

class FifaOnlinePlayerBuilder {
  constructor() {
    this.name = "";
    this.team = "";
    this.position = "";
    this.goals = 0;
  }

  withName(name) {
    this.name = name;
    return this;
  }

  withTeam(team) {
    this.team = team;
    return this;
  }

  withPosition(position) {
    this.position = position;
    return this;
  }

  withGoals(goals) {
    this.goals = goals;
    return this;
  }

  build() {
    return new FifaOnlinePlayer(this);
  }
}

const builderPattern = new FifaOnlinePlayerBuilder();

const m10 = builderPattern
  .withName("M10")
  .withTeam("ARG")
  .withPosition("RW")
  .withGoals(20)
  .build();

console.log("M10::", m10.toString());
