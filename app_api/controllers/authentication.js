const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = mongoose.model('User');

const generateJwt = (user) => {
  return jwt.sign(
    { _id: user._id, username: user.username },
    "dev_secret_key",
    { expiresIn: "1h" }
  );
};

module.exports.register = async (req, res) => {
  try {
    const hash = await bcrypt.hash(req.body.password, 10);

    const user = await User.create({
      username: req.body.username,
      hash: hash
    });

    res.status(200).json({ token: generateJwt(user) });
  } catch (err) {
    res.status(400).json(err);
  }
};

module.exports.login = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const valid = await bcrypt.compare(req.body.password, user.hash);

    if (!valid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.status(200).json({ token: generateJwt(user) });
  } catch (err) {
    res.status(400).json(err);
  }
};