const fs = require("fs/promises");
const { readAndParse, newId, url } = require("../utils");
const Planets = require("../modules/Planets");

class PlanetsRepository {
  async getAll() {
    return (await readAndParse()).planets;
  }

  async getById(id) {
    const plane = await this.getAll();
    const findPlane = plane.find((p) => p.id === Number(id));
    return plane;
  }

  async create(name, difficulty, mineralRate, foodRate, energyCost, risk) {
    const data = await readAndParse();
    const id = newId(data.planets);
    const nPlane = new Planets(
      id,
      name,
      difficulty,
      mineralRate,
      foodRate,
      energyCost,
      risk,
    );

    data.planets.push(nPlane);
    await fs.writeFile(url, JSON.stringify(data, null, 2));
    return nPlane;
  }
}

module.exports = PlanetsRepository;
