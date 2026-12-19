# Espomero

Registro de observaciones de curasemillas. Esta carpeta contiene el código estático de la versión 17, sus recursos, el script de análisis R y las pruebas.

- **Acceso operativo protegido:** https://espomero.dynamicsun6.chatgpt.site
- **Datos:** las lecturas quedan en el navegador en que se registraron. Este código no incluye observaciones de campo, cuentas ni credenciales. No mueve ni sincroniza lecturas existentes.
- **Despliegue:** el código por sí mismo no protege el acceso. No incluir esta carpeta en el sitio estático público para el uso operativo; mantener el enlace al sitio protegido.
- **Pruebas:** desde esta carpeta, ejecutar `node prueba.cjs` y `node prueba-feedback.cjs`.
- **Desarrollo local:** servir `dist/` desde un servidor local. El análisis R del navegador carga WebR desde su CDN.
