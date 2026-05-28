import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/login", (req, res) => {
  const { login, password } = req.body;

  if (login === "admin" && password === "12345") {
    const token = jwt.sign({ login }, process.env.JWT_SECRET);

    res.json({ token });
  } else {
    res.status(401).json({
      message: "Wrong login",
    });
  }
});

export default router;
