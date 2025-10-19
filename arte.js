const figlet = require('figlet');

figlet('Hola Mundo!', function(err, data) {
    if (err) {
        console.log('Error:', err);
        return;
    }
    console.log(data);
});
