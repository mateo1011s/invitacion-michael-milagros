# Invitación de boda

Proyecto con React + Vite. Etapa 1: portada (foto adaptable, texto que se escribe, botón de música).

## Empezar
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera la carpeta dist/ lista para publicar
```

## Archivos que debes poner
- `public/images/portada.jpg`: foto de la pareja (vertical u horizontal, ~2000 px de alto).
- `public/audio/cancion.mp3`: la canción.
- `src/config.js`: enlace de YouTube y textos.

## Estructura
- `src/components/Portada.jsx`: portada completa.
- `src/components/BotonMusica.jsx`: reproductor (useState + useRef).
- `src/hooks/useMaquinaEscribir.js`: efecto de escritura en tiempo real.
- `src/estilos.css`: estilos (CSS simple, sin frameworks).
