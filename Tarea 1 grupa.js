//Trabajo Grupal

//Integrantes: Daniel Cardenas, Joel Suntaxi, Cristhian Briones 

//ejercicio 1 

function NumeroPositivoNegativo(numero) {
    if (numero > 0) {
        console.log(`El número ${numero} es positivo.`);
    } else if (numero < 0) {
        console.log(`El número ${numero} es negativo.`);
    } else {
        console.log(`El número es ${numero}.`);
    }
}

//NumeroPositivoNegativo(10);  
//NumeroPositivoNegativo(-5); 
//NumeroPositivoNegativo(0);    

//function verificarNnumeros(n) {
  //  let contador = 1;
    //while (contador <= n) {
      //  let numero = parseInt(prompt(`Ingrese el número ${contador}:`));

        //debugger;

        //NumeroPositivoNegativo(numero);

    //    contador++;
    //}
//}
//verificarNnumeros(5);


function clasificarNumeros(arreglo) {
    for (let i = 0; i < arreglo.length; i++) {
        NumeroPositivoNegativo(arreglo[i]);
    }
}
let numeros = [4, -2, 0, 7, -9];
clasificarNumeros(numeros);


//ejercicio 2 
function calcularCostoLapices(cantidad, numeroPedido) {
    let precio;
    if (cantidad >= 1000) {
        precio = 0.85;
    } else {
        precio = 0.90;
    }
    let total = cantidad * precio;
    console.log(`Pedido ${numeroPedido}: $${total.toFixed(2)}`);
}
//calcularCostoLapices(1200); 
//calcularCostoLapices(800); 


//function calcularPedidos(N) {
  //  let i = 1;

    //while (i <= N) {
        //let cantidad = parseInt(prompt(`Ingrese la cantidad de lápices para el pedido ${i}: `));
       // calcularCostoLapices(cantidad, i); 
     //   i++;
   // }
//}

//calcularPedidos(2); 

function calcularPedidos(pedidos) {
    let pedidos = [1200, 800];
    for (let i = 0; i < pedidos.length; i++) {
        calcularCostoLapices(pedidos[i], i + 1);
    }
}
calcularPedidos(pedidos);

//ejercicio 3 

function calcularDescuento(precio) {
    let descuento;
    if (precio > 2500) {
        descuento = 0.15; 
    } else {
        descuento = 0.08; 
    }
    let precioFinal = precio - (precio * descuento);
    console.log(`Precio final: $${precioFinal.toFixed(2)}`);
}

//calcularDescuento(3000); 
//calcularDescuento(2000); 

//function procesarCompras(n) {
    //let i = 1;
   // while (i <= n) {
        //let precio = parseFloat(prompt(`Ingrese el precio del traje ${i}: `));
      //  calcularDescuento(precio, i);
    //    i++;
  //  }
//}
//procesarCompras(3);

function procesarTrajes(precios) {
    let preciosTrajes = [3000, 2000];
    for (let i = 0; i < precios.length; i++) {
        calcularDescuento(precios[i], i + 1);
    }
}
procesarTrajes(preciosTrajes);

//ejercicio 4 
function autobustarifa(tipo, distancia, personas, numeroViaje) {
    let tarifa = 0;
    let personasCalculo = personas < 20 ? 20 : personas; // mínimo 20 personas
    let ct = 0;
    let cp = 0;

    switch(tipo){
        case "A":
            tarifa = 2;
            break;
        case "B":
            tarifa = 2.5;
            break;
        case "C":
            tarifa = 3;
            break;
        default:
            console.log(`Viaje ${numeroViaje}: Tipo de autobús inválido.`);
            return;
    }

    ct = tarifa * distancia * personasCalculo;
    cp = ct / personas;

    console.log(`Viaje ${numeroViaje}:`);
    console.log(`  Tarifa total: ${ct}`);
    console.log(`  Tarifa por persona: ${cp}\n`);
}
//function autobustarifaviajes(N) {
    //let c = 1;
    //while(i <= N) {
        //let tip = prompt(`Ingrese el tipo de autobús para el viaje ${c} (A, B, C): `);
        //let dist = parseFloat(prompt(`Ingrese los km del viaje ${c}: `));
        //let pers = parseInt(prompt(`Ingrese el número de personas del viaje ${c}: `));
      //  autobustarifa(tip, dist, pers);
    //    c++;
  //  }
//}
//autobustarifaviajes(n);

