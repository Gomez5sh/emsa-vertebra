# EMSA — SMART ECO (`emsa-front`)

Frontend web de monitoreo para equipos de telemedición y detección/ausencia de tensión de **EMSA** (proyecto *Vertebra Soluciones*).

## Stack

- **React 18** + **TypeScript** + **Vite 2**
- **Ant Design 4** + **Tailwind CSS 3** + **Framer Motion**
- **React Router v6**
- **IndexedDB** (`src/db/metersDb.ts`) sembrado automáticamente desde el catálogo estático en `src/data/Meters.ts`

## Estructura principal

```text
src/
├── App.tsx                     # Router, layout principal y carga lazy de páginas
├── App.css                     # Estilos base y scrollbars estándar con fallback
├── components/
│   ├── DataComponent.tsx       # Hoja de vida, instalación y mantenimiento de equipos
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── SideBar.tsx
├── contexts/
│   └── ContextProvider.tsx     # Estado de sesión (sessionStorage) y menú
├── data/
│   └── Meters.ts               # Catálogo de equipos (Etapa 1 y Etapa 2)
├── db/
│   └── metersDb.ts             # Base de datos interna IndexedDB + normalizador de esquema
└── pages/
    ├── Home.tsx                # Acceso a tableros
    ├── Login.tsx               # Pantalla de ingreso
    ├── Meters.tsx              # Tablero de estado de medidores por etapa
    └── Tensionlack.tsx         # Tablero embebido de Looker Studio
```

## Scripts

```bash
yarn dev       # Servidor de desarrollo Vite
yarn build     # Chequeo TypeScript (tsc) + build de producción
yarn preview   # Vista previa del build
```
