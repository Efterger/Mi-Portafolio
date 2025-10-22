import {  Router } from 'express';
import pkg from 'express-validator';
import { createUser, getUsers } from '../controllers/user.controller.js';

const router = Router();
const { body, params, query } = pkg;

router.get('/All', [
  query('limit', 'El límite debe ser un número entero mayor que 0').optional().isInt({ min: 1 }),
  query('page', 'La página debe ser un número entero mayor o igual a 0').optional().isInt({ min: 0 }),
  query('search', 'El término de búsqueda debe ser una cadena de texto').optional().isString()
],getUsers);

router.post('/register',
  body('userName', 'El nombre de usuario debe ser una cadena de texto').isString(),
  body('email', 'El correo electrónico no es válido').isEmail(),
  body('password', 'La contraseña debe tener al menos 6 caracteres').isLength({ min: 6 }),
  createUser
);

export default router;