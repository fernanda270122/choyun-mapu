# Plantilla — Sitio web para negocios de servicios

Plantilla base de una página con las secciones: Inicio, Servicios, Sobre Nosotros, Testimonios y Contacto. Pensada para reutilizar en proyectos de clientes (consultoría, salud, belleza, etc.).

## Cómo personalizar para un cliente nuevo

1. Copia esta carpeta completa con el nombre del cliente.
2. En `index.html`, reemplaza todo lo que está entre `[corchetes]`: nombre del negocio, textos, servicios, testimonios y datos de contacto.
3. En `styles.css`, ajusta las variables al inicio del archivo (`:root`) para los colores de marca:
   - `--color-primary`: color principal
   - `--color-accent`: color de acento (botones, íconos)
4. El formulario de contacto (`script.js`) es solo visual — antes de publicar, conéctalo a un servicio real de envío como [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com/) o un backend propio.
5. Reemplaza las fuentes de Google Fonts en el `<head>` si el cliente prefiere otra tipografía.

## Estructura

```
plantilla-servicios/
├── index.html
├── styles.css
├── script.js
└── README.md
```

Sin dependencias ni build — se abre `index.html` directo en el navegador o se sube tal cual a cualquier hosting.
