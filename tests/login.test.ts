import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import type { Stagehand } from '@browserbasehq/stagehand';
import { abrirNavegador } from '../src/navegador.js';
import { LoginPage } from '../src/pages/LoginPage.js';
import { ProductosPage } from '../src/pages/ProductosPage.js';

let navegador: Stagehand;
let login: LoginPage;

beforeEach(async () => {
  navegador = await abrirNavegador();
  login = new LoginPage(navegador);
  await login.abrir();
});

afterEach(async () => {
  await navegador.close();
});

test('Un usuario válido entra a la tienda', async () => {
  await login.iniciarSesion('standard_user', 'secret_sauce');

  const titulo = await new ProductosPage(navegador).titulo();
  assert.match(titulo, /products/i);
});

test('Un usuario bloqueado ve un mensaje de error', async () => {
  await login.iniciarSesion('locked_out_user', 'secret_sauce');

  assert.match(await login.mensajeDeError(), /locked out/i);
});

test('Una contraseña incorrecta no deja entrar', async () => {
  await login.iniciarSesion('standard_user', 'clave_equivocada');

  assert.match(await login.mensajeDeError(), /do not match/i);
});
