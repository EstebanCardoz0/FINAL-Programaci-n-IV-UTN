const PlanetsRepository = require("../repositories/PlanetsRepository");

class PlanetsService {
  constructor() {
    this.planeRepo = new PlanetsRepository();
  }

  async getAll() {
    return await this.planeRepo.getAll();
  }

  async getById(id) {
    const plane = await this.planeRepo.getById(id);
    if (!plane) {
      throw new ResourceNotFoundError("No se encontró planeta con ese ID");
    }
    return plane;
  }

  async create(name, difficulty, mineralRate, foodRate, energyCost, risk) {
    if (
      difficulty < 1 ||
      difficulty > 10 ||
      energyCost < 5 ||
      energyCost > 30 ||
      risk < 0 ||
      risk > 1
    ) {
      throw new OutOfRangeError(
        "Los valores de difficulty, risk y energyCost están fuera de lo permitido",
      );
    }
    const plane = await this.planeRepo.create(
      name,
      difficulty,
      mineralRate,
      foodRate,
      energyCost,
      risk,
    );
    return plane;
  }
}

module.exports = PlanetsService;
