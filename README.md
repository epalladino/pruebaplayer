# Tocadiscos 🎵

Reproductor de música online con un tocadiscos animado (React + Vite). El disco de vinilo gira mientras suena la canción, el brazo con la aguja se posa/levanta según el estado de reproducción, y podés controlar todo con play/pause, siguiente/anterior, progreso, volumen y una playlist.

## Cómo agregar tus propias canciones (YouTube)

El audio se reproduce a través del [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference) oficial — un reproductor de YouTube embebido pero oculto visualmente, controlado por la app (play/pause/seek/volumen). No requiere API key ni backend.

1. Buscá la canción en YouTube o YouTube Music y copiá su link (por ejemplo `https://www.youtube.com/watch?v=XXXXXXXXXXX` o `https://youtu.be/XXXXXXXXXXX`).
2. Abrí `src/data/playlist.js` y pegá ese link (o solo el ID de 11 caracteres) en el campo `youtube` de cada canción, reemplazando el placeholder `PEGA_AQUI_EL_LINK_O_ID_DE_YOUTUBE_...`.
3. Editá también `title`, `artist` y `accentColor` de cada canción, o agregá más pistas copiando el mismo formato de objeto.

Si un link/ID falta, es inválido, o el video no permite reproducción embebida, la app muestra un aviso en pantalla en vez de romperse.

**Nota:** por políticas de YouTube, el audio se reproduce siempre a través de su reproductor oficial (esto es lo único permitido por sus Términos de Servicio) — no se descarga ni se extrae el archivo de audio.

## Desarrollo

```bash
npm install
npm run dev
```

Abrí `http://localhost:5173` en el navegador.

## Controles

- **Play/Pause**: botón central de los controles, el botón de encendido del tocadiscos, o tecla `Espacio`.
- **Siguiente/Anterior**: botones de los controles o flechas `←` `→` del teclado.
- **Progreso**: arrastrá la barra para saltar a un punto de la canción.
- **Volumen**: control deslizante.
- **Playlist**: hacé clic en cualquier canción de la lista para reproducirla.