function procesarViajes() {
    let viajes = [
        ["A", 100, 15],
        ["C", 50, 30],
        ["B", 80, 25]
    ];
    for (let i = 0; i < viajes.length; i++) {
        let viaje = viajes[i];
        autobustarifa(viaje[0], viaje[1], viaje[2], i + 1);
    }   
}
procesarViajes();

//ejercicio 5 
function costocita(numerocitas){
    let costo = 0
    let acumulado = 0
    switch(true){
        case numerocitas >= 1 && numerocitas <= 3:
            costo = 200;
            acumulado = numerocitas * 200 ;
            break;
        case numerocitas >= 4 && numerocitas <= 5:
            costo = 150;
            acumulado = 3 * 200 + (numerocitas - 3) * 150 ; 
            break;
        case numerocitas >= 6 && numerocitas <= 8:
            costo = 100;
            acumulado = 3 * 200 + 2 * 150 + (numerocitas - 5) * 100 ;
            break;
        case numerocitas >= 9:
            costo = 50;
            acumulado = 3 * 200 + 2 * 150 + 3 * 100 + (numerocitas - 8) * 50 ;
            break;
        default:
            console.log(`Número de cita no válido1`);
            costo = 0;
            acumulado = 0;
    }
    console.log(`Costo cita ${numerocitas}: ${costo} y el acumulado de: ${acumulado} `)
}
//costocita(5)

//function procesarPacientes(N) {
    //let s = 1;
   // while(s <= N){
        //let numerocita = parseInt(prompt(`Ingrese el número de cita del paciente ${s}: `));
      //  costocita(numerocita);
    //    s++;
  //  }
//}
//procesarPacientes(3)


let citas = [1, 5, 9];
function procesarCitas(arregloCitas){
    for(let i = 0; i < arregloCitas.length; i++){
        costocita(arregloCitas[i]);
    }
}
procesarCitas(citas);

//ejercicio 6 
function calcularprecioventa(clave,materiaprima){
    let manoObra = 0;
    let gastosFabricacion = 0;
    let costoProduccion = 0;
    let precioVenta = 0;
    if(clave >= 1 && clave <= 6){
        manoObra = 0.75 * materiaprima;
        gastosFabricacion = 0.35 * materiaprima;
        costoProduccion = materiaprima + manoObra + gastosFabricacion;
        if(clave == 1 || clave == 2 || clave == 3){
            precioVenta = costoProduccion * 1.45;
        }else{
            precioVenta = costoProduccion * 1.30;
        }
        console.log(`Mano de obra: ${manoObra}`);
        console.log(`Gastos de fabricacion: ${gastosFabricacion}`);
        console.log(`Costo de produccion: ${costoProduccion}`);
        console.log(`Precio de venta: ${precioVenta}`);
    } else{
        console.log(`Clave invalida`);
    }
}
//calcularprecioventa(3, 1000);

//function procesarArticulos(N){
  //  let i = 1;
    //while(i <= N){
      //  let clave = parseInt(prompt(`Ingrese la clave del artículo ${i} (1-6): `));
        //let materiaprima = parseFloat(prompt(`Ingrese el costo de materia prima del artículo ${i}: `));
        //console.log(`\nArtículo ${i}:`);
        //calcularprecioventa(clave, materiaprima);
        //i++;
    //}
//}
//procesarArticulos(3):

let articulos = [
    [3, 1000],
    [1, 2000]
];
function procesarArticulosEnArreglo(arregloArticulos){
    for(let i = 0; i < arregloArticulos.length; i++){
        let clave = arregloArticulos[i][0];
        let materiaPrima = arregloArticulos[i][1];
        console.log(`Artículo ${i + 1}:`);
        calcularprecioventa(clave, materiaPrima);
    }
}

procesarArticulosEnArreglo(articulos);

//ejercicio 7 
function numerocredito(credito,tipo){
    let nuevocredito = 0;
    switch(tipo){
        case 1:
            nuevocredito = credito * 1.25;
            break;
        case 2:
            nuevocredito = credito * 1.35;
            break;
        case 3:
            nuevocredito = credito * 1.40;
            break;
        default:
            nuevocredito = credito * 1.50;
    }
    console.log(`Nuevo credito: ${nuevocredito.toFixed(2)}`);
}
//numerocredito(1000, 2);


//function procesarClientes(N){
    //let a = 1;
    //while(a <= N){
        //let credito = parseFloat(prompt(`Ingrese el crédito actual del cliente ${a}: `));
        //let tipo = parseInt(prompt(`Ingrese el tipo de tarjeta del cliente ${a} (1,2,3 o otro): `));
        //console.log(`\nCliente ${a}:`);
      //  numerocredito(credito, tipo);
    //    a++;
  //  }
