import { registerService,loginService } from "../services/user.services.js";

export const registerUser = async (req, res) => {
  try {
    const user = await registerService(req.body);
    res.status(201).json({
      message: "User registered successfully",
      user
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const {accessToken} = await loginService(req.body);
    res.status(200).json({
      message: "Login successful",
      accessToken:accessToken.toString()
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

