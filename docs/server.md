# El servidor

[clrs-lang.org](https://clrs-lang.org) está en un servidor propio con Ubuntu. El sitio son archivos, y los sirve
[Caddy](https://caddyserver.com), que consigue y renueva él mismo los certificados.

Aquí no se escribe ninguna dirección, usuario ni clave del servidor: este repositorio es público.

## Subir una versión

```powershell
$env:CLRS_SERVER = "usuario@servidor"
$env:CLRS_KEY = "ruta/de/la/llave"
npm run deploy
```

[`deploy.mjs`](../scripts/deploy.mjs) construye el sitio y lo envía por SSH. `CLRS_KEY` sólo hace falta si la llave no es la habitual.

- **Nadie lo ve a medias.** Cada versión va a su carpeta y, cuando está completa, pasa a ser la que se ve. Si algo falla, el sitio sigue como
  estaba.
- **Conviene subir sólo lo que está en `main`**: el nombre de la carpeta lleva la fecha y el commit.

## Cómo está puesto

| Dónde | Qué hay |
| --- | --- |
| `/srv/clrs-website/releases/` | Las tres últimas versiones, cada una en su carpeta |
| `/srv/clrs-website/current` | Un enlace a la que se ve |
| `/etc/caddy/Caddyfile` | La configuración, que es [`server/Caddyfile`](../server/Caddyfile) |

**Volver a la versión anterior** es cambiar el enlace, sin reiniciar nada:

```sh
cd /srv/clrs-website
ls releases
ln -sfn releases/<carpeta> next && mv -T next current
```

**Cambiar la configuración** es copiar `server/Caddyfile` a su sitio, comprobarla y pedirle a Caddy que la vuelva a leer:

```sh
caddy validate --config /etc/caddy/Caddyfile
systemctl reload caddy
```

`www.clrs-lang.org` lleva a la dirección sin `www`. Los archivos de `/_astro/` se guardan un año en el navegador, porque su nombre cambia con su
contenido. Los demás también los guarda, pero antes de enseñarlos pregunta si han cambiado: así nadie ve una página antigua después de publicar.
