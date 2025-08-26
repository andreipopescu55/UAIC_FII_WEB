const Utils = require("../utils");

let languageController = {};

languageController.changeLanguage = (req, res) => {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const { lang } = JSON.parse(body);
        resolve(lang); // returnează limba citită
      } catch (err) {
        console.error("Invalid language body", err);
        resolve("english");
      }
    });
  });
};

module.exports = languageController;