const OutOfRangeError = require("../../errors/OutOfRangeError");
const ResourceNotFoundError = require("../../errors/ResourceNotFoundError");
const ColoniesRepository = require("../repositories/ColoniesRepository");
const PlanetsRepository = require("../repositories/PlanetsRepository");
const ExpeditionRepository = require("../repositories/ExpeditionRepository");

class ColoniesService {
  constructor() {
    this.coloRepo = new ColoniesRepository();
    this.planeRepo = new PlanetsRepository();
    this.expeRepo = new ExpeditionRepository();
  }

  async getAll() {
    return await this.coloRepo.getAll();
  }

  async getById(id) {
    const colo = await this.coloRepo.getById(id);
    if (!colo) {
      throw new ResourceNotFoundError("No se encontró colony con ese ID");
    }
    return colo;
  }

  async create(name, workers, technology) {
    if (workers < 10 || workers > 200 || technology < 1 || technology > 100) {
      throw new OutOfRangeError(
        "Los valores de worker y technology están fuera de lo permitido",
      );
    }
    const colo = await this.coloRepo.create(name, workers, technology);
    return colo;
  }

  async runExpedition(coloId, planetId) {
    const colo = await this.coloRepo.getById(coloId);
    const plane = await this.planeRepo.getById(planetId);
    if (!colo || !plane) {
      throw new ResourceNotFoundError(
        "No se encontró la colonia y/o el planeta",
      );
    }
    if (colo.energy < plane.energyCost) {
      throw new OutOfRangeError("La colonia no tiene suficiente energia");
    }

    const failureProbability = Math.max(0, plane.risk - colo.technology / 200);
    const randomNumber = Math.random();
    let success;
    if (randomNumber < failureProbability) {
      success = false;
    } else {
      success = true;
    }

    let mineralsObtained;
    let foodObtained;
    if (!success) {
      colo.energy = Math.max(0, colo.energy - plane.energyCost);
      colo.xp += plane.difficulty * 5;
    } else {
      mineralsObtained = (colo.workers * plane.mineralRate) / plane.difficulty;
      foodObtained = (colo.workers * plane.foodRate) / plane.difficulty;
    }

    const coloLevel = colo.level;

    colo.mineral += Math.round(mineralsObtained);
    colo.food += Math.round(foodObtained);
    colo.energy -= plane.energyCost;
    colo.xp += plane.difficulty * 20;
    colo.level = 1 + Math.floor(colo.xp / 150);
    if (colo.level > coloLevel) {
      colo.energy = Math.min(100, colo.energy + 10);
    }

    await this.coloRepo.update(coloId, colo);
    const expe = this.expeRepo.create(
      coloId,
      planetId,
      success,
      mineralsObtained,
      foodObtained,
      new Date().toISOString(),
    );
    return expe;
  }
}

module.exports = ColoniesService;
