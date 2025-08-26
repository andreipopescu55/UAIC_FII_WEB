const Utils = require("../utils");
const User = require("../models/userModel");
const UserScore = require("../models/userScoreModel");

let quizzesController = {};

quizzesController.quizzesGet = async (req, res, language) => {
  if (language === "romanian") {
    Utils.sendResources(req, res, "views/quizzes_ro.html");
  } else {
    Utils.sendResources(req, res, "views/quizzes.html");
  }
};

quizzesController.quizGetByDifficulty = async (req, res, difficulty, language) => {
  const user = await User.findById(req.locals.userId);
  const score = await UserScore.getUserScore(user._id)
  if (difficulty === "medium" && score < 300){
    Utils.redirectTo("/quizzes", res);
  } else if ((difficulty === "hard" && score < 850)) {
    Utils.redirectTo("/quizzes", res);
  } else {
    if (language === "romanian") {
      Utils.sendResources(req, res, "views/quiz_ro.html");
    } else {
      Utils.sendResources(req, res, "views/quiz.html");
    }
  }
};

quizzesController.quizPostByDifficulty = async (req, res, difficulty) => {
  let body = "";
    req.on("data", (chunk) => {
        body += chunk;
    });
    req.on("end", async () => {
        const { score, time, points} = parseFormData(body);
        const user = await User.findById(req.locals.userId);
        const findUserScore = await UserScore.findScore(user._id, difficulty)
        const finalPoints = Number(points);
        if (findUserScore) {
          if (finalPoints > findUserScore.score)
            UserScore.updateScore(findUserScore._id, finalPoints);
        } else {
          const userScore = new UserScore(user._id, difficulty, finalPoints);
          userScore.save();
        }
        res.statusCode = 302;
        Utils.redirectTo("/profile", res);
        res.end();
    });
};

function parseFormData(formData) {
    const data = {};
    const formFields = formData.split("&");
  
    for (let i = 0; i < formFields.length; i++) {
      const [key, value] = formFields[i].split("=");
      data[key] = decodeURIComponent(value);
    }
  
    return data;
  }

quizzesController
module.exports = quizzesController;