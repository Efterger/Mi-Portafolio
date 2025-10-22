import Post from '../models/post';
import { request, response } from "express";


const createPost = async (req, res = response) => {
  try {
  const { autor, typePost, content, imagen } = req.body
  
  if(!autor) {
    res.status(400).json({
        msg: '¿¿¿Como se crea un post sin ser tener un autor???'
    })
  }

  const dataPost = new Post({
    autor,
    typePost,
    content,
    imagen
  })
  const newPost = await dataPost.save()
  res.status(201).json({
    msg: 'Post Creado Correctamente',
    newPost,
  })
  } catch (err) {
    console.log('hubo un error para crear el post', err);
    res.status(500).json({
      msg: 'hubo un error para crear el post',
      err: err.message
    })
  }
}

export default {
  createPost
}