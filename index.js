import express from 'express';
import fs from 'fs';
// creando el objeto de la aplicación
const app = express();

const readData = () => {
  try {
     const data = fs.readFileSync('./db.json','utf-8');
      return JSON.parse(data);
  } catch (error) {
    console.error( error);
  }
};

//funcion para la escritura de datos
const writeData = (data) => {
  try { 
    fs.writeFileSync('./db.json', JSON.stringify(data, null, 2), 'utf-8');
    
  } catch (error) {
    console.error('Error al escribir el archivo:', error);
  }
};
app.get('/books', (req, res) => {
    const data = readData();
    res.json(data);
});
app.get('/', (req, res) => {
    res.send('Bienvenido a mi API con NodeJS - ing software con iA');
});
   //estableciendo el puerto de escucha
app.listen(3000, () => {
    console.log('Servidor escuchando en el puerto 3000');
});