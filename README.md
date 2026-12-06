# SocialMedia · Demo MERN

> **Proyecto demo de portafolio.** Es una red social de ejemplo construida con el stack **MERN** (MongoDB, Express, React y Node.js) para mostrar desarrollo full stack: autenticación, API REST, subida de imágenes, manejo de estado global y diseño responsive. No es un producto en producción.

![Feed principal](docs/screenshots/home.jpg)

## ¿Qué hace?

- **Registro e inicio de sesión** con contraseñas cifradas (bcrypt) y sesiones con JWT que expiran.
- **Feed de publicaciones** con texto e imagen, ordenado del más reciente al más antiguo.
- **Likes**: dar y quitar "me gusta" a cualquier publicación.
- **Amigos**: agregar o eliminar amigos y ver la lista de amigos de cada usuario.
- **Perfiles**: página de cada usuario con su información, sus amigos y sus publicaciones.
- **Modo claro / oscuro**, guardado entre sesiones.
- **Diseño responsive** para escritorio y móvil.

## Capturas

| Inicio de sesión | Perfil de usuario | Modo oscuro |
| :---: | :---: | :---: |
| ![Login](docs/screenshots/login.jpg) | ![Perfil](docs/screenshots/profile.jpg) | ![Modo oscuro](docs/screenshots/dark-mode.jpg) |

## Stack

| Capa | Tecnologías |
| --- | --- |
| **Frontend** | React 19, Vite, Redux Toolkit + Redux Persist, React Router 7, Material UI 7, styled-components, React Hook Form + Yup, Axios |
| **Backend** | Node.js 22+, Express 5, Mongoose 8, JWT, bcrypt, Multer, Helmet |
| **Base de datos** | MongoDB 8 (Docker en local o MongoDB Atlas) |

## Seguridad

Aunque es una demo, el backend aplica buenas prácticas:

- Las contraseñas se guardan con hash (bcrypt) y **nunca** se devuelven en las respuestas de la API.
- Los tokens JWT expiran, y el cliente cierra la sesión automáticamente cuando dejan de ser válidos.
- Cada acción (publicar, dar like, agregar amigos) usa el usuario del token, nunca un ID enviado por el cliente.
- El registro solo acepta campos permitidos y valida las entradas, lo que evita la asignación masiva y la inyección NoSQL.
- Las imágenes subidas se validan por tipo (PNG, JPG, WEBP) y tamaño (5 MB), y se guardan con nombres aleatorios.
- Hay cabeceras de seguridad con Helmet, CORS restringido al cliente y los secretos van en variables de entorno (`.env`).

## Cómo ejecutarlo en local

**Requisitos:** Node.js 22 o superior y Docker (o una URL de MongoDB Atlas).

```bash
# 1. Clonar el repositorio
git clone https://github.com/freddoOswaldo/social-media-mern.git
cd social-media-mern

# 2. Levantar MongoDB en Docker
docker compose up -d
```

### Backend

```bash
cd server
cp .env.example .env    # edita MONGO_URL y JWT_SECRET
npm install
npm run seed            # carga usuarios y publicaciones de demo
npm run dev             # API en http://localhost:6001
```

Para MongoDB local, usa `MONGO_URL=mongodb://localhost:27017/socialmedia` en `server/.env`.

### Frontend

```bash
cd client
cp .env.example .env    # VITE_URL_BACKEND=http://localhost:6001
npm install
npm run dev             # App en http://localhost:3000
```

### Usuario de demo

Después de correr `npm run seed` puedes entrar con:

- **Email:** `demo@socialmedia.dev`
- **Contraseña:** `demo1234`

> El seed borra los usuarios y publicaciones existentes. Por seguridad, se niega a correr contra una base de datos que no sea local, salvo que se use `--force`.

## API

Todas las rutas, salvo login y registro, requieren el header `Authorization: Bearer <token>`.

| Método | Ruta | Descripción |
| --- | --- | --- |
| `POST` | `/auth/register` | Registra un usuario (multipart, con imagen de perfil) |
| `POST` | `/auth/login` | Inicia sesión y devuelve el token y el usuario |
| `GET` | `/users/:id` | Datos de un usuario |
| `GET` | `/users/:id/friends` | Amigos de un usuario |
| `PATCH` | `/users/:id/:friendId` | Agrega o elimina un amigo (solo en tu propia cuenta) |
| `GET` | `/posts` | Feed de publicaciones |
| `POST` | `/posts` | Crea una publicación (multipart, imagen opcional) |
| `GET` | `/posts/:userId/posts` | Publicaciones de un usuario |
| `PATCH` | `/posts/:id/like` | Da o quita like |

## Estructura

```
social-media-mern/
├── client/                 # React + Vite
│   └── src/
│       ├── api/            # Cliente HTTP (Axios)
│       ├── components/     # Componentes reutilizables (Navbar, Friend…)
│       ├── pages/          # Login, Home y Profile
│       ├── redux-client/   # Store y slices de Redux Toolkit
│       └── routes/         # Rutas protegidas y carga diferida
├── server/                 # API REST con Express
│   ├── controllers/        # Lógica de cada endpoint
│   ├── middleware/         # Verificación de JWT
│   ├── models/             # Esquemas de Mongoose (User, Post)
│   ├── routes/             # Definición de rutas
│   ├── data/               # Datos y script de seed
│   └── public/assets/      # Imágenes subidas
└── docker-compose.yml      # MongoDB local
```

## Autor

Hecho por [freddoOswaldo](https://github.com/freddoOswaldo).
