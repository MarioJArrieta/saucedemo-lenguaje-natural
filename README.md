# saucedemo en lenguaje natural

Tests E2E de [saucedemo.com](https://www.saucedemo.com) con **Page Object Model** donde **no hay ni un selector**. Cada acción se escribe como se la explicarías a una persona y un modelo de IA ([Stagehand](https://github.com/browserbasehq/stagehand)) decide en qué elemento hacer clic o escribir.

## La idea en una tabla

| Con selectores (Playwright clásico) | En lenguaje natural (este proyecto) |
|---|---|
| `page.fill('#user-name', 'standard_user')` | `hacer('Escribe "standard_user" en el campo de usuario')` |
| `page.click('[data-test="login-button"]')` | `hacer('Haz clic en el botón de Login')` |
| `page.click('#add-to-cart-sauce-labs-backpack')` | `hacer('Haz clic en "Add to cart" del producto "Sauce Labs Backpack"')` |
| `page.selectOption('.product_sort_container', 'lohi')` | `hacer('En el selector para ordenar productos, elige "Price (low to high)"')` |
| `page.textContent('.shopping_cart_badge')` | `leer('¿Qué número muestra el ícono del carrito?')` |
| `page.textContent('[data-test="error"]')` | `leer('¿Qué mensaje de error aparece en el formulario de login?')` |

Si mañana cambian un `id` o una clase CSS, el test con selectores se rompe. El de lenguaje natural sigue funcionando mientras el botón diga lo mismo.

## Estructura

```
src/
├── navegador.ts          # Abre Chrome controlado por IA
└── pages/
    ├── BasePage.ts       # Solo dos herramientas: hacer() y leer()
    ├── LoginPage.ts
    ├── ProductosPage.ts
    ├── CarritoPage.ts
    └── CheckoutPage.ts
tests/
├── login.test.ts         # Usuario válido, bloqueado, contraseña incorrecta
├── productos.test.ts     # Agregar, quitar, ordenar, cerrar sesión
└── compra.test.ts        # Compra completa y validación del código postal
```

- **Las páginas** (`src/pages`) dicen *cómo* se hace cada cosa, en lenguaje natural.
- **Los tests** (`tests/`) dicen *qué* se prueba, usando los métodos de las páginas. Se leen como una historia.

## Cómo correrlo

```bash
npm install
cp .env.example .env      # pon tu clave de OpenAI o de Anthropic
npm test                  # todos
npm run test:login        # solo login
npm run test:productos
npm run test:compra
```

Con `HEADLESS=false` (por defecto) se ve el navegador moviéndose solo, que es lo mejor para la demo.

## Lo que hay que saber

- **Cada paso es una llamada al modelo:** es más lento que un test con selectores y cuesta algo de dinero (centavos por corrida con `gpt-5-mini` o `claude-haiku-5-5`).
- **Las instrucciones deben ser claras y concretas.** "Haz clic en Login" funciona; "sigue" no.
- **Se puede mezclar.** Las validaciones baratas (como la URL en "Cerrar sesión") no necesitan IA.
