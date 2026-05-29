class Competitions {
  constructor(id, colonyA, colonyB, winnerId, powerA, powerB, createdAt) {
    this.id = id;
    this.colonyA = colonyA;
    this.colonyB = colonyB;
    this.winnerId = winnerId;
    this.powerA = powerA;
    this.powerB = powerB;
    this.createdAt = createdAt;
  }
}

module.exports = Competitions;
