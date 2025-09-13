

const jwt = require("jsonwebtoken");

const USER = {
  email: "admin@codesfortomorrow.com",
  password: "Admpn123!@#"
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  if (email === USER.email && password === USER.password) {
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    return res.json({ token });
  }
  res.status(401).json({ error: "Invalid credentials" });
};

