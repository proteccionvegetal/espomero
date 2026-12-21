# TagoSeed

Registro de observaciones de curasemillas. Esta carpeta contiene el código estático de la versión 17, sus recursos, el script de análisis R y las pruebas.

- **Acceso operativo protegido:** https://espomero.dynamicsun6.chatgpt.site
- **Datos:** las lecturas quedan en el navegador en que se registraron. Este código no incluye observaciones de campo, cuentas ni credenciales. No mueve ni sincroniza lecturas existentes.
- **Despliegue:** el código por sí mismo no protege el acceso. No incluir esta carpeta en el sitio estático público para el uso operativo; mantener el enlace al sitio protegido.
- **Pruebas:** desde esta carpeta, ejecutar `node prueba.cjs`, `node prueba-feedback.cjs` y `node prueba-instalacion.cjs`.
- **Desarrollo local:** servir `dist/` desde un servidor local. El análisis R del navegador carga WebR desde su CDN.

## Instalación

La versión publicada en GitHub Pages se puede instalar desde **Instalar la app**, antes de entrar, en el encabezado o al pie de la página. En iPhone/iPad se agrega desde el menú Compartir de Safari. La instalación usa el mismo origen y no sincroniza datos entre dispositivos. La caché solo conserva archivos públicos de la app para volver a abrir la pantalla de registro local sin conexión; el motor WebR puede requerir internet. Esto no cambia el acceso al destino operativo protegido.
