import 'dotenv/config';
import { Stagehand } from '@browserbasehq/stagehand';

/**
 * Abre un Chrome controlado por IA.
 * Stagehand le pasa a un modelo de lenguaje lo que ve la página y la instrucción,
 * y el modelo decide en qué elemento hacer clic o escribir. Por eso no hay selectores.
 */
export async function abrirNavegador() {
  const stagehand = new Stagehand({
    env: 'LOCAL',
    model: process.env.STAGEHAND_MODEL ?? 'openai/gpt-5-mini',
    verbose: 0,
    localBrowserLaunchOptions: { headless: process.env.HEADLESS === 'true' },
  });
  await stagehand.init();
  return stagehand;
}
