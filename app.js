"use strict";

//funcion anonima autoinvocada para encapsular el codigo y no tener variables globales
(() => {
    const a = 5;
    let b = 10;
    function sayHello(msg) {
        console.log(msg.toUpperCase() + ' ' + 'Stefania');
    }
    sayHello('Hola');
    console.log(a + b);
})();
//# sourceMappingURL=app.js.map