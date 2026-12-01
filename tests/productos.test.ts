import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import type { Stagehand } from '@browserbasehq/stagehand';
import { abrirNavegador } from '../src/navegador.js';
import { LoginPage } from '../src/pages/LoginPage.js';
import { ProductosPage } from '../src/pages/ProductosPage.js';

let navegador: Stagehand;
let productos: ProductosPage;

beforeEach(async () => {
  navegador = await abrirNavegador();
  const login = new LoginPage(navegador);
  await login.abrir();
  await login.iniciarSesion('standard_user', 'secret_sauce');
  productos = new ProductosPage(navegador);
});

afterEach(async () => {
  await navegador.close();
});

test('Agregar dos productos muestra 2 en el carrito', async () => {
  await productos.agregarAlCarrito('Sauce Labs Backpack');
  await productos.agregarAlCarrito('Sauce Labs Bike Light');

  assert.equal(await productos.cantidadEnCarrito(), 2);
});

test('Quitar un producto baja el contador del carrito', async () => {
  await productos.agregarAlCarrito('Sauce Labs Backpack');
  await productos.agregarAlCarrito('Sauce Labs Onesie');
  await productos.quitarDelCarrito('Sauce Labs Backpack');

  assert.equal(await productos.cantidadEnCarrito(), 1);
});

test('Ordenar por precio de menor a mayor deja primero el más barato', async () => {
  await productos.ordenarPor('Price (low to high)');

  assert.match(await productos.primerProducto(), /onesie/i);
});

test('Cerrar sesión vuelve a la pantalla de login', async () => {
  await productos.cerrarSesion();

  const [pagina] = navegador.context.pages();
  assert.equal(new URL(pagina.url()).pathname, '/');
});
