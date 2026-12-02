# Demo de microservicios

Proyecto de ejemplo para demostrar la comunicación entre servicios Node.js con
Express usando Docker Compose. Incluye tres servicios: usuarios, productos y
pedidos. Los pedidos consultan a usuarios y productos por la red interna de
Compose.

## Requisitos

- Docker Desktop (o Docker Engine) con Docker Compose.

## Iniciar el proyecto

Desde la raíz del repositorio, ejecuta:

```bash
docker compose up --build -d
```

Compose construye las imágenes y publica estos puertos en tu equipo:

| Servicio | URL local | Puerto |
| --- | --- | ---: |
| Usuarios | `http://localhost:3001` | 3001 |
| Productos | `http://localhost:3002` | 3002 |
| Pedidos | `http://localhost:3003` | 3003 |

Para detener y eliminar los contenedores:

```bash
docker compose down
```

## API disponible

| Servicio | Ruta | Descripción |
| --- | --- | --- |
| Usuarios | `GET /` | Estado del servicio |
| Usuarios | `GET /usuarios` | Lista de usuarios de ejemplo |
| Usuarios | `GET /usuarios/:id` | Busca un usuario por ID |
| Productos | `GET /` | Estado del servicio |
| Productos | `GET /productos` | Lista de productos de ejemplo |
| Productos | `GET /productos/:id` | Busca un producto por ID |
| Pedidos | `GET /` | Estado del servicio |
| Pedidos | `GET /pedidos` | Lista pedidos con el nombre del usuario y del producto |

Por ejemplo, consulta los pedidos en `http://localhost:3003/pedidos`. La
respuesta combina información consultada a los otros dos servicios. Los datos
son ejemplos definidos en el código y se reinician con el servicio; no hay una
base de datos persistente.

## Estructura

```text
.
├── docker-compose.yml
├── usuarios/
├── productos/
└── pedidos/
```

Cada carpeta de servicio contiene su aplicación, dependencias y `Dockerfile`.

## Nota sobre datos y credenciales

Este proyecto usa datos ficticios de demostración y no requiere credenciales ni
variables de entorno para iniciarse. No agregues archivos `.env`, claves,
contraseñas ni datos personales reales al repositorio.
