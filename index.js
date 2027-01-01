const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;

function readText(filename) {
  return fs.readFileSync(path.join(root, filename), "utf8");
}

function getSpecification() {
  return readText("README.md");
}

function getRecord() {
  return JSON.parse(readText("Zapas"));
}

function getSourceEmail() {
  return readText("10.eml");
}

module.exports = {
  getSpecification,
  getRecord,
  getSourceEmail,
};
