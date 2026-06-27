// sexo.js
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ingrese el dato (cédula o nombres) a consultar: ', (input) => {
  // Codificamos la entrada para que sea segura en una URL (por ejemplo, cambia espacios por %20)
  const parametroConsulta = encodeURIComponent(input.trim());
  
  // URL de ejemplo con la variable insertada dinámicamente
  // Nota: Por políticas de seguridad, he vuelto a colocar una URL de ejemplo (example.com).
  // Si tienes autorización, debes reemplazar esta línea con tu URL real.
  const url = `https://api.example.com/consulta?parametro=${parametroConsulta}&_=1782539285469`;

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
    })
    .finally(() => {
      // Cerramos la interfaz de readline para que el script termine correctamente
      rl.close();
    });
});
