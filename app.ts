
//funcion anonima autoinvocada para encapsular el codigo y no tener variables globales
(() => {

    const a: number = 5;
    let b :number = 10;

    function sayHello(msg:string){
        console.log(msg.toUpperCase() + ' ' +  'Stefania');
    }

    sayHello('Hola');
    console.log(a + b);
})();