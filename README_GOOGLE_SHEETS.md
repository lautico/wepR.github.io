Instrucciones para conectar el formulario de reservas a Google Sheets

Resumen
- Vamos a usar un Google Apps Script (Web App) que reciba POST desde el formulario y agregue una fila en una hoja de cálculo.

Pasos paso a paso
1) Crear Google Sheet
- Abre Google Sheets y crea una hoja nueva.
- En la fila 1 añade las cabeceras (por ejemplo): Timestamp, Name, Phone, Email, Date, Time, Party, Message
- Nota el nombre de la hoja (por defecto "Sheet1") y ajústalo en `google-apps-script.gs` si es necesario.

2) Crear el Apps Script
- En la hoja de cálculo selecciona: Extensiones → Apps Script.
- Crea un nuevo proyecto y pega el contenido del archivo `google-apps-script.gs` de este repositorio.
- Guarda.

3) Desplegar como Web App
- En Apps Script: Deploy → New deployment → Select type: Web app.
- Deployment settings:
  - Description: "Form receiver"
  - Execute as: Me
  - Who has access: Anyone (o "Anyone, even anonymous" si no usas autenticación)
- Haz clic en Deploy.
- Copia la URL del Web App. Será algo como `https://script.google.com/macros/s/XXXXXXXX/exec`

4) Actualizar `index.html`
- En el archivo `index.html` reemplaza el valor de la constante `GOOGLE_SCRIPT_URL` (izquierda del script) con tu URL del despliegue.

5) Probar
- Abre `index.html` desde tu servidor local o directamente (si el Web App permite accesos anónimos).
- Completa el formulario y envíalo.
- Revisa tu Google Sheet: debería agregarse una nueva fila con la reserva.

Seguridad y recomendaciones
- Si tu Web App está configurada para "Anyone, even anonymous", cualquiera con la URL podrá enviar datos. Considera usar autenticación o restricciones si la app será pública.
- Para producción, valida y sanitiza los datos en el servidor.

Solución de problemas
- Si obtienes un error 403 al enviar, revisa los permisos del despliegue.
- Si no ves filas nuevas, asegúrate de que `SHEET_NAME` en `google-apps-script.gs` coincide con el nombre de la hoja.
- Revisa el registro de ejecuciones en Apps Script para ver errores del script.

Contacto
- Si quieres, puedo ayudarte a generar un pequeño backend alternativo (Node/Express) o a implementar autenticación mediante Google Sign-In.