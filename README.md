# juandurgali.dev

Portfolio personal bilingüe construido con Next.js, React, TypeScript y Tailwind CSS.

## Requisitos

- Node.js 20 o posterior
- Corepack habilitado (`corepack enable`)
- pnpm 10

## Desarrollo local

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

El sitio queda disponible en `http://localhost:3000`. La ruta raíz redirige a `/en`; también está disponible `/es`.

## Variables de entorno

Consulta `.env.example`. Las credenciales SMTP son necesarias para enviar el formulario de contacto. Nunca deben exponerse con el prefijo `NEXT_PUBLIC_` ni incorporarse al repositorio.

## Verificación

```bash
pnpm check
```

El comando ejecuta ESLint, TypeScript, pruebas unitarias y el build de producción.

## Despliegue

1. Configura las variables de `.env.example` en el proveedor de hosting.
2. Ejecuta `pnpm build` como verificación previa.
3. Comprueba `/robots.txt`, `/sitemap.xml`, `/opengraph-image` y un envío real del formulario.

El endpoint de contacto incluye validación, límite de payload y honeypot. Si aparece spam sostenido, el siguiente paso es agregar rate limiting distribuido en la infraestructura de despliegue.

## Certificaciones

La sección `#certificates` implementa la opción 2 aprobada: un carrusel horizontal en perspectiva. El certificado central gana protagonismo y los laterales se inclinan. Se navega con gesto táctil, trackpad, botones o teclado (flechas, Inicio y Fin); no hay autoplay ni captura del scroll vertical. Conserva una altura estable al agregar certificados y no agrega dependencias. Los datos y enlaces están en `src/components/sections/CertificatesSection.tsx`; los certificados y sus vistas previas están en `public/assets/certificates/`.

- UTN: Diplomatura en Programación Web Full Stack, 150 horas, 30/12/2024.
- Udemy / Fernando Herrera: Nest: Desarrollo backend escalable con Node, 24 horas, 31/03/2026.
- Udemy / Fernando Herrera: n8n + MCP: Automatización y agentes de IA inteligentes, 19 horas, 06/11/2026.
- Udemy / Fernando Herrera / DevTalles: SQL de cero: Tu guía práctica con PostgreSQL, 16 horas, 24/11/2026.

El PDF público de UTN tiene el DNI redactado de forma irreversible; no sustituirlo por el original sin anonimizar. La vista previa se genera desde esa copia redactada.

Cada tarjeta muestra temática y emisor; el diálogo agrega título completo, fecha y horas. Se puede abrir con clic, toque, Enter o Espacio. El diálogo permite Escape, restaura el foco y enlaza el PDF y la verificación del emisor. La perspectiva responde exclusivamente al desplazamiento horizontal. Con movimiento reducido se desactivan perspectiva, atenuación y transiciones; la navegación es inmediata.

## Presentación de proyectos

La portada conserva el portfolio como proyecto destacado e incorpora demos ilustrativas de Portfolio y Mail Assistant. No acceden a cuentas ni envían mensajes.

1. Abre `/es` o `/en` y pulsa **Ver proyectos / Explore projects**.
2. Al entrar en pantalla, cada demo se reproduce una vez. **Detener** muestra el resultado estático y **Repetir** reinicia la escena. Con movimiento reducido se muestra el resultado sin animación.
3. Pulsa **Explorar caso de estudio / Explore case study** para revisar el problema, aporte, decisiones, límites y evidencia del proyecto.
4. Cambia el idioma desde la navegación: se conserva la ruta del caso de estudio.

Rutas de casos: `/{es|en}/projects/portfolio` y `/{es|en}/projects/mail-assistant`. Contenido en `src/lib/case-studies.ts`, escenas en `src/components/demos/` y texto inicial en `data/main.json`. La arquitectura de Mail Assistant sigue accesible por separado.

Se mantiene la identidad oscura/menta, foto, CV, formulario y galería de certificados. La implementación local no publica automáticamente el sitio.

## Ramas y publicación

- `developer`: integración de cambios y trabajo diario.
- `tester`: versión candidata para pruebas. Abrí un pull request de `developer` a `tester` y ejecutá `pnpm check`.
- `production`: versión estable. Promové de `tester` a `production` por pull request después de validar la candidata.
- `main`: rama de compatibilidad con el despliegue existente. Mientras Vercel siga tomando `main` como rama de producción, promovela únicamente desde `production` mediante un pull request. Crear o actualizar las otras ramas no cambia ese ajuste.
