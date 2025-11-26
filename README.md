# 📱 Mercabaq App — React Native

Mercabaq App es una aplicación móvil construida con **React Native 0.76**, diseñada para ofrecer una experiencia moderna, rápida y eficiente para usuarios móviles.  
El proyecto está desarrollado con una arquitectura modular, navegación avanzada, persistencia global, integración con APIs externas y soporte completo para **Android** y **iOS**.

---

## 🚀 Tecnologías principales

- **React Native 0.76**
- **React 18**
- **TypeScript 5**
- **Redux + Redux Persist**
- **Redux-Saga**
- **React Navigation** (stack, drawer, bottom tabs)
- **Axios**
- **React Native Paper**
- **Reanimated 3 + Gesture Handler**
- **Async Storage**
- **SVG Transformer**
- **Jest** (testing)

---

## 📦 Scripts disponibles

```bash
npm run start       # Inicia el bundler de Metro
npm run android     # Ejecuta la app en Android
npm run ios         # Ejecuta la app en iOS
npm run test        # Ejecuta las pruebas
npm run lint        # Corre el linter (ESLint)
```

---

## 📁 Estructura del proyecto

```bash
├── __tests__                 # Pruebas unitarias
│   └── App.test.tsx
├── android                   # Proyecto nativo Android
├── ios                       # Proyecto nativo iOS
├── src
│   ├── assets                # Imágenes, íconos, SVG, fuentes
│   ├── components            # Componentes reutilizables
│   ├── containers            # Contenedores, layouts y wrappers
│   ├── core                  # API, config, constantes, helpers
│   ├── hooks                 # Custom hooks
│   └── screens               # Pantallas principales
├── App.tsx                   # Entry principal de la app
├── index.js                  # Registro del App
├── babel.config.js           # Config Babel
├── metro.config.js           # Config Metro bundler
├── react-native.config.js    # Config CLI RN
├── jest.config.js            # Config Jest
├── tsconfig.json             # Configuración TypeScript
├── package.json
└── README.md
```

---

## 🔧 Instalación y configuración

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/jmnzf/mercabaq-app.git
cd mercabaq-app
```

### 2️⃣ Instalar dependencias

```bash
npm install
# o
yarn install
```

### 3️⃣ Instalación nativa

#### iOS:

```bash
cd ios
pod install
cd ..
```

#### Android:
No requiere pasos adicionales (solo tener Android Studio configurado).

---

## ▶️ Ejecutar la aplicación

### Android

```bash
npm run android
```

### iOS

```bash
npm run ios
```

---

## 🧩 Arquitectura general

El proyecto utiliza una arquitectura modular que separa UI, lógica de negocio y configuración:

- **screens/** → Vistas principales  
- **components/** → Componentes desacoplados y reutilizables  
- **core/** → API, controladores, constantes, helpers y lógica base  
- **hooks/** → Hooks personalizados  
- **containers/** → Layouts y lógica de presentación  
- **assets/** → Imágenes, íconos y recursos  

---

## 🛠️ Calidad y herramientas

- **ESLint + Prettier**  
- **Jest** para pruebas  
- **Redux-Saga** para manejo de side-effects  
- Tipado estricto con **TypeScript**

---

## 📌 Roadmap / TODO

- [ ] Implementar autenticación real con API
- [ ] Añadir sistema de notificaciones push
- [ ] Mejorar arquitectura de navegación
- [ ] Crear documentación interna de componentes
- [ ] Agregar CI/CD para builds automáticos

---

## 🤝 Contribuir

1. Crear rama desde `main`  
2. Realizar cambios  
3. Crear Pull Request  
4. Pasar revisión  
5. Merge a main  

---

## 📄 Licencia

**Desarrollado por:** Webtic Dev SAS  
**Propietario del proyecto:** Alcaldía de Barranquilla  

Este software es propietario y su uso o distribución está restringido según los términos acordados con la Alcaldía de Barranquilla.
