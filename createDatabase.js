const { db } = require("./app");
const Leaderboard = require("./model");
const data = require("./data"); // ✅ correct import

const refreshAll = async () => {
  try {
    await Leaderboard.deleteMany({}); // clear old wrong data
    await Leaderboard.insertMany(data); // insert correct data
    console.log("done!");
  } catch (err) {
    console.log(err);
  }
};

refreshAll();