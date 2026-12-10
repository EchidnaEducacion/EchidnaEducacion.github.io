// Dirección de un fichero de public/ con su versión (?v= y los 8 primeros caracteres de su hash),
// para la hoja de estilos y el script comunes. La dirección cambia en cuanto cambia el fichero, así
// que el navegador no usa la copia antigua que tenga guardada (GitHub Pages deja guardarla 10 minutos).
// Lee el fichero desde la carpeta del proyecto (web/), que es desde donde se ejecuta Astro.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { url } from './url';

const versiones = new Map<string, string>();

export function conVersion(ruta: string) {
  // En desarrollo se recalcula cada vez, para que los cambios del CSS se vean al recargar
  let v = import.meta.env.DEV ? undefined : versiones.get(ruta);
  if (v === undefined) {
    try {
      v = createHash('sha256').update(readFileSync(join(process.cwd(), 'public', ruta))).digest('hex').slice(0, 8);
    } catch {
      v = ''; // Si no se encuentra el fichero, sin versión: la web funciona igual
    }
    versiones.set(ruta, v);
  }
  return v ? `${url(ruta)}?v=${v}` : url(ruta);
}
