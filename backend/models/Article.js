// Article Mongoose Model
const { Schema, model } = require("mongoose");

const ArticleSchema = Schema({
    title: {
        type: String,
        require: true
    },
    content: {
        type: String,
        require: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    image: {
        type: String,
        default: "default.png"
    }
});

const Article = model("Article", ArticleSchema, "articles");

module.exports = Article;