# Catálogo de Pinturas - Netlify + MongoDB Atlas

## 📋 Descripción

Aplicación web completa con API REST usando **Netlify Functions** (FaaS) y **MongoDB Atlas**.

## 🏗️ Arquitectura

- **Frontend**: HTML + CSS + JavaScript (en carpeta `public/`)
- **Backend**: Netlify Functions (Serverless/FaaS)
- **Base de Datos**: MongoDB Atlas (cloud)
- **Despliegue**: Netlify

## 📦 Estructura del Proyecto

```
catalogo-pinturas-netlify/
├── netlify/
│   └── functions/          # Funciones serverless (FaaS)
│       ├── models.js       # Modelos de Mongoose compartidos
│       ├── pinturas.js     # Endpoints de pinturas
│       ├── artistas.js     # Endpoints de artistas
│       └── museos.js       # Endpoints de museos
├── public/
│   └── index.html          # Frontend
├── scripts/
│   └── seed-data.js        # Script para cargar datos iniciales
├── netlify.toml            # Configuración de Netlify
├── package.json
├── .env                    # Variables de entorno (NO subir a Git)
└── README.md
```

## 🚀 Despliegue en Netlify

### Opción 1: Despliegue desde Git (Recomendado)

1. **Crear repositorio en GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/CaldeIsa/catalogopinturasproyecto1SD.git
   git push -u origin main
   ```

2. **Conectar con Netlify**:
   - Ve a https://app.netlify.com
   - Clic en "Add new site" → "Import an existing project"
   - Selecciona "GitHub" y autoriza
   - Selecciona tu repositorio
   - Configuración de build:
     - **Build command**: `npm run build`
     - **Publish directory**: `public`
     - **Functions directory**: `netlify/functions`

3. **Configurar variables de entorno en Netlify**:
   - En tu sitio de Netlify → Site settings → Environment variables
   - Agregar variable:
     - **Key**: `MONGODB_URI`
     - **Value**: `mongodb+srv://isaaccalderonnavarro_db_user:L6xEltgGWWRQerIR@cluster0.s4ttmeb.mongodb.net/catalogo-pinturas?retryWrites=true&w=majority`

4. **Desplegar**:
   - Netlify desplegará automáticamente
   - Tu sitio estará en: `https://TU-SITIO.netlify.app`

### Opción 2: Despliegue Manual (Drag & Drop)

1. **Instalar Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login en Netlify**:
   ```bash
   netlify login
   ```

3. **Desplegar**:
   ```bash
   netlify deploy --prod
   ```

4. **Configurar variable de entorno**:
   - Ve a tu sitio en https://app.netlify.com
   - Site settings → Environment variables
   - Agregar `MONGODB_URI`

## 🧪 Prueba Local

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Cargar datos iniciales** (solo la primera vez):
   ```bash
   npm run seed
   ```

3. **Iniciar servidor local**:
   ```bash
   npm run dev
   ```

4. **Abrir en navegador**:
   - Frontend: `http://localhost:8888`
   - Functions: `http://localhost:8888/.netlify/functions/`

## 📡 Endpoints API

Todos los endpoints están disponibles en `/.netlify/functions/` o `/api/` (gracias al redirect en `netlify.toml`):

### Pinturas
- `GET /api/pinturas` - Todas las pinturas
- `GET /api/pinturas/:id` - Una pintura por ID
- `POST /api/pinturas` - Crear pintura
- `PUT /api/pinturas/:id` - Actualizar pintura
- `DELETE /api/pinturas/:id` - Eliminar pintura

### Artistas
- `GET /api/artistas` - Todos los artistas
- `GET /api/artistas/:id` - Un artista por ID (incluye sus pinturas)
- `POST /api/artistas` - Crear artista
- `PUT /api/artistas/:id` - Actualizar artista
- `DELETE /api/artistas/:id` - Eliminar artista

### Museos
- `GET /api/museos` - Todos los museos
- `GET /api/museos/:id` - Un museo por ID (incluye su colección)
- `POST /api/museos` - Crear museo
- `PUT /api/museos/:id` - Actualizar museo
- `DELETE /api/museos/:id` - Eliminar museo

## 🔧 Configuración de MongoDB Atlas

**IMPORTANTE**: Debes permitir acceso desde cualquier IP:

1. Ve a https://cloud.mongodb.com
2. Network Access → Add IP Address
3. Selecciona "Allow Access from Anywhere" (0.0.0.0/0)
4. Confirma

Esto es necesario porque Netlify Functions se ejecutan desde diferentes IPs.

## ✅ Verificación

Después del despliegue, verifica que funciona:

1. Abre tu sitio: `https://TU-SITIO.netlify.app`
2. Deberías ver la interfaz con las pinturas
3. Prueba los endpoints:
   - `https://TU-SITIO.netlify.app/api/pinturas`
   - `https://TU-SITIO.netlify.app/api/artistas`
   - `https://TU-SITIO.netlify.app/api/museos`

## 📝 Notas Importantes

- ✅ **Netlify Functions** son serverless (FaaS) - se ejecutan bajo demanda
- ✅ **MongoDB Atlas** debe permitir acceso desde 0.0.0.0/0
- ✅ **Variables de entorno** se configuran en Netlify, NO en el código
- ✅ **CORS** está habilitado en las funciones
- ✅ El archivo `.env` NO se debe subir a Git

## 🐛 Solución de Problemas

### Error: "MONGODB_URI is required"
- Verifica que configuraste la variable de entorno en Netlify

### Error de conexión a MongoDB
- Verifica que permitiste acceso desde 0.0.0.0/0 en MongoDB Atlas

### Functions no funcionan
- Verifica que la carpeta `netlify/functions` existe
- Verifica que `netlify.toml` está configurado correctamente

## 📄 Licencia

Proyecto educativo - Todos los derechos reservados
