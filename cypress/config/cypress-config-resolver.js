const fs = require('fs-extra');
const path = require('path');

const cypressConfigResolverByFile = (filename) => {
  const pathToConfigFile = path.resolve(__dirname, `${filename}.json`);
  const json = fs.readJsonSync(pathToConfigFile);
  if (filename == 'localhost') {
    json.baseUrl = json.baseUrl + (process.env.SPRING_PORT || '8080');
  }
  return json;
};
const cypressConfigResolver = () =>
  cypressConfigResolverByFile(process.env.SPRING_ENV || 'localhost');

module.exports.cypressConfigResolver = cypressConfigResolver;

