const Utils = require("../utils");

let homeController = {};

homeController.homeGet = (req, res, language) => {
  if (language === "romanian") {
    Utils.sendResources(req, res, "./views/home_ro.html");
  } else {
  Utils.sendResources(req, res, "./views/home.html");
  }};

homeController.aboutGet = (req, res, language) => {
  if (language === "romanian") {
    Utils.sendResources(req, res, "./views/about_ro.html");
  } else {
  Utils.sendResources(req, res, "./views/about.html");
  }
}
module.exports = homeController;