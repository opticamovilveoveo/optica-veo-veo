# Óptica VEO VEO - Guía de Desarrollo

## 🛠️ Setup Local

```bash
# 1. Clonar repositorio
git clone https://github.com/opticamovilveoveo/optica-veo-veo.git
cd optica-veo-veo

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Abrir navegador
# Automáticamente abre http://localhost:3000
```

## 📝 Editar Contenido

### Información Básica
Buscar en los componentes y actualizar:

```javascript
// Números de contacto
WhatsApp: +54 9 263 456 6989

// Redes sociales
Instagram: @optica_veo_veo
Facebook: Óptica VEO VEO

// Ubicación y horario
Zona Este, Mendoza
24 horas con cita previa
```

### Agregar Productos al Catálogo

En `src/components/Catalog.jsx`:

```javascript
const catalogData = [
  {
    id: 13,
    name: 'Mi Nuevo Lente',
    category: 'lentes-receta', // lentes-sol, lentes-contacto, accesorios
    price: '$X,XXX',
    image: '👓', // emoji o URL
    description: 'Descripción del producto',
    brand: 'Mi Marca'
  },
  // ... más productos
]
```

### Cambiar Estilos

#### Colores
`tailwind.config.js`:
```js
colors: {
  olive: { 700: '#6F775A' }, // Verde principal
  ivory: '#F5F1E8',           // Fondo
  gold: '#B59A5C',            // Acentos
}
```

#### Tipografías
En `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=..." rel="stylesheet" />
```

#### Espaciados
`src/index.css` o `tailwind.config.js`

## 🚀 Publicar Cambios

```bash
# 1. Ver cambios
git status

# 2. Agregar archivos modificados
git add .

# 3. Hacer commit con mensaje descriptivo
git commit -m "Agregar nuevo producto al catálogo"

# 4. Subir a GitHub
git push origin main
```

Netlify automáticamente deployará los cambios ✨

## 🔍 Verificar Calidad

### Antes de publicar:

```bash
# Linting
npm run lint

# Formatting
npm run format

# Build local
npm run build

# Probar build
npm run preview
```

## 📱 Testing Responsivo

### En el navegador (Chrome DevTools):
1. Presionar F12
2. Click en dispositivo icon
3. Probar diferentes resoluciones

### Resoluciones clave:
- Mobile: 375px (iPhone SE)
- Tablet: 768px (iPad)
- Desktop: 1920px (Full HD)

## 🐛 Debugging

### Console Errors
```bash
# Abrir DevTools (F12)
# Ir a Console tab
# Ver errores en rojo
```

### Build Errors
```bash
# Ver logs locales
npm run build

# Usar modo verbose
npm run build -- --debug
```

### Network Issues
Devtools → Network tab → recargar página → buscar errores HTTP

## 📊 Analytics

### Google Analytics
Agregar en `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXX');
</script>
```

### Hotjar para heatmaps
Agregar script en `index.html`:
```html
<script>
    (function(h,o,t,j,a,r){
        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
        h._hjSettings={hjid:XXXXX,hjsv:6};
        // ... resto del código
    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

## 🎯 Optimizaciones Comunes

### Performance
- Lazy load imágenes
- Minificar CSS/JS (automático)
- Comprimir imágenes

### SEO
- Verificar meta tags
- Generar sitemap
- Setup Google Search Console
- Usar Schema.org data

### Seguridad
- HTTPS siempre (Netlify automático)
- Validar inputs en formularios
- CSP headers en netlify.toml

## 📚 Recursos Útiles

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)
- [Web Vitals](https://web.dev/vitals)

## 🆘 Problemas Comunes

### "npm install" falla
```bash
# Limpiar caché
npm cache clean --force

# Reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Cambios no se ven
```bash
# Hard refresh
Ctrl+Shift+R (Windows)
Cmd+Shift+R (Mac)

# Limpiar caché
npm run dev -- --force
```

### Build muy lento
```bash
# Analizar bundle
npm install -D @vitejs/plugin-visualize

# Ver qué ocupa espacio
npm run build -- --analyze
```

## 💡 Tips Pro

1. **Hot Module Replacement (HMR):**
   - Los cambios se reflejan al guardar
   - No necesitas refresque manual

2. **Git Workflow:**
   ```bash
   # Crear rama para features
   git checkout -b feature/nombre-feature
   
   # Cambios
   git add .
   git commit -m "Descripción"
   
   # Pull request en GitHub
   git push origin feature/nombre-feature
   ```

3. **Commit Messages:**
   - `feat: agregar nuevo componente`
   - `fix: corregir bug en catálogo`
   - `style: actualizar colores`
   - `docs: actualizar README`

## 📞 Contacto de Soporte

- WhatsApp: +54 9 263 456 6989
- Email: info@opticaveoveo.com
- Instagram: @optica_veo_veo

---

¡Bienvenido al equipo de Óptica VEO VEO! 🎉
