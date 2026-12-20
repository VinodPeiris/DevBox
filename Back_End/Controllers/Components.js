import Component from "../Models/Components.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export async function create_component(req, res) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Please log in first",
    });
  }

  // Verify token
  const decoded = jwt.verify(token, process.env.JWT_CODE);

  const component_data = req.body;

  const comp = new Component({
    userEmail: decoded.email,
    title: component_data.title,
    description: component_data.description,
    code: component_data.code,
    images: component_data.images,
  });

  await comp.save();
  res.status(201).json({ message: "Component added Successfully" });
}

export async function read_components(req, res) {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Please log in first" });
    }

    const decoded = jwt.verify(token, process.env.JWT_CODE);

    const readedcomp = await Component.find({
      userEmail: decoded.email.toLowerCase(),
    });

    res.json({ readedcomp });
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: "Invalid token or server error" });
  }
}
