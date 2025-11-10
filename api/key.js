const bcrypt = require('bcrypt');
const senhaPura = "123";

// O saltRounds define a complexidade do hash. Um valor de 10 é um bom padrão.
const saltRounds = 10;

bcrypt.hash(senhaPura, saltRounds, (err, hash) => {
    if (err) {
        return console.log(err);
    }
    console.log("Senha hasheada:", hash);
});