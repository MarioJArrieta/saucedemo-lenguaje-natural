import { BasePage } from './BasePage.js';

export class CheckoutPage extends BasePage {
  async llenarDatos(nombre: string, apellido: string, codigoPostal?: string) {
    await this.hacer(`Escribe "${nombre}" en el campo de nombre`);
    await this.hacer(`Escribe "${apellido}" en el campo de apellido`);
    if (codigoPostal) {
      await this.hacer(`Escribe "${codigoPostal}" en el campo de código postal`);
    }
  }

  async continuar() {
    await this.hacer('Haz clic en el botón Continue');
  }

  async total() {
    return this.leer('¿Cuál es el total a pagar del resumen? Responde solo el valor con el signo $');
  }

  async finalizar() {
    await this.hacer('Haz clic en el botón Finish');
  }

  async mensajeFinal() {
    return this.leer('¿Cuál es el mensaje principal que confirma la compra?');
  }

  async mensajeDeError() {
    return this.leer('¿Qué mensaje de error aparece en el formulario?');
  }
}
