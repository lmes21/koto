# Koto

Panel de bolsa para explorar acciones: búsqueda, filtros, seguimiento y gráficos de precio. Funciona en **modo demo** con datos de ejemplo, o con **datos reales** de [Tiingo](https://www.tiingo.com) usando tu propio token.

**Demo en vivo:** https://koto-ebon.vercel.app

![Panel principal](docs/home.png)

| Detalle de una acción | Móvil |
|---|---|
| ![Detalle](docs/detail.png) | ![Móvil](docs/mobile.png) |

## Funcionalidades

- Catálogo de 24 acciones populares (incluida Anthropic), con búsqueda con *debounce* por símbolo o nombre
- Filtros por sector, tendencia (suben / bajan, en modo demo) y solo favoritas
- Mini gráficos de los últimos días en cada tarjeta
- Paginación: con datos reales solo se piden las acciones de la página visible
- Detalle con gráfico de precio (1S, 1M, 3M, 1A), datos del día (apertura, cierre, volumen, máximo y mínimo), mayores movimientos del periodo y otras acciones del sector
- Barra lateral con lista de seguimiento, sincronizada entre pestañas y guardada en `localStorage`
- Caché de datos en `sessionStorage` para no gastar el cupo de la API al recargar
- Estados de carga (esqueletos), de error con reintento y avisos cuando una acción no tiene datos
- Diseño responsive y accesible (Lighthouse 100/100/100/100)

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · Recharts · Vitest + Testing Library · Vercel

## Arquitectura

La interfaz no sabe de dónde vienen los datos. Depende de una interfaz `StockProvider` con dos implementaciones intercambiables:

- `demoProvider`: datos de ejemplo generados localmente.
- `tiingoProvider`: datos reales a través de un proxy propio.

Un contexto de React (`DataSourceProvider`) elige el proveedor según haya token o no. Añadir otra fuente de datos solo requiere escribir otro proveedor.

```
src/
  components/   piezas de interfaz
  context/      selección de fuente de datos
  data/         catálogo, datos de ejemplo y descripciones
  hooks/        useDebounce, useFavorites, useAsync
  pages/        página principal y detalle
  services/     proveedores (demo y Tiingo), caché y almacenamiento del token
  utils/        funciones puras (filtros, paginación, formato)
api/            función serverless de Vercel (proxy)
server/         lógica del proxy
```

### Decisiones técnicas

- **Cuidar el cupo de la API.** El plan gratuito de Tiingo permite 50 peticiones por hora. Por eso, con datos reales se filtra y pagina el catálogo antes de pedir precios (solo se consulta lo visible), se guardan las respuestas en memoria y en `sessionStorage`, y las peticiones idénticas simultáneas se comparten.
- **Lógica en funciones puras.** Filtros, paginación, formato y trazado de mini gráficos son funciones sin efectos secundarios, con tests propios.
- **Estado compartido sin librerías.** Las favoritas usan `useSyncExternalStore`, así que la barra lateral y las páginas siempre muestran la misma lista, incluso entre pestañas.

## Seguridad

Un frontend no puede esconder una clave, así que Koto está diseñado para que **no haya ninguna clave que esconder**:

- El proyecto no contiene claves ni variables de entorno secretas.
- Cada visitante usa su propio token de Tiingo. Se guarda solo en su navegador (`sessionStorage` por defecto, `localStorage` solo si marca "Recordar") y se borra, junto con la caché, al desconectar.
- Las peticiones pasan por una función propia (`/api/tiingo`) porque Tiingo no permite llamadas directas desde navegadores (CORS). El proxy solo acepta `GET`, solo contacta con el host de Tiingo, limita el tiempo de espera, no sigue redirecciones y no registra el token.
- Entradas validadas (formato del token y del símbolo) y respuestas de la API comprobadas en ejecución.
- Cabeceras de seguridad: CSP estricta con `connect-src 'self'`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` y más. Nota **A+** en [securityheaders.com](https://securityheaders.com).

## Ejecutar en local

```bash
git clone https://github.com/lmes21/koto.git
cd koto
npm install
npm run dev
```

Para conectar datos reales necesitas un token gratuito de Tiingo. Se introduce desde el botón de la cabecera de la app, nunca en el código.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo (incluye el proxy) |
| `npm run build` | Comprobación de tipos y build de producción |
| `npm run preview` | Sirve el build en local |
| `npm test` | Ejecuta los tests |

## Tests

Vitest + Testing Library: filtros, paginación, formato, mini gráficos, mayores movimientos, componente `StockCard`, favoritas, almacenamiento del token, caché, proveedor de Tiingo y proxy.

## Datos y aviso

Datos de mercado proporcionados por [Tiingo](https://www.tiingo.com). Koto es un proyecto personal con fines de aprendizaje. Los datos del modo demo son ficticios y nada de lo que muestra es consejo de inversión.

## Autor

Luis · [GitHub](https://github.com/lmes21)