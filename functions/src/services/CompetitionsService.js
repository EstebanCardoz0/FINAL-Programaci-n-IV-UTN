const OutOfRangeError = require("../../errors/OutOfRangeError");
const ResourceNotFoundError = require("../../errors/ResourceNotFoundError");
const ColoniesRepository = require("../repositories/ColoniesRepository");
const CompetitionsRepository = require("../repositories/CompetitionsRepository");

class CompetitionsService {
  constructor() {
    this.comRepo = new CompetitionsRepository();
    this.coloRepo = new ColoniesRepository();
  }

  async create(colonyA, colonyB) {
    const coloA = await this.coloRepo.getById(colonyA);
    const coloB = await this.coloRepo.getById(colonyB);

    if (!coloA || !coloB) {
      throw new ResourceNotFoundError("No se encontraron una o ambas colonias");
    }

    if (coloA.energy < 20 || coloB.energy < 20) {
      throw new OutOfRangeError("ambas colonias deben tener energy mayor a 20");
    }

    const powerA =
      coloA.workers * 0.4 + coloA.technology * 2 + coloA.level * 15;
    const powerB =
      coloB.workers * 0.4 + coloB.technology * 2 + coloB.level * 15;

    //const randomFactor = Math.floor(Math.random() * (10 - -10 + 1)) + -10;
    //const randomFactor = Math.random();
    const randomFactor = 3;

    //const numEntero = Math.floor(Math.random() * (10 - -10 + 1)) + -10;

    const finalPowerA = powerA + randomFactor;
    const finalPowerB = powerB + randomFactor;

    let gana;
    let pierde;

    if (finalPowerA === finalPowerB) {
      if (coloA.technology >= coloB.technology) {
        gana = coloA;
        pierde = coloB;
      } else {
        gana = coloB;
        pierde = coloA;
      }
    } else if (finalPowerA > finalPowerB) {
      gana = coloA;
      pierde = coloB;
    } else {
      gana = coloB;
      pierde = coloA;
    }

    gana.xp += 80;
    gana.energy = Math.max(0, gana.energy - 10);
    pierde.energy = Math.max(0, pierde.energy - 15);
    gana.food = Math.max(0, gana.food - 5);
    pierde.food = Math.max(0, gana.food - 5);

    await this.coloRepo.update(gana.id, gana);
    await this.coloRepo.update(pierde.id, pierde);

    const compe = this.comRepo.create(
      colonyA,
      colonyB,
      gana.id,
      finalPowerA,
      finalPowerB,
      new Date().toISOString(),
    );
    return compe;
    
  }
}

module.exports = CompetitionsService;
