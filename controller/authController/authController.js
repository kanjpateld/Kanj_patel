const User = require("../../model/authModel/authModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

module.exports.Register = async (req, res) => { 
  try{
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    
    const hashed=await bcrypt.hash(password,10);

    const register = new User({
      username,
      email,
      password:hashed
    });
    await register.save();


    res.status(201).json({ 
        message: "User registered successfully" 
    });

  }catch(err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

module.exports.Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "No user found! Please signup" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: { username: user.username, email: user.email }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
