import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import type { Stagehand } from '@browserbasehq/stagehand';
import { abrirNavegador } from '../src/navegador.js';
import { LoginPage } from '../src/pages/LoginPage.js';
import { ProductosPage } from '../src/pages/ProductosPage.js';
import { CarritoPage } from '../src/pages/CarritoPage.js';
import { CheckoutPage } from '../src/pages/CheckoutPage.js';

let navegador: Stagehand;

beforeEach(async () => {
  navegador = await abrirNavegador();
  const login = new LoginPage(navegador);
  await login.abrir();
  await login.iniciarSesion('standard_user', 'secret_sauce');
});

afterEach(async () => {
  await navegador.close();
});

test('Compra completa de un producto', async () => {
  const productos = new ProductosPage(navegador);
  const carrito = new CarritoPage(navegador);
  const checkout = new CheckoutPage(navegador);

  await productos.agregarAlCarrito('Sauce Labs Backpack');
  await productos.irAlCarrito();
  assert.match(await carrito.productos(), /backpack/i);

  await carrito.irAPagar();
  await checkout.llenarDatos('Ana', 'Pérez', '110111');
  await checkout.continuar();
  assert.match(await checkout.total(), /\$32\.39/); // 29.99 + 2.40 de impuesto

  await checkout.finalizar();
  assert.match(await checkout.mensajeFinal(), /thank you for your order/i);
});

test('Sin código postal no deja continuar', async () => {
  const productos = new ProductosPage(navegador);
  await productos.agregarAlCarrito('Sauce Labs Bike Light');
  await productos.irAlCarrito();
  await new CarritoPage(navegador).irAPagar();

  const checkout = new CheckoutPage(navegador);
  await checkout.llenarDatos('Ana', 'Pérez'); // sin código postal
  await checkout.continuar();

  assert.match(await checkout.mensajeDeError(), /postal code is required/i);
});
