# RadioGuía Pro — Guía de Radioimagenología para iPhone (PWA)

Aplicación web progresiva (PWA) optimizada para **iPhone / iOS**, diseñada para técnicos y profesionales de radiología e imagenología. Funciona **100% sin internet** tras instalarla en la pantalla de inicio desde Safari.

## Funciones principales

- **Guía de Posicionamiento y Angulación:** 20 proyecciones esenciales en 7 regiones anatómicas (Tórax, Abdomen, Columna, Extremidad Superior, Extremidad Inferior, Pelvis/Cadera y Cráneo/Cara) con diagramas SVG interactivos que muestran tubo, ángulo exacto del Rayo Central (RC), receptor y DFI.
- **Qué se debe apreciar (Criterios de Calidad):** Lista detallada de anatomía visible, verificación de posicionamiento, nitidez/exposición y tabla de errores frecuentes con su corrección.
- **Apartado de Equipos con Recálculo Automático de kVp y mAs:**
  - **Mi Equipo Personal:** **Shimadzu MobileArt Plus** precalibrado con referencia real (Tórax frontal en paciente obeso = `63 kVp · 4.4 mAs`, `EI ~103`).
  - **Equipos más usados:** Shimadzu RADspeed Pro, Siemens Ysio Max / Multix Impact, Siemens Mobilett Elara Max, GE Definium 656 HD, GE AMX Navigate, Philips DigitalDiagnost C90, Carestream DRX-Evolution, Fujifilm FDR Smart X y sistema CR convencional.
  - **Calibración fina y perfiles propios:** Ajusta `±kVp` y `% mAs` o agrega equipos personalizados guardados en tu iPhone.
- **Calculadora Radiológica de Bolsillo:** Regla del 15% de kVp, Ley del Cuadrado Inverso (DFI/SID), Conversor de Rejilla (Bucky) y relación `mA × ms = mAs`.

---

## Instalación en iPhone por Sideload (`.ipa`)

Cada actualización compila automáticamente el archivo nativo **`RadioGuiaPro.ipa`** mediante GitHub Actions (Xcode en macOS) y lo publica en **Releases**:

1. Descarga **`RadioGuiaPro.ipa`** desde [Releases → latest-ipa](https://github.com/cdanieldbt-lab/radioguia-pro/releases/tag/latest-ipa).
2. Conecta tu iPhone al computador y abre **Sideloadly**, **AltStore** o **SideStore**.
3. Arrastra **`RadioGuiaPro.ipa`** e instálalo con tu Apple ID.
4. En tu iPhone ve a **Ajustes → General → VPN y gestión de dispositivos** y confía en tu perfil de desarrollador.

---

## Instalación rápida vía Safari (PWA)

### Paso 1: Subir el proyecto a tu cuenta de GitHub
1. Crea un repositorio nuevo en [github.com/new](https://github.com/new) (por ejemplo, `radioguia-pro`, público).
2. En la carpeta de este proyecto, ejecuta en terminal:
   ```bash
   git init
   git add .
   git commit -m "Versión inicial de RadioGuía Pro"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/radioguia-pro.git
   git push -u origin main
   ```

### Paso 2: Activar GitHub Pages
1. Entra a tu repositorio en GitHub → **Settings** → **Pages**.
2. En **Build and deployment → Source**, selecciona **GitHub Actions**.
3. El flujo `.github/workflows/deploy.yml` compilará y publicará automáticamente tu app en:
   `https://TU_USUARIO.github.io/radioguia-pro/`

### Paso 3: Instalar en tu iPhone (sin App Store ni Mac)
1. Abre `https://TU_USUARIO.github.io/radioguia-pro/` en **Safari** desde tu iPhone.
2. Toca el botón **Compartir** (ícono de cuadrado con flecha hacia arriba).
3. Selecciona **“Agregar a pantalla de inicio”** → **Agregar**.
4. ¡Listo! Ya tienes **RadioGuía Pro** como app a pantalla completa en tu iPhone y con soporte **offline** dentro de la sala de rayos X.

---

## Desarrollo local

```bash
npm install
npm run dev
npm run build
```
