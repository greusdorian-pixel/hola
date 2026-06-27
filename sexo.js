// sexo.js
const url = 'https://apps.ecuadorlegalonline.com/modulo/consultar-cedulanombre.php?nombres=GONZALEZ%20SALMERON%20DORIAN&_=1782539285469';

const options = {
  method: 'GET',
  headers: {
    'Accept': 'application/json, text/plain, */*',
    'Accept-Encoding': 'gzip, deflate, br, zstd',
    'Accept-Language': 'es-US,es-419;q=0.9,es;q=0.8,en;q=0.7',
    'Connection': 'keep-alive',
    'Origin': 'https://www.example.com',
    'Referer': 'https://www.example.com/',
  }
};

fetch(url, options)
  .then(async response => {
    console.log(`Status Code: ${response.status} ${response.statusText}`);
    const data = await response.json();
    console.log('Respuesta:', data);
  })
  .catch(error => {
    console.error('Error al realizar la petición:', error.message);
  });
