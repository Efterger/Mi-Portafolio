import hashed from "../../helpers/hasher.js";
import User from "../models/user.js";
import { request, response } from "express";

const getUsers = async (req = request, res = response) => {
  try {
    const { limit = 5, page = 1, search } = req.query;
    const query = {
      status: true,
    };
    if (search) query.name = { $regex: search, $options: "i" };
    const skip = (Number(page) - 1) * limit;
    const [total, users] = await Promise.all([
      User.countDocuments(query),
      User.find(query).populate("user", "name").skip(skip).limit(Number(limit)),
    ]);
    if (total == 0) {
      res.status(400).json({
        msg: `no se encontraron categorias por este nombre: '${search}'`,
      });
      return;
    }
    res.status(200).json({
      msg: `Esto es lo que encontramos de, ${search} `,
      users,
    });
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener los usuarios", error: error.message });
  }
};

const createUser = async (req = request, res = response) => {
  try {
    const { userName, accountType, email, password, bio, profilePictures } = req.body;

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({
         msg: `El correo electrónico ${email}, ya está en uso`
      });
    }
    
    const hashedPassword = await hashed(password);
    const user = new User({
      userName,
      email,
      password: hashedPassword,
      
    });

    const newUser = await user.save();
    res.status(201).json({
      msg: "Usuario creado exitosamente",
      newUser,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      msg: "Error al crear el usuario",
      error: err.message,
    });
  }
  res.status(400).json({ error: error.message });
};

const put = async (req = request, res = response) => {
  try {
    const { id } = req.params;
    const { _id, password, google, email, ...rest } = req.body;
    const user = await User.findByIdAndUpdate(id, rest, { new: true });
    if (password) {
      rest.password = await hashed(password);
    }
    res.status(200).json({
      msg: 'Usuario actualizado',
      user
    });
  } catch (error) {}
};
export { createUser, getUsers };
