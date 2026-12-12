# Instalación y configuración del proyecto

## 1. Requisitos previos

Antes de iniciar el proyecto, asegúrate de tener instaladas las siguientes herramientas:

- **Docker Desktop** y Docker Compose.
- **Node.js** y npm.
- **Git** para clonar el repositorio.

## 2. Instalación y ejecución

### 2.1. Backend (Flask + Docker)

Accede al directorio del backend y construye e inicia los contenedores:

```bash
cd api-citas-flask
docker compose up --build -d
```

Esto construirá las imágenes necesarias e iniciará los servicios en segundo plano.

### 2.2. Frontend (React)

Abre una nueva terminal y accede al directorio del frontend:

```bash
cd frontend
```

Instala las dependencias del proyecto:

```bash
npm install
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Una vez iniciado, podrás acceder a la aplicación desde la URL local que indique Vite en la terminal.

## 3. Dependencias principales

El frontend utiliza las siguientes librerías:

| Dependencia | Descripción |
|---|---|
| `dayjs` | Manipulación y gestión de fechas para las citas. |
| `sonner` | Sistema de notificaciones toast para mostrar mensajes al usuario. |
| `lucide-react` | Biblioteca de iconos SVG para la interfaz. |

## 4. Gestión de Docker

Para gestionar los servicios del backend, utiliza los siguientes comandos desde el directorio `api-citas-flask`:

**Detener los contenedores:**

```bash
docker compose down
```

**Iniciar los contenedores:**

```bash
docker compose up -d
```

**Consultar el estado de los servicios:**

```bash
docker compose ps
```

**Consultar los registros (logs):**

```bash
docker compose logs -f
```