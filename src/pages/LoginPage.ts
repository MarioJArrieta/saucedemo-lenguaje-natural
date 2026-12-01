import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  async abrir() {
    await this.irA('https://www.saucedemo.com');
  }

  async iniciarSesion(usuario: string, clave: string) {
    await this.hacer(`Escribe "${usuario}" en el campo de usuario`);
    await this.hacer(`Escribe "${clave}" en el campo de contraseña`);
    await this.hacer('Haz clic en el botón de Login');
  }

  async mensajeDeError() {
    return this.leer('¿Qué mensaje de error aparece en el formulario de login?');
  }
}
