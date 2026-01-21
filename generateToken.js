import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const token = jwt.sign(
  {
    userId: "696fc3c76fe6a81cc9793982",
    tenantId: "696fc3816fe6a81cc979397b"
  },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);

console.log(token);
