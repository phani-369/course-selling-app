import { Router } from "express";
import { signUpSchema, signInSchema } from "../schemas/authSchema.js";
import jwt from "jsonwebtoken";
import User from "./../models/user.js";

const router = Router();

router.post("/signup", async (req, res) => {
  const result = signUpSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      message: "Invalid Schema check and re hit the signUp",
    });
  }
  const { name, email, password ,role } = result.data;
  const emailDuplicacyVerification = await User.findOne({ email });
  if (emailDuplicacyVerification) {
    return res.status(409).json({
      message: "email already registered try with another email",
    });
  }
  try {
    const passwordHash = await Bun.password.hash(password);
    const user = await User.create({
      name,
      emailId: email,
      passwordHash,
      role
    });

    return res.status(201).json({
      message: "Account Created",
      UserId: user._id,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: "Email already registered" });
    }

    return res.status(500).json({
      error: "Could not create account",
      message: `the error is ${err}`,
    });
  }
});

router.post("/signin", async (req, res) => {
  const result = signInSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      message: "enter correct credentials",
    });
  }
  const { email, password, name } = result.data;
  const user = await User.findOne({ emailId: email });
  console.log("email", email);
  console.log(user);
  try {
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const verifyPassword = await Bun.password.verify(
      password,
      user.passwordHash,
    );
    if (!verifyPassword) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const token = jwt.sign({ sub: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
      algorithm: "HS256",
    });

    return res.status(200).json({
      message: "the token is created",
      token: token,
    });
  } catch (err) {
    return res.status(400).json({
      message: `the token is not created due to error ${err}`,
      token: token,
    });
  }
});
export default router;
