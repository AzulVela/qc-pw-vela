# Automatización Playwright - SauceDemo

Suite E2E de Playwright y TypeScript para validar login, inventario, enlaces sociales y checkout de SauceDemo.

## Requisitos

- Node.js.
- Playwright con Chromium.

## Instalación

```powershell
npm ci
npx playwright install --with-deps chromium
```

## Ejecución

Ejecutar todas las pruebas de SauceDemo:

```powershell
npm run test:saucedemo
```

Ejecutar solamente las pruebas de checkout:

```powershell
npm run test:checkout
```

Abrir el reporte HTML generado:

```powershell
npm run test:report
```

## Escenarios de compra

Los escenarios de checkout se encuentran en `data/saucedemo-checkout-scenarios.json`.

Cada escenario define sus productos, datos de cliente e importes esperados. El provider carga los registros y el spec genera automáticamente las pruebas correspondientes. Los escenarios son conocidos y se ejecutan en un orden establecido; no usan productos aleatorios ni semillas.

## Integración continua

El workflow `.github/workflows/playwright.yml` ejecuta las pruebas de SauceDemo al crear o actualizar un Pull Request hacia `main` o `develop`.

El job instala las dependencias y Chromium, ejecuta `npm run test:saucedemo` y publica `playwright-report/` como el artefacto `saucedemo-playwright-report`, incluso si alguna prueba falla.
