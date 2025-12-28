const { v4: uuidv4 } = require("uuid");

module.exports = {
  users: [],
  profiles: [],
  schemes: [],
  matches: [],

  generateId() {
    return uuidv4();
  }
};