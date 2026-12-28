import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

const getCookieOptions = () => {
  const isProduction =
    process.env.NODE_ENV === "production" ||
    (process.env.FRONTEND_URL || "").startsWith("https://");

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  };
};

export const googleAuth = async (req, res) => {
  try {
    const { name, email, avatar } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "email is required",
      });
    }

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({ name, email, avatar });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      ...getCookieOptions(),
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json(user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: `google auth error ${error}` });
  }
};

export const logOut = async (req, res) => {
  try {
    res.clearCookie("token", getCookieOptions());
    return res.status(200).json({ message: "log out Successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: `log out error ${error}` });
  }
};
