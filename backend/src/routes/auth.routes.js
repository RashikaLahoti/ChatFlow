import express from "express";

const router = express.Router();

router.get("/login", (req, res) => {
  res.send("Login successful");
});
router.get("/register", (req, res) => {
  res.send("Registration successful");
}); 
router.get("/logout", (req, res) => {
  res.send("Logout successful");
});

export default router;