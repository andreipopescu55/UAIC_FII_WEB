const Utils = require("../utils");

let profileController = {};

profileController.profileGet = async (req, res, language) => {
    if (language === "romanian") {
        Utils.sendResources(req, res, "views/profile_ro.html");
    } else {
        Utils.sendResources(req, res, "views/profile.html");
    }
};

module.exports = profileController;
