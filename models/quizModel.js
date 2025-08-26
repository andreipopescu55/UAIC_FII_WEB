const getDb = require('../database').getDb

class Quiz {
    constructor (question, correctAnswer, options, difficulty) {
        this.question = question;
        this.correctAnswer = correctAnswer;
        this.options = options;
        this.difficulty = difficulty;
    }

    save() {
        const db = getDb();
        return db.collection("quizzes_en").insertOne(this);
    }

    static findAll(language) {
        const db = getDb()
        if (language === "romanian")
            return db.collection('quizzes_ro').find().toArray()
        return db.collection('quizzes_en').find().toArray()
    }

    static findByDifficulty(difficulty, language) {
        const db = getDb()
        if (language === "romanian") 
            return db.collection('quizzes_ro').find({difficulty}).toArray()
        return db.collection('quizzes_en').find({difficulty}).toArray()
    }
    


}

module.exports = Quiz;