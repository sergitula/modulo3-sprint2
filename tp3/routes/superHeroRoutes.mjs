/*la capa de rutas define los enpoints y mapea cada unos con sus respectivos controladores*/
import express from 'express';
import {
  obtenerSuperheroePorIdController,
  obtenerTodosLosSuperheroesController,
  buscarSuperheroesPorAtributoController,
  obtenerSuperheroesMayoresDe30Controller
} from '../controllers/superheroesController.mjs';

const router = express.Router();

router.get('/heroes', obtenerTodosLosSuperheroesController);
//http://localhost:3000/api/heroes
router.get('/heroes/mayores-30', obtenerSuperheroesMayoresDe30Controller);
//http://localhost:3000/api/heroes/mayores-30
router.get('/heroes/:id', obtenerSuperheroePorIdController);
//http://localhost:3000/api/heroes/69c716a20fc23e8b60f90c80
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController);
//http://localhost:3000/api/heroes/buscar/planetaOrigen/Tierra/
//http://localhost:3000/api/heroes/buscar/edad/1000
export default router;