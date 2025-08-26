const Utils = require("../utils");
const rss = require("rss");
const User = require("../models/userModel");
const UserScore = require("../models/userScoreModel");
const Quiz = require("../models/quizModel");

let apiController = {};

apiController.leaderboardGet = async (req, res) => {
  const feed = new rss({
    title: 'Leaderboard RSS Feed',
    description: 'Latest leaderboard rankings',
    feed_url: 'http://localhost:3000/api/leaderboard',
    site_url: 'http://localhost:3000/api/leaderboard',
    managingEditor: 'Andrei Popescu',
    webMaster: 'Andrei Popescu',
    language: 'en',
    ttl: 60,
  });

    const users = await User.findAll();
    const userScores = [];

    for (const user of users) {
      const userScore = await UserScore.getUserScore(user._id); 
      userScores.push({ username: user.username, score: userScore });
    }

    userScores.sort((a, b) => b.score - a.score);

    let rank = 0;
    userScores.forEach((entry) => {
      rank = rank + 1;
      const item = {
        title: `${rank}. ${entry.username}`,
        description: ` ${entry.score}`,
        url: `http://localhost:3000/api/leaderboard/${rank}`,
        guid: rank.toString(),
      };
      feed.item(item);
    });

    res.setHeader('Content-Type', 'application/rss+xml');
    res.end(feed.xml());
};


apiController.userGet = async (req, res) => {
  const user = await User.findById(req.locals.userId);
  res.end(JSON.stringify(user));
}

apiController.quizzesGet = async (req, res, language) => {
  const quizzes = await Quiz.findAll(language);
  res.end(JSON.stringify(quizzes))
}

apiController.quizzesGetByDifficulty = async (req, res, difficulty, language) => {
  const quizzes = await Quiz.findByDifficulty(difficulty, language);
  res.end(JSON.stringify(quizzes));
}

apiController.userScoresGet = async (req, res) => {
  const user = await User.findById(req.locals.userId);
  const userScores = await UserScore.findAllScoresByUser(user._id);
  res.end(JSON.stringify(userScores));
}
module.exports = apiController;