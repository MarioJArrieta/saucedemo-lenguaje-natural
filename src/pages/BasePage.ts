import type { Stagehand } from '@browserbasehq/stagehand';

/**
 * Base de todas las páginas. Solo tiene dos herramientas:
 *  - hacer(): una acción en lenguaje natural ("haz clic en Login").
 *  - leer():  una pregunta en lenguaje natural sobre lo que se ve en pantalla.
 * Ninguna página usa selectores CSS, XPath ni ids.
 */
export class BasePage {
  constructor(protected stagehand: Stagehand) {}

  protected async hacer(instruccion: string) {
    await this.stagehand.act(instruccion);
  }

  protected async leer(pregunta: string): Promise<string> {
    const { extraction } = await this.stagehand.extract(pregunta);
    return extraction;
  }

  async irA(url: string) {
    const [pagina] = this.stagehand.context.pages();
    await pagina.goto(url);
  }
}
