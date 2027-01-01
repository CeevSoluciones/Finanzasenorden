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

## Firebase

Los datos se guardan en Firestore, en `finanzas/{uid}/datos`, y se sincronizan entre equipos. También se puede anotar sin internet: se sube al volver la conexión.

1. **Authentication:** habilita Google y agrega `TU-USUARIO.github.io` en los dominios autorizados.
2. **Firestore:** crea la base en modo de producción.
3. **Reglas:** entra a la app con tu cuenta. Mostrará las reglas con tu UID listas para copiar; pégalas en Firestore > Reglas y publica.

`nube.js` es la conexión con Firebase ya empaquetada; `nube.src.js` es su código legible. Para regenerarla: `npm i firebase esbuild` y `npx esbuild nube.src.js --bundle --minify --format=iife --target=es2020 --outfile=nube.js`.

## Privacidad

- El repositorio contiene el código y la configuración pública de Firebase, no tus montos. Lo que protege los datos son las reglas de Firestore.
- **No subas archivos de respaldo ni claves de cuenta de servicio a este repositorio.**
- Al salir de la cuenta se borra la copia que queda en ese equipo.

## Cómo calcula

- **Restante** = sueldo y otros ingresos − gastos − cuotas del mes, pagadas o pendientes.
- **Deudas:** cada mes se suma el interés al saldo y se resta la cuota. Es una estimación: no incluye seguros, comisiones, multas ni reajuste de la UF. En un crédito en UF, actualiza el saldo en pesos de vez en cuando.
- **Deudas sin fecha:** suman al total, no a las cuotas del mes. «Buscar fecha para pagar» prueba una cuota contra el sueldo, el gasto mensual promedio y las demás deudas, y busca dejar libre al menos el 20% del sueldo.
- **Deudas en UTM:** se convierten con la UTM del mes, que se consulta en mindicador.cl. Las cuotas futuras se muestran al valor de hoy, sin IPC futuro.
- **Fondo de emergencia** = meses elegidos × (costos directos promedio de los últimos 3 meses cerrados + cuotas vigentes).

Tipografía: Instrument Sans, licencia SIL Open Font License 1.1.