//}

//procesarClientes(3);

let clientes = [
    [2, 1000],
    [3, 1500]
];

function procesarClientes(arregloClientes){
    for(let i = 0; i < arregloClientes.length; i++){
        let tipo = arregloClientes[i][0];
        let credito = arregloClientes[i][1];
        console.log(`Cliente ${i + 1}:`);
        numerocredito(credito, tipo);
    }
}
procesarClientes(clientes);

//ejercicio 8
function costoenvio(peso, destino) {
    let tarifa = 0;
    let costo = 0;
    if (peso <= 5) { 
        switch (destino) {
            case "Norteamérica":
                tarifa = 24;
                break;
            case "Centroamérica":
                tarifa = 20;
                break;
            case "Sudamérica":
                tarifa = 21;
                break;
            case "Europa":
                tarifa = 60;
                break;
            case "Asia":
                tarifa = 70;
                break;
            default:
                console.log("Destino no válido.");
        }
        if (tarifa > 0) {
            costo = peso * tarifa;
            console.log(`Costo envío: $${costo}`);
        }
    } else {
        console.log("No se puede transportar paquetes de más de 5 kg.");
    }
}
//costoenvio(4, "Europa"); 

//function procesarPaquetes(N) {
    //let m = 1;
    //while (m <= N) {
        //let peso = parseFloat(prompt(`Ingrese el peso del paquete ${m} (kg): `));
        //let destino = prompt(`Ingrese el destino del paquete ${m} (Norteamérica, Centroamérica, Sudamérica, Europa, Asia): `);
       // console.log(`\nPaquete ${m}:`);
      //  costoenvio(peso, destino);
    //    m++;
  //  }
//}
//procesarPaquetes(3);

let paquetes = [
    [4, "Europa"],
    [6, "Asia"]
];
function procesarpaquetes(arregloPaquetes) {
    for (let i = 0; i < arregloPaquetes.length; i++) {
        let peso = arregloPaquetes[i][0];
        let destino = arregloPaquetes[i][1];
        console.log(`\nPaquete ${i + 1}:`);
        costoenvio(peso, destino);
    }
}
procesarpaquetes(paquetes);

//ejercicio 9
function clasificacionedad(edad) {
    if (edad >= 1 && edad <= 3) {
        console.log("Infante");
    } else if (edad >= 4 && edad <= 13) {
        console.log("Niño");
    } else if (edad >= 14 && edad <= 17) {
        console.log("Adolescente");
    } else if (edad >= 18 && edad <= 35) {
        console.log("Joven");
    } else if (edad >= 36 && edad <= 64) {
        console.log("Adulto");
    } else if (edad >= 65) {
        console.log("Adulto mayor");
    } else {
        console.log("Edad no válida");
    }
}
//clasificacionedad(70);

//function procesarPersonas(N) {
    //let o = 1;
    //while (o <= N) {
        //let edad = parseInt(prompt(`Ingrese la edad de la persona ${o}: `));
       // console.log(`Persona ${o}:`);
      //  clasificacionedad(edad); 
    //    o++;
  //  }
//}
//procesarPersonas(3);

let edades = [3, 15, 70];
function procesarEdades(arregloEdades) {
    for (let i = 0; i < arregloEdades.length; i++) {
        console.log(`${arregloEdades[i]} → `);
        clasificacionedad(arregloEdades[i]);
    }
}
procesarEdades(edades);

//ejericio 10 
function diaSemana(numero) {
    switch (numero) {
        case 1:
            console.log("Lunes");
            break;
        case 2:
            console.log("Martes");
            break;
        case 3:
            console.log("Miércoles");
            break;
        case 4:
            console.log("Jueves");
            break;
        case 5:
            console.log("Viernes");
            break;
        case 6:
            console.log("Sábado");
            break;
        case 7:
            console.log("Domingo");
            break;
        default:
            console.log("Número no válido");
    }
}
//diaSemana(3);

//function procesarDias(N) {
  //  let p = 1;
    //while (p <= N) {
      //  let numero = parseInt(prompt(`Ingrese el número del día ${p} (1-7): `));
        //console.log(`Día ${p}:`);
        //diaSemana(numero);
        //p++;
   // }
//}
//procesarDias(3);

let dias = [1, 3, 7, 9];
function procesarDiasEnArreglo(arregloDias) {
    for (let i = 0; i < arregloDias.length; i++) {
        console.log(`${arregloDias[i]} →`);
        diaSemana(arregloDias[i]);
    }
}
procesarDiasEnArreglo(dias);
