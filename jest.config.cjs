/** @type {import('jest').Config} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.ts"],
  moduleFileExtensions: ["ts", "js", "json"],
  setupFilesAfterEnv: ["<rootDir>/tests/jest.setup.ts"],
  verbose: false,
  collectCoverageFrom: ["src/**/*.{ts,tsx}", "!src/types/**", "!src/**/*.d.ts"]
};
