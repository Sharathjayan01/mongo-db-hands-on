const moongose = require('mongoose');

const Schema = new moongose.Schema({
    username: String,
    Password: String
});

module.exports = moongose.model("users", Schema)