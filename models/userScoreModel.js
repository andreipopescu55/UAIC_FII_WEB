const getDb = require('../database').getDb

class UserScore {
    constructor (userId, quizzesDifficulty, score) {
        this.userId = userId;
        this.quizzesDifficulty = quizzesDifficulty;
        this.score = score;
    }

    save() {
        const db = getDb();
        return db.collection("userScores").insertOne(this);
    }

    static async findScore(userId, quizzesDifficulty) {
        const db = getDb();
        const collection = db.collection("userScores");
        const userScore = await collection.findOne({ userId, quizzesDifficulty });
        return userScore;
    }

    static async getScore(userId, quizzesDifficulty) {
        let score = 0;
        const db = getDb();
        const collection = db.collection("userScores");
        const userScore = await collection.findOne({ userId, quizzesDifficulty});
        if (userScore) {
        score = score + userScore.score;
        return score;
        }
    }

    static async updateScore(scoreId, newScore) {
        const db = getDb();
        await db.collection("userScores").updateOne({ _id : scoreId }, { $set : { score : newScore}});
    }

    static async getUserScore(userId) {
        const db = getDb();
        let score = 0;
        const userScores = await db.collection("userScores").find( {userId} ).toArray();
        userScores.forEach((userScore) => {
            score += userScore.score;
        });
        return score;
    }
    static async findAllScoresByUser(userId) {
        const db = getDb();
        const collection = db.collection("userScores");

        const scoresCursor = await collection.find({ userId });
        const scores = await scoresCursor.toArray();

        return scores;
    }
}

module.exports = UserScore;