const fs = require("fs/promises");
const { readAndParse, newId, url } = require("../utils");
const Competitions = require("../modules/Competitions");

class CompetitionsRepository {
  async create(colonyA, colonyB, winnerId, powerA, powerB, createdAt) {
    const data = await readAndParse();
    const id = newId(data.competitions);
    const nCom = new Competitions(
      id,
      colonyA,
      colonyB,
      winnerId,
      powerA,
      powerB,
      createdAt,
    );

    data.competitions.push(nCom);
    await fs.writeFile(url, JSON.stringify(data, null, 2));
    return nCom;
  }
}

module.exports = CompetitionsRepository;
