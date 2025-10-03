const UserModel = require('./UserModel');

const UserController = {
  async list(req, res) {
    const users = await UserModel.findAll();
    res.json(users);
  },

  async create(req, res) {
    const newUser = await UserModel.create(req.body);
    res.json(newUser);
  },

  async update(req, res) {
    const updatedUser = await UserModel.update(req.params.id, req.body);
    res.json(updatedUser);
  },

  async delete(req, res) {
    const result = await UserModel.delete(req.params.id);
    res.json(result);
  },
};

module.exports = UserController;
