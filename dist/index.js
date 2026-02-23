"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//<------------------------------EJERCICIO 1------------------------------>
class Cliente {
    constructor(_nombre, _apellido, _telefono, _correo, _codIdentificacion) {
        this.nombre = _nombre;
        this.apellido = _apellido;
        this.telefono = _telefono;
        this.correo = _correo;
        this.codIdentificacion = _codIdentificacion;
    }
}
const cliente = new Cliente("Juan", "Perez", 23286222, "juan.perez1@gmail.com", "C0D202602");
console.log("<------------------------------EJERCICIO 1------------------------------>");
console.log(cliente.nombre, cliente.apellido, cliente.telefono, cliente.correo);
console.log("<------------------------------EJERCICIO 2------------------------------>");
//<------------------------------EJERCICIO 2------------------------------>
class producto {
    constructor(_nombre, _precio, _cantidad) {
        this.MostrarTotal = (descuentoPorcentaje) => {
            const subtotal = this.cantidad * this.precio;
            const descuento = subtotal * (descuentoPorcentaje / 100);
            const precioBase = subtotal - descuento;
            const iva = precioBase * 0.13;
            const total = precioBase + iva;
            console.log('****Cantidad de producto:', this.cantidad, '****');
            console.log('****Precio: $', this.precio, '****');
            console.log('****Descuento: $', descuento, '****');
            console.log('****Iva: $', iva, '****');
            console.log('****Total a pagar: $', total, '****');
        };
        this.nombre = _nombre;
        this.precio = _precio;
        this.cantidad = _cantidad;
    }
}
const producto1 = new producto("Jamon de Pavo", 7, 10);
producto1.MostrarTotal(15);
console.log("<------------------------------EJERCICIO 3------------------------------>");
//<------------------------------EJERCICIO 3------------------------------>
class FechaNacimiento {
    constructor(_dia, _mes, _anio) {
        this.calcularEdad = () => {
            const fechaActual = new Date();
            const mesActual = fechaActual.getMonth() + 1;
            let edad = fechaActual.getFullYear() - this.anio;
            if (mesActual < this.mes || (mesActual === this.mes && fechaActual.getDate() < this.dia)) {
                edad--;
            }
            return edad;
        };
        this.calcularRangoEdad = (edad) => {
            if (edad >= 0 && edad <= 2) {
                return "Bebé";
            }
            else if (edad >= 2 && edad <= 10) {
                return "Niño";
            }
            else if (edad >= 10 && edad <= 14) {
                return "Preadolescente";
            }
            else if (edad >= 14 && edad <= 17) {
                return "Adolescente";
            }
            else if (edad >= 18 && edad <= 30) {
                return "Joven";
            }
            else if (edad >= 30 && edad <= 50) {
                return "Adulto";
            }
            else if (edad >= 50) {
                return "Adulto mayor";
            }
            else {
                return "Edad no válida";
            }
        };
        this.dia = _dia;
        this.mes = _mes;
        this.anio = _anio;
    }
}
const fechaNacimiento = new FechaNacimiento(15, 5, 1990);
const edad = fechaNacimiento.calcularEdad();
const rangoEdad = fechaNacimiento.calcularRangoEdad(edad);
console.log('Edad: ', edad);
console.log('Rango de edad: ', rangoEdad);
console.log("<------------------------------------------------------------>");
//# sourceMappingURL=index.js.map