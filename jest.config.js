// export default {
//   presets: ['@babel/preset-env'],
// };

export default  {
  testEnvironment: "node",
  transform: {
    "^.+\\.js$": "babel-jest"
  }
};