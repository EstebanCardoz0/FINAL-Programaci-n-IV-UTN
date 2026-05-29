const fs = require("fs/promises");

var url = "./functions/colonies.json";

async function readAndParse() {
  console.log(url)
  return JSON.parse(await fs.readFile(url));

}

async function saveLog(log) {
  const timeStamp = new Date().toISOString();
  return await fs.appendFile("logger.txt", timeStamp + " - " + log + "\n");
}

function newId(arr) {
  return arr && arr.length > 0 ? Math.max(...arr.map((m) => m.id)) + 1 : 1;
}

module.exports = { saveLog, url, readAndParse, newId };
