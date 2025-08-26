const http = require("http");
const path = require("path");
const mime = require("mime");
const clientSessions = require("client-sessions");
const fs = require("fs");
const mongodbConnect = require("./database").mongodbConnect;
require("dotenv").config();
const PORT = process.env.PORT;

const { requireAuthentication } = require("./middleware");
const loginController = require("./controllers/loginController");
const homeController = require("./controllers/homeController");
const quizzesController = require("./controllers/quizzesController");
const profileController = require("./controllers/profileController");
const apiController = require("./controllers/apiController");
const languageController = require("./controllers/languageController");
const Utils = require("./utils");

let language = "english";

const sessionMiddleware = clientSessions({
  cookieName: "session",
  secret: "secret",
  duration: 24 * 60 * 60 * 1000, //
  activeDuration: 30 * 60 * 1000,
});

const server = http.createServer((req, res) => {
  let { method, url } = req;
  res.setHeader("Access-Control-Allow-Origin", `http://localhost:${PORT}`);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  sessionMiddleware(req, res, () => {
    
    switch (true) {
      case method === "POST" && url === "/login":
        console.log("loginpost");
        loginController.loginPost(req, res);
        break;
      case method === "GET" && url === "/login":
        console.log("login");
        loginController.loginGet(req, res, language);
        break;
      case method === "POST" && url === "/register":
        loginController.registerPost(req, res);
        break;
      case method === "GET" && url === "/register":
        loginController.registerGet(req, res, language);
        break;
      case method === "GET" && url === "/logout":
        loginController.logout(req, res);
        break;
      case method === "GET" && url === "/":
        Utils.redirectTo("/home", res);
        break;
      case method === "GET" && url === "/home":
        requireAuthentication(req, res, () => {
          homeController.homeGet(req, res, language);
        });
        break;
      case method === "GET" && url === "/quizzes":
        requireAuthentication(req, res, () => {
          quizzesController.quizzesGet(req, res, language);
        });
        break;
      case method === "GET" && url === "/quizzes/easy":
        requireAuthentication(req, res, () => {
          quizzesController.quizGetByDifficulty(req, res, "easy", language);
        });
        break;
      case method === "GET" && url === "/quizzes/medium":
        requireAuthentication(req, res, () => {
          quizzesController.quizGetByDifficulty(req, res, "medium", language);
        });
        break;
      case method === "GET" && url === "/quizzes/hard":
        requireAuthentication(req, res, () => {
          quizzesController.quizGetByDifficulty(req, res, "hard", language);
        });
        break;
      case method === "GET" && url === "/about":
        requireAuthentication(req, res, async () => {
          homeController.aboutGet(req, res, language);
        });
        break;
      case method === "GET" && url === "/profile":
        requireAuthentication(req, res, async () => {
          profileController.profileGet(req, res, language);
        });
        break;
      case method === "GET" && url === "/api/quizzes":
        requireAuthentication(req, res, async () => {
          apiController.quizzesGet(req, res, language);
        });
          break;
      case method === "GET" && url === "/api/quizzes/easy":
        requireAuthentication(req, res, async () => {
          apiController.quizzesGetByDifficulty(req, res, "easy", language);
        });
          break;
      case method === "GET" && url === "/api/quizzes/medium":
        requireAuthentication(req, res, async () => {
          apiController.quizzesGetByDifficulty(req, res, "medium", language);
        });
          break;
      case method === "GET" && url === "/api/quizzes/hard":
        requireAuthentication(req, res, async () => {
          apiController.quizzesGetByDifficulty(req, res, "hard", language);
        });
      case method === "GET" && url === "/api/userscores":
        requireAuthentication(req, res, async () => {
          apiController.userScoresGet(req, res);
        });
        break;
      case method === "POST" && url === "/quizzes/easy":
        requireAuthentication(req, res, async () => {
          quizzesController.quizPostByDifficulty(req, res, "easy");
        });
          break;
      case method === "POST" && url === "/quizzes/medium":
        requireAuthentication(req, res, async () => {
          quizzesController.quizPostByDifficulty(req, res, "medium");
        });
          break;
      case method === "POST" && url === "/quizzes/hard":
        requireAuthentication(req, res, async () => {
          quizzesController.quizPostByDifficulty(req, res, "hard");
        });
          break;
      case method === "GET" && url === "/api/user":
        requireAuthentication(req, res, async () => {
          apiController.userGet(req, res);
        });
          break;
      case method === "GET" && url === "/api/leaderboard":
        requireAuthentication(req, res, async () => {
          apiController.leaderboardGet(req, res);
        });
          break;
      case method === "PUT":
        languageController.changeLanguage(req, res).then((lang) => {
          language = lang;
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ message: "Language changed" }));
        });
        break;
      case method === "GET" || method === "HEAD":
        Utils.sendResources(req, res, url);
        break;
      default:
        res.statusCode = 404;
        res.end("Not Found");
        break;
    }
  });
});


server.on("request", (req, res) => {
  sessionMiddleware(req, res, () => {
    server.emit("sessionParsed", req, res);
  });
});

mongodbConnect(async () => {
  server.listen(PORT, () =>
    console.log(`[server] Server running on port ${PORT}`)
  );
});
