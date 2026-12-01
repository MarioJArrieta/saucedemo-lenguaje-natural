import { BasePage } from './BasePage.js';

export class CarritoPage extends BasePage {
  async productos() {
    return this.leer('¿Qué productos hay en el carrito? Responde los nombres separados por coma');
  }

  async irAPagar() {
    await this.hacer('Haz clic en el botón Checkout');
  }
}
