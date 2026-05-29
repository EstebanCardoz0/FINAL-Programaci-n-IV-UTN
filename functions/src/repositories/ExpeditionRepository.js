const fs = require("fs/promises");
const { readAndParse, newId, url } = require("../utils");

class ExpeditionRepository {
  async create(
    colonyId,
    planetId,
    success,
    mineralsObtained,
    foodObtained,
    createdAt,
  ) {
    const data = await readAndParse();
    const id = newId(data.expeditions);
    const nExp = {
      id: id,
      colonyId: colonyId,
      planetId: planetId,
      success: success,
      mineralsObtained: mineralsObtained,
      foodObtained: foodObtained,
      createdAt: createdAt,
    };

    data.expeditions.push(nExp);
    await fs.writeFile(url, JSON.stringify(data, null, 2));
    return nExp;
  }
}

module.exports = ExpeditionRepository;
