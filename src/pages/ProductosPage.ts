import { BasePage } from './BasePage.js';

export class ProductosPage extends BasePage {
  async titulo() {
    return this.leer('¿Cuál es el título de la sección de productos?');
  }

  async agregarAlCarrito(producto: string) {
    await this.hacer(`Haz clic en "Add to cart" del producto "${producto}"`);
  }

  async quitarDelCarrito(producto: string) {
    await this.hacer(`Haz clic en "Remove" del producto "${producto}"`);
  }

  async ordenarPor(opcion: string) {
    await this.hacer(`En el selector para ordenar productos, elige "${opcion}"`);
  }

  async primerProducto() {
    return this.leer('¿Cuál es el nombre del primer producto de la lista?');
  }

  async cantidadEnCarrito() {
    const numero = await this.leer(
      '¿Qué número muestra el ícono del carrito arriba a la derecha? Responde solo el número, o 0 si no muestra ninguno'
    );
    return Number(numero);
  }

  async irAlCarrito() {
    await this.hacer('Haz clic en el ícono del carrito de compras');
  }

  async cerrarSesion() {
    await this.hacer('Abre el menú lateral con el botón de tres líneas');
    await this.hacer('Haz clic en la opción Logout');
  }
}
