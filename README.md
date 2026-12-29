# Extra Web

Frontend del Sorteo Extraordinario de Colombia. El entorno de desarrollo usa Docker Compose para que no sea necesario instalar Node.js ni npm en el computador anfitrión.

## Requisitos

- Docker Desktop instalado y en ejecución, con contenedores Linux habilitados.
- Docker Compose v2 (incluido en Docker Desktop).

## Iniciar en desarrollo

Desde la raíz del repositorio:

```bash
docker compose up --build
```

Abre [http://localhost:3000](http://localhost:3000). El contenedor instala las dependencias con `npm ci` usando `package-lock.json` y arranca Next.js en modo desarrollo. Los cambios en el código se reflejan en caliente.

Para detener el servidor, presiona `Ctrl+C`. También puedes detener el servicio con:

```bash
docker compose down
```

Las dependencias de Node y la caché de Next.js quedan en volúmenes Docker, separados de la carpeta del código. Si se modifica `package.json` o `package-lock.json`, reinicia el contenedor para que `npm ci` sincronice las dependencias:

```bash
docker compose down
docker compose up --build
```

## Comandos útiles

```bash
docker compose exec web npm run lint
docker compose exec web npm run build
```

## Variables de entorno

No hay variables de entorno requeridas actualmente. Los archivos `.env*` se excluyen del contexto de construcción de Docker para evitar incorporarlos a la imagen. Si se añaden variables para el desarrollo local, configúralas en Compose o monta el archivo de forma explícita.
