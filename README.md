# TF Finance

Aplicación web de finanzas personales (React + Vite + Tailwind CSS). Todos los datos se guardan en el navegador (`localStorage`), sin backend.

## Funciones

- **Inicio:** saldo total, ingresos y gastos del mes, accesos rápidos, últimos 5 movimientos y gastos por categoría.
- **Estadísticas:** revenue mensual (últimos 6 meses) y desglose por categoría con Recharts.
- **Billetera:** cuentas (Efectivo, Banco, Binance, PayPal y las que agregues) y registro y listado de movimientos.
- **Perfil:** nombre, idioma (ES/EN), moneda principal, tasas de cambio (Bs por USD, EUR y USDT) y borrado de datos.

Monedas soportadas: USD, EUR, Bs y USDT. Todos los cálculos se hacen en USD a partir de las tasas configuradas.

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
npm run preview  # sirve el build
npm run lint     # oxlint
```
