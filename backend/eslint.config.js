const globals = {
  require: "readonly",
  module: "readonly",
  process: "readonly",
  console: "readonly",
  __dirname: "readonly",
  jest: "readonly",
  describe: "readonly",
  test: "readonly",
  expect: "readonly"
};

module.exports = [
  {
    ignores: ["node_modules/**", "coverage/**"]
  },
  {
    files: ["src/**/*.js", "tests/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals
    },
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-undef": "error",
      "no-duplicate-imports": "error",
      "no-unreachable": "error"
    }
  }
];
