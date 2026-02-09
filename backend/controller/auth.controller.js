const { v4 } = require("uuid");
const bcrypt = require("bcrypt");
const { read_file, write_file } = require("../api/file-system");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Name required" });
    }
    if (!email || !email.trim()) {
      return res.status(400).json({ message: "Email required" });
    }
    if (!password) {
      return res.status(400).json({ message: "Password required" });
    }

    const users = read_file("register.json");

    // Email tekshirish
    const emailExists = users.find(user => user.email === email);
    if (emailExists) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Parolni hash qilish
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: v4(),
      name: name.trim(),
      email,
      password: hashedPassword
    };
    users.push(newUser);

    write_file("register.json", users);

    res.status(200).json({
      message: "Registered successfully",
      user: { id: newUser.id, name: newUser.name, email: newUser.email }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register };
