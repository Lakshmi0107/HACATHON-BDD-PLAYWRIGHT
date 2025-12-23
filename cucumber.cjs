module.exports = {
  default: {
    paths: ["features/**/*.feature"],
    require: [
      "src/steps/**/*.ts",
      "src/support/**/*.ts"
    ],
    requireModule: ["ts-node/register"],
    format: [
      "progress",
      "json:reports/cucumber-report.json"
    ],
    publishQuiet: true
  }
};
