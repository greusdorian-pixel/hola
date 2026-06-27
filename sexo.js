// sexo.js
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ingrese el dato (cédula o nombres) a consultar: ', (input) => {
  // Codificamos la entrada para que sea segura en una URL (por ejemplo, cambia espacios por %20)
  const parametroConsulta = encodeURIComponent(input.trim());

  // URL del endpoint
  const url = `https://apps.ecuadorlegalonline.com/modulo/consultar-cedulanombre.php?nombres=${parametroConsulta}&_=${Date.now()}`;

  // Opciones de la petición
  const options = {
    method: 'GET',
    headers: {
      'Accept': 'application/json, text/plain, */*',
      'Accept-Encoding': 'gzip, deflate, br, zstd',
      'Accept-Language': 'es-US,es-419;q=0.9,es;q=0.8,en;q=0.7',
      'Connection': 'keep-alive',
      'Origin': 'https://www.ecuadorlegalonline.com',
      'Referer': 'https://www.ecuadorlegalonline.com/',
      'Sec-Ch-Ua': '"Google Chrome";v="149", "Chromium";v="149", "Not)A;Brand";v="24"',
      'Sec-Ch-Ua-Mobile': '?0',
      'Sec-Ch-Ua-Platform': '"Windows"',
      'Sec-Fetch-Dest': 'empty',
      'Sec-Fetch-Mode': 'cors',
      'Sec-Fetch-Site': 'same-site',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36'
    }
  };

  fetch(url, options)
    .then(async response => {
      console.log(`Status Code: ${response.status} ${response.statusText}`);
      const data = await response.json(); // Analizar la respuesta como JSON

      // Mostrar la información del payload
      console.log('Payload enviado:', {
        nombres: parametroConsulta
      });

      // Mostrar la información de consultar-cedulanombre.php
      console.log('Respuesta de consultar-cedulanombre.php:', data);
    })
    .catch(error => {
      console.error('Error al realizar la petición:', error.message);
    })
    .finally(() => {
      // Cerramos la interfaz de readline para que el script termine correctamente
      rl.close();
    });
});