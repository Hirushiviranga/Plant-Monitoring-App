const authService = require("../services/auth.service");

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const user = await authService.signUp(username, email, password);

    res.status(201).json({
      message: "User registered successfully",
      userId: user._id,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
exports.login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const data = await authService.login({ identifier, password });

    res.status(200).json({
      message: "Login successful",
      ...data,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
