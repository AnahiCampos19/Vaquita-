const http = require('http');
const cowsay = require('cowsay');

const message = cowsay.say({
    text: "¡Hola, soy una vaca!",
    e: "oo",
    T: "U "
});

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Cowsay App</title>
            <link rel="stylesheet" href="styles.css">
        </head>
        <body>
            <div class="container">
                <pre class="cowsay">${message}</pre>
            </div>
        </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log('Servidor escuchando en http://localhost:3000');
});
