/* ************************
PASO1 - CONEXIÓN A LA BD
***************************/

//solución al problema al conectarse a la BD desde algunos países (problema de DNS)
const { setServers } = require('node:dns/promises');
setServers(["1.1.1.1", "8.8.8.8"]);
//--------------------------------------------------------------------------------

const mongoose = require('mongoose');
//la cadena deconexión a mongoDB atlas (nombre de usuario:contraseña @ cluster o servidor / nombre de la BD)
mongoose.connect('mongodb+srv://grupo-17:grupo-17@cluster0.blryo.mongodb.net/NodeMod3Cohorte5')
  .then(() => console.log('Conexión exitosa a MongoDB'))
  .catch(error => console.error('Error al conectar a MongoDB:', error));

/* ************************
PASO2 - MODELO (SCHEMA)
***************************/
//importante para estructurar los datos
const superheroSchema = new mongoose.Schema({
    nombreSuperHeroe: { type: String, required: true },
    nombreReal: { type: String, required: true },
    edad: { type: Number, min: 0 },
    planetaOrigen: { type: String, default: 'Desconocido' },
    debilidad: String,
    poderes: [String],
    aliados: [String],
    enemigos: [String],
    createdAt: { type: Date, default: Date.now },
    creador: String
    // se especifica el nombre de la colección en MongoDB (donde se almacenan los documentos de este modelo)
    // en este tp no tenemos los permmisos necesarios para crear una nueva colección (se satura el espacio)
},{ collection: 'Grupo-17' });

const SuperHero = mongoose.model('SuperHero', superheroSchema);


/* ************************
PASO3 - CRUD
***************************/
//aqui para probar como funciona cada método, 
//se puede comentar cada llamada a la función correspondiente

//METODO 1 - INSERTAR 
async function insertSuperHero() {
  const hero = new SuperHero({
    nombreSuperHeroe: 'Spiderman',
    nombreReal: 'Peter Parker',
    edad: 25,
    planetaOrigen: 'Tierra',
    debilidad: 'Radioactiva',
    poderes: ['Trepar paredes', 'Sentido arácnido', 'Super fuerza', 'Agilidad'],
    aliados: ['Ironman'],
    enemigos: ['Duende Verde'],
    creador: 'Sergio' 
  });

  await hero.save(); 
  console.log('Superhéroe insertado:', hero);
}
insertSuperHero();


//METODO 2 - ACTUALIZAR
async function updateSuperHero(nombreSuperHeroe) {
  const result = await SuperHero.updateOne(
    { nombreSuperHeroe: nombreSuperHeroe },
    { $set: { edad: 26 } }
  );
  console.log('Resultado de la actualización:', result);
}
updateSuperHero('Spiderman');


//METODO 3 - ELIMINAR
async function deleteSuperHero(nombreSuperHeroe) {
  const result = await SuperHero.deleteOne({ nombreSuperHeroe: nombreSuperHeroe });
  console.log('Superhéroe eliminado:', result);
}

deleteSuperHero('Spiderman');

//METODO 4 - BUSCAR
async function findSuperHeroes() {
  const heroes = await SuperHero.find({ planetaOrigen: 'Tierra' });
  console.log('Superhéroes encontrados:', heroes);
}

findSuperHeroes();