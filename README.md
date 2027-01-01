# Mis finanzas

App personal para registrar gastos, controlar deudas y armar un fondo de emergencia. Funciona en el celular y el computador, también sin internet.

## Qué hace

- **Mes:** muestra cómo se reparte el sueldo entre costos directos, indirectos, cuotas, ahorro y lo que queda libre. Al final pregunta qué % del restante va al ahorro.
- **Gastos:** lista por día, con filtro por categoría o tipo. Los gastos fijos, como el arriendo, se vuelven a anotar cada mes con un toque.
- **Deudas:** saldo, fecha de término de cada deuda, intereses por pagar y simulación de pagar más cada mes.
- **Ahorro:** avance hacia un fondo de emergencia calculado con tus costos directos y cuotas.
- **Ajustes:** categorías, respaldo y exportación a Excel (CSV).

## Publicar en GitHub Pages

1. Crea un repositorio nuevo, por ejemplo `Mis-finanzas`.
2. Entra a **Add file > Upload files**, arrastra todos los archivos de esta carpeta y confirma con **Commit changes**.
3. En **Settings > Pages**, elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
4. En un par de minutos queda en `https://TU-USUARIO.github.io/Mis-finanzas/`.
5. Ábrela en el celular y elige **Agregar a pantalla de inicio**.

## Privacidad

El repositorio contiene solo el código. Los montos se guardan en el navegador de cada dispositivo y no se envían a ninguna parte.

- El celular y el computador **no se sincronizan**. Para pasar los datos usa **Ajustes > Descargar respaldo** y **Cargar respaldo**.
- **No subas el archivo de respaldo a este repositorio**: ahí sí van tus montos.

## Cómo calcula

- **Restante** = sueldo y otros ingresos − gastos − cuotas del mes, pagadas o pendientes.
- **Deudas:** cada mes se suma el interés al saldo y se resta la cuota. Es una estimación: no incluye seguros, comisiones, multas ni reajuste de la UF. En un crédito en UF, actualiza el saldo en pesos de vez en cuando.
- **Fondo de emergencia** = meses elegidos × (costos directos promedio de los últimos 3 meses cerrados + cuotas vigentes).

Tipografía: Instrument Sans, licencia SIL Open Font License 1.1.
