class FifaOnlinePlayer {
  constructor(name, team, position, goals){
    this.name = name;
    this.team = team;
    this.position = position;
    this.goals = goals;
  }

  score(){
    this.goals++;
  }

  clone(){
    return new FifaOnlinePlayer(this.name, this.team, this.position, this.goals)
  }
}

const prototypePattern = new FifaOnlinePlayer('M10', 'ARG', 'RW', '20')

const m10 = prototypePattern.clone()
const cr7 = prototypePattern.clone()
cr7.name = 'CR7';
cr7.team = 'POR';
cr7.position = 'ST';
cr7.goals = 8;

m10.score()
console.log(`${m10.name} ${m10.team}  ${m10.position} ${m10.goals}`)
console.log(`${cr7.name} ${cr7.team}  ${cr7.position} ${cr7.goals}`)