const nextJest = require("next/jest");

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
 moduleNameMapper: {
  "^../../lib/firebase.js$": "<rootDir>/__mocks__/lib/firebase.js",
  "^../lib/firebase.js$": "<rootDir>/__mocks__/lib/firebase.js",
  "^@/lib/firebase$": "<rootDir>/__mocks__/lib/firebase.js"
},


  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": "babel-jest",
  },
  testPathIgnorePatterns: ["/node_modules/", "/.next/"],
  moduleDirectories: ["node_modules", "<rootDir>/"],
};

module.exports = createJestConfig(customJestConfig);
