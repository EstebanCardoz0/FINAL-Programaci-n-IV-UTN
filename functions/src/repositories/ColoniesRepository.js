const fs = require("fs/promises");
const { readAndParse, newId, url } = require("../utils");
const Colonies = require("../modules/Colonies");

class ColoniesRepository {
  async getAll() {
    return (await readAndParse()).colonies;
  }

  async getById(id) {
    const colo = await this.getAll();
    const findColo = colo.find((c) => c.id === Number(id));
    return colo;
  }

  async create(name, workers, technology) {
    const data = await readAndParse();
    const id = newId(data.colonies);
    const nColo = new Colonies(id, name, workers, technology);
    data.colonies.push(nColo);
    await fs.writeFile(url, JSON.stringify(data, null, 2));
    return nColo;
  }

  async update(id, colonia) {
    const data = await readAndParse();
    const index = await data.colonies.findIndex((c) => c.id === Number(id));
    data.colonies[index] = colonia;
    await fs.writeFile(url, JSON.stringify(data, null, 2));
    return colonia;
  }
}

module.exports = ColoniesRepository;
