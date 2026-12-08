# Changelog — Ecogrupo

Registro de las actualizaciones y mejoras realizadas
en la aplicación Ecogrupo.

## [1.5.0] — MINOR

### Nuevas funcionalidades

- Implementación de un onboarding de tres pantallas para orientar a los nuevos usuarios.
- Explicación del proceso de reciclaje, registro de códigos, acumulación y canje de puntos.
- Incorporación de botones de navegación entre las pantallas.
- Incorporación de la opción de saltar el onboarding en cualquier momento.
- Almacenamiento local del estado del onboarding mediante AsyncStorage, permitiendo que se muestre únicamente durante la primera apertura de la aplicación.

### Correcciones y mejoras

- Adaptación del onboarding al sistema de modo claro y oscuro mediante `useAppTheme`.
- Unificación de los colores de los botones con el sistema de diseño existente.
- Integración del onboarding con la pantalla de inicio de sesión.
- Actualización de dependencias compatibles con el SDK de Expo.
- Conservación de las funcionalidades existentes.

### Pruebas realizadas

- Verificación de TypeScript sin errores.
- Comprobación de compatibilidad de las dependencias.
- Pruebas de navegación entre las tres pantallas.
- Verificación del funcionamiento del botón Saltar.
- Comprobación del almacenamiento local del estado del onboarding.
- Verificación de que el onboarding no vuelve a mostrarse después de completarlo o saltarlo.
- Pruebas visuales en modo claro y oscuro en Android.
- Verificación del cambio automático de tema.
- Comprobación del funcionamiento de las funcionalidades anteriores.

### Issue

[#68 — Onboarding](https://github.com/xiomaraugarte/Ecogrupo/issues/68)

### Justificación

Se incrementó la versión MINOR debido a la incorporación de una nueva funcionalidad que permite orientar al usuario durante su primera interacción con Ecogrupo, facilitando la comprensión del proceso de reciclaje y del sistema de puntos, sin afectar la compatibilidad con las funcionalidades existentes.

### Build

- Versión: 1.5.0
- VersionCode: 8
- Plataforma: Android
- Formato: AAB
- Perfil: Production
- Commit: 68fb0db

https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/8f5c5553-0ff5-4743-953d-4700f5f49fe7

## [1.4.0] — MINOR

### Nuevas funcionalidades

- Implementación del modo oscuro en Ecogrupo.
- Adaptación automática de la interfaz al tema del dispositivo mediante `useColorScheme`.
- Cambio entre modo claro y oscuro sin necesidad de reiniciar la aplicación.

### Correcciones y mejoras

- Creación de paletas de colores para ambos modos.
- Centralización de los colores de la interfaz.
- Implementación del hook reutilizable `useAppTheme`.
- Eliminación de colores escritos directamente en los componentes.
- Unificación del color de fondo de Inicio con las demás pantallas.
- Adaptación de tarjetas, botones, formularios, iconos, modales y pantallas de confirmación.
- Adaptación de la imagen del mapa para reducir su brillo en modo oscuro.
- Separación de los estilos del modal de edición de perfil.
- Conservación de las funcionalidades y estructura visual de la aplicación.

### Pruebas realizadas

- Verificación de TypeScript sin errores.
- Revisión de colores escritos directamente en los componentes.
- Pruebas visuales en modo claro y oscuro en Android.
- Verificación del cambio automático de tema.
- Comprobación del límite de 250 líneas por archivo.

### Issue

[#67 — Dark Mode](https://github.com/xiomaraugarte/Ecogrupo/issues/67)

### Justificación

Se incrementó la versión MINOR debido a la incorporación de una nueva funcionalidad que permite adaptar automáticamente la interfaz de Ecogrupo al tema del dispositivo, mejorando la experiencia del usuario durante el uso nocturno y manteniendo la compatibilidad con las funcionalidades existentes.

### Build

- Versión: 1.4.0
- VersionCode: 7
- Plataforma: Android
- Formato: AAB
- Perfil: Production
- Commit: 931ee77

https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/f5a5317c-0c04-4c63-b48b-a856d68b3233

## [1.3.0] — MINOR

### Nuevas funcionalidades

- Implementación de la edición del perfil de usuario.
- Modificación del nombre y apellido.
- Selección de fotografía desde la galería.
- Almacenamiento local de los datos del perfil.
- Actualización automática del nombre y fotografía
  en Home y Profile.
- Actualización de la fotografía en el ranking.

### Correcciones

- Corrección del botón Registrar en ProfileStreakCard.
- Recuperación del modal de registro de reciclaje
  y su pantalla de éxito desde el perfil.

### Justificación

Se incrementó la versión MINOR debido a la
incorporación de una nueva funcionalidad que permite
personalizar el perfil del usuario, manteniendo
la compatibilidad con las funcionalidades existentes.

### Build

https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/1d91f08e-acee-4d2c-a4dd-ed154ce7dbf4

## [1.2.1] — PATCH

### Correcciones y mejoras

- Actualización de la fotografía de perfil en Home.
- Unificación de los colores de los botones.
- Reducción y simplificación de los textos de los botones.
- Estandarización de tamaños y pesos tipográficos.
- Mejora de la consistencia visual de la interfaz.
- Conservación de las funcionalidades existentes.

### Justificación

Se incrementó el número PATCH debido a las correcciones
visuales y mejoras de usabilidad realizadas, sin modificar
las funcionalidades existentes de la aplicación.

### Build

https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/703eaae2-44a2-4154-8638-a949f0984f22

## [1.2.0] — MINOR

### Cambios

- Actualizaciones en el registro de usuarios.

### Justificación

Actualización menor relacionada con los cambios en el
registro de usuarios.

### Build

No disponible en el historial de Expo consultado.

## [1.1.0] — MINOR

### Nuevas funcionalidades y mejoras

- Implementación de un carrito de compras compartido.
- Visualización de los productos seleccionados.
- Sincronización de cantidades, precios y puntos.
- Validación del carrito vacío.
- Navegación directa desde Home hacia el ranking.
- Mejoras en el resumen de compras.

### Justificación

Se incrementó la versión MINOR debido a la incorporación
de nuevas funcionalidades compatibles con la versión
anterior.

### Build

https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/d2e1c1b9-3d4e-416f-9643-edd7d389f167

## [1.0.0] — Versión inicial

- Primera versión funcional de Ecogrupo.
- Generación del APK para dispositivos Android.

### Build

https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/4de1c555-65d0-42e6-8cb4-64997e955000
