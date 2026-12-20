import User from "../Models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export async function create_user(req, res) {
  const user_data = req.body;
  const Hpassword = bcrypt.hashSync(user_data.password, 10);

  console.log("Data received", user_data);

  const man = new User({
    name: user_data.name,
    email: user_data.email,
    password: Hpassword,
  });

  await man.save();
  res.status(201).json({ message: "User Register Successfully" });
}

export async function login(req, res) {
  const em = req.body.email;
  const pw = req.body.password;

  User.findOne({ email: em }).then((List) => {
    console.log(List);

    if (List == null) {
      res.status(404).json({
        message: "User not faund",
      });
    } else {
      const DD = List;
      const ispasswordcorrect = bcrypt.compareSync(pw, DD.password);

      if (ispasswordcorrect) {
        const payloard = {
          email: List.email,
          name: List.name,
          role: List.role,
        };

        const token = jwt.sign(payloard, process.env.JWT_CODE, {
          expiresIn: "3h",
        });

        res.json({
          message: "Login ok",
          token: token,
          role: List.role,
        });
      } else {
        res.status(401).json({
          message: "Login not ok",
        });
      }
    }
  });
}
