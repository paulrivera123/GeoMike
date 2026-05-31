# GeoMike - Gestor de Direcciones IP 🌍



## Descripción del Proyecto
GeoMike es una App que usa tecnologia de React Native y Expo Router, su proposito es consultar y administrar información geografica de direcciones IP utilizando la API publica "IPWhois". Se va a implementar operaciones CRUD, simulando una base de datos en memoria para la sesión activa

## Arquitectura y Tecnologías
Para mantener un código limpio, el proyecto aplica el principio de Separación de Responsabilidades:

* Frontend/UI: React Native, Expo Go y Expo Router para un enrutamiento moderno basado en archivos.
* Lenguaje: TypeScript. Se definieron interfaces estrictas (`IpRecord`, `IpWhoisResponse`) para modelar los contratos de datos entre la API y el estado local, garantizando seguridad de tipos.
* Capa de Red: Implementación nativa de Fetch API abstraída en un servicio dedicado (`src/services/ipwhoisService.ts`).
* Gestión de Estado: Uso de Hooks funcionales (`useState`, `useEffect`). Las mutaciones del estado se manejan de forma inmutable utilizando métodos de arreglos puros como `.map()` y `.filter()`.

---

## Flujo de Operaciones (CRUD)

### 1. API Seleccionada
La fuente de datos principal es IPWhois (https://ipwho.is/). Se eligió por su respuesta rápida en formato JSON y su capacidad dea devolver coordenadas, ISP y ubicación geográfica detallada mediante direcciones IPv4, sin requerir autenticación para el nivel de desarrollo.

### 2. READ (Lectura Inicial)
El ciclo de vida de lectura se dispara automáticamente al montar la pantalla del CRUD.
* Un `useEffect` orquesta peticiones concurrentes a la API mediante `Promise.all` para resolver un arreglo de IPs iniciales obligatorias (8.8.8.8, 1.1.1.1, 208.67.222.222).
* Mientras los datos se resuelven, la UI muestra un indicador de carga.
* Una vez obtenidos, los datos se mapean al contrato local `IpRecord` y se renderizan dinámicamente utilizando el componente optimizado `FlatList` y tarjetas individuales (`IpCard`).

### 3. CREATE (Creación de Registro)
Para la inserción de nuevos elementos, se diseñó un componente `IpFormModal`.
* El usuario provee un "Alias" y una "Dirección IP".
* El sistema intercepta el envío para validar que la IP cumpla con el formato IPv4 estándar mediante una expresión regular.
* Al ser válida, se invoca al servicio de red. Si la API responde exitosamente, el nuevo objeto se inyecta al inicio del estado local utilizando propagación (`[nuevoRegistro, ...estadoAnterior]`), actualizando la vista inmediatamente.

### 4. UPDATE (Actualización de Atributos)
La actualización reutiliza el mismo componente modal bajo un contexto de edición (`mode="edit"`).
* Por reglas de negocio, se desactiva la posibilidad de modificar la IP o generar nuevas peticiones HTTP.
* El usuario interactúa únicamente con el campo "Alias".
* Al guardar, el controlador localiza el ID del registro y genera un nuevo estado usando `.map()`, mutando exclusivamente la propiedad