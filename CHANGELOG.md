# Changelog — Ecogrupo

Registro de las actualizaciones y mejoras realizadas
en la aplicación Ecogrupo.

## [1.6.0] - 2026-12-09

### Tipo de mantenimiento

Perfectivo.

### Nuevas funcionalidades

- Incorporación de notificaciones locales de reciclaje.
- Implementación de recordatorios semanales basados en el ciclo de hábito planteado en el dossier de investigación.
- Configuración voluntaria de las preferencias de notificaciones desde Perfil.
- Programación de recordatorios los sábados a las 10:00.
- Cancelación de recordatorios correspondientes a semanas completadas.
- Confirmaciones de reciclaje con los EcoPuntos obtenidos.
- Navegación directa hacia el mapa mediante los recordatorios.
- Incorporación de un botón para probar los recordatorios.
- Almacenamiento local de las preferencias del usuario.
- Configuración de permisos y canales de notificaciones de Android.

### Justificación ética

Las notificaciones buscan fomentar el hábito del reciclaje y no generar dependencia de la aplicación. Esta funcionalidad responde a uno de los principales problemas identificados durante la investigación de usuarios: la dificultad de incorporar el reciclaje dentro de la rutina debido al tiempo, la distancia y el transporte.

Los recordatorios utilizan mensajes informativos y motivadores que facilitan el acceso a los puntos de acopio mediante el mapa, evitando generar culpa, ansiedad, falsa urgencia o presión sobre el usuario.

Las notificaciones se encuentran desactivadas inicialmente y pueden activarse o desactivarse de manera voluntaria. Se establece un máximo de un recordatorio automático por semana, con un horizonte de programación de cuatro semanas, que se renueva cuando el usuario vuelve a utilizar la aplicación.

### Pruebas realizadas

- Verificación de TypeScript mediante `npx tsc --noEmit`, sin errores.
- Verificación mediante `git diff --check`, sin errores.
- Comprobación del límite de 250 líneas por archivo intervenido.
- Verificación de la interfaz de configuración de notificaciones.
- Validación funcional mediante una APK independiente instalada en Android.
- Activación y desactivación de notificaciones.
- Solicitud de permisos del sistema.
- Recepción de notificaciones con la aplicación en segundo plano.
- Navegación hacia el mapa al seleccionar un recordatorio.
- Confirmación de reciclaje utilizando los puntos obtenidos.
- Persistencia de las preferencias de notificaciones.

### Incidencias durante el desarrollo

Durante las pruebas iniciales se identificó un error nativo relacionado con la creación de canales de notificaciones en Expo Go.

También se presentaron dificultades durante la compilación local mediante Gradle, posiblemente relacionadas con los archivos auxiliares generados por macOS en el sistema de archivos ExFAT.

Para validar la funcionalidad se generó una APK independiente mediante Expo EAS Build, con la cual se realizaron satisfactoriamente las pruebas funcionales en Android.

### Alcances y limitaciones

Las notificaciones son locales y no requieren un servidor externo ni Firebase.

La entrega de las notificaciones depende de los permisos y las restricciones del sistema operativo. La recepción del recordatorio automático en su horario semanal real queda pendiente de validación prolongada.

### Justificación del versionado

Se incrementó la versión MINOR de 1.5.4 a 1.6.0 debido a la incorporación de una nueva funcionalidad compatible con las versiones anteriores.

Esta actualización permite completar el disparador externo del ciclo de hábito planteado desde la etapa de investigación y diseño de interacción.

### Build

- Versión: 1.6.0.
- VersionCode: 14.
- Plataforma: Android.
- Expo SDK: 57.0.0.
- Formato: AAB.
- Perfil: Production.
- Distribución: Store.
- Estado: Compilación exitosa.
- Fecha de compilación: 9 de diciembre de 2026.
- Commit: `4539eaea67e287e90f54f7b9a213b6593bb1a9d9`.
- ID del build: `cd4eeade-fb8a-4822-8023-0e5fd81c571b`.
- Fingerprint: `b19e3fbc23e903bf50eb6aeece3497102c048ad2`.
- [Detalles del build en Expo](https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/cd4eeade-fb8a-4822-8023-0e5fd81c571b).
- [Descargar AAB](https://expo.dev/artifacts/eas/Xlc634kGg2K6RWy0GJN28HftEBEBYOHK72IewPah694.aab).

## [1.5.4] - 2026-12-09

### Tipo de mantenimiento

Perfectivo.

### Issue

[#73 — Contraste de color](https://github.com/xiomaraugarte/Ecogrupo/issues/73)

### Mejoras

- Mejora del contraste de los textos secundarios y placeholders en modo claro.
- Ajuste del color del trofeo de la tarjeta del objetivo semanal.
- Mejora del contraste entre la pista y el relleno de la barra de progreso en modo claro y oscuro.
- Mejora de la visibilidad de los bordes de formularios y tarjetas.
- Incorporación del token `onboardingInactive` para los indicadores inactivos del onboarding.
- Conservación de los colores de las semanas completadas e incompletas de la racha, debido a que cumplen con el contraste requerido sobre sus fondos.
- Centralización de los cambios de color en `colors.ts`.
- Conservación de la identidad visual y las funcionalidades existentes.

### Validación de contraste

Se calcularon las relaciones de contraste siguiendo la fórmula de luminancia relativa de WCAG 2.2, considerando un mínimo de 4,5:1 para textos normales y 3:1 para elementos gráficos funcionales.

**Modo claro:**

- Texto secundario sobre el fondo principal: 5,07:1.
- Texto secundario sobre fondo blanco: 5,57:1.
- Trofeo del ranking: 3,88:1.
- Relleno de la barra de progreso sobre su pista: 3,68:1.
- Bordes de formularios sobre fondo blanco: 4,47:1.
- Indicadores inactivos del onboarding: 3,50:1.

**Modo oscuro:**

- Pista de la barra de progreso sobre la tarjeta: 3,17:1.
- Relleno de la barra de progreso sobre su pista: 3,12:1.
- Bordes sobre tarjetas: 4,07:1.

### Pruebas realizadas

- Verificación de TypeScript mediante `npx tsc --noEmit`, sin errores.
- Verificación mediante `git diff --check`, sin errores.
- Comprobación del límite de 250 líneas por archivo.
- Validación visual y funcional en el emulador de Android Studio.
- 6 pruebas satisfactorias en modo claro.
- 4 pruebas satisfactorias en modo oscuro.
- 6 pruebas generales satisfactorias.
- Total: 16 de 16 pruebas satisfactorias.
- Verificación de las funcionalidades de Inicio, Perfil, Tienda, Carrito, Mapa y registro de reciclaje.
- Verificación del cambio entre modo claro y oscuro.

### Archivos modificados

- `src/constants/colors.ts`
- `src/app/Onboarding.tsx`

### Justificación del versionado

Se incrementó la versión PATCH de 1.5.3 a 1.5.4 debido a las correcciones de contraste realizadas sobre la interfaz existente, mejorando la accesibilidad y la legibilidad de los elementos visuales sin incorporar nuevas funcionalidades ni introducir cambios incompatibles con las versiones anteriores.

### Alcances y limitaciones

Las relaciones de contraste calculadas corresponden a las combinaciones de colores evaluadas. Las pruebas realizadas no constituyen una certificación integral de conformidad con WCAG 2.2.

### Build

- Versión: 1.5.4
- VersionCode: 12
- Plataforma: Android
- Formato: AAB
- Perfil: Production
- Estado: Succeeded
- Commit: `de204c5`
- Fecha de compilación: 09/12/2026

[Ver build en Expo](https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/c1f9de0b-e668-4748-aa7f-95e7f4b7487b)

[Descargar AAB](https://expo.dev/artifacts/eas/0kTmYWOnE3CwuUpZIgcazHrRjEnrImV4ElFxIo5v3wY.aab)

## [1.5.3] — PATCH

**Fecha:** 09/12/2026

**Tipo de mantenimiento:** Perfectivo.

**Issue:** [#69 — Accesibilidad](https://github.com/xiomaraugarte/Ecogrupo/issues/69)

### Mejoras

- Traducción de los nombres de las pestañas de navegación al español.
- Incorporación de etiquetas de accesibilidad mediante `accessibilityLabel`.
- Identificación de elementos interactivos mediante `accessibilityRole`.
- Ampliación de las áreas táctiles de los botones para alcanzar dimensiones mínimas de 48 × 48 dp.
- Incorporación de un indicador visual debajo de la pestaña activa, permitiendo identificarla sin depender únicamente del color.
- Mejora de las etiquetas de accesibilidad de los formularios y modales.
- Incorporación de etiquetas dinámicas para identificar los productos al añadir, reducir o eliminar unidades.
- Mejoras de accesibilidad en Inicio, Tienda, Perfil, Mapa, Carrito y Hogar sostenible.
- Incorporación de `accessibilityLiveRegion` en las pantallas de éxito y error.
- Ampliación del tiempo de visualización de las pantallas de éxito de reciclaje y racha.
- Conservación de las funcionalidades implementadas en las versiones anteriores.
- Compatibilidad con el modo claro y oscuro.

### Pruebas realizadas

- Verificación de TypeScript mediante `npx tsc --noEmit`, sin errores.
- Verificación mediante `git diff --check`, sin errores.
- Revisión del código de los 34 archivos modificados.
- Comprobación del límite de 250 líneas por archivo TypeScript y TSX dentro del directorio `src`.
- Pruebas funcionales y visuales en el emulador de Android Studio.
- Pruebas de navegación utilizando TalkBack.
- Verificación de la lectura de botones y textos informativos.
- Comprobación del flujo de registro de reciclaje utilizando TalkBack.
- Verificación de la compatibilidad con el modo claro y oscuro.

### Justificación del versionado

Se incrementó la versión PATCH de 1.5.2 a 1.5.3 debido a las mejoras de accesibilidad realizadas sobre las funcionalidades existentes. Estas modificaciones permiten que la aplicación sea más fácil de utilizar mediante lectores de pantalla y controles táctiles, sin incorporar nuevas funcionalidades principales ni introducir cambios incompatibles con la versión anterior.

### Alcances y limitaciones

Las pruebas de accesibilidad se realizaron mediante TalkBack en el emulador de Android Studio. Las mejoras de contraste de color se abordarán de forma independiente en el issue #73.

### Build

- Versión: 1.5.3
- VersionCode: 11
- Plataforma: Android
- Formato: AAB
- Perfil: Production
- Estado: Succeeded
- Commit: `48d4082`
- Fecha de compilación: 09/12/2026

[Ver build en Expo](https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/37b57e2b-6e87-4b15-aa2a-7dc900afa26f)

[Descargar AAB](https://expo.dev/artifacts/eas/NQbY7iJFfCiUy5Q7t9tze3Yr_KdkJskhNbzvQI05tks.aab)

## [1.5.2] — PATCH

**Fecha:** 08/12/2026

**Tipo de mantenimiento:** Correctivo.

**Issue:** [#72 — Botones sin funcionalidad](https://github.com/xiomaraugarte/Ecogrupo/issues/72)

### Correcciones

- Eliminación de la navegación hacia la pantalla de error al presionar las tarjetas de impacto ambiental personal y grupal.
- Conversión de las tarjetas de impacto ambiental en elementos informativos no interactivos.
- Implementación de la navegación del botón Ver tienda hacia la pantalla de Tienda.
- Implementación del modal Añadir amigos en Perfil.
- Validación de nombres vacíos y prevención del registro de amigos duplicados.
- Almacenamiento persistente de los amigos mediante AsyncStorage.
- Corrección de la sincronización del estado de amigos, permitiendo actualizar el contador y el ranking inmediatamente, sin necesidad de reiniciar la aplicación.
- Conservación de los puntos y las rachas de reciclaje registrados en la versión anterior.
- Conservación de la compatibilidad con el modo claro y oscuro.

### Pruebas realizadas

- 17 comprobaciones funcionales iniciales en Android, de las cuales 15 fueron satisfactorias.
- Identificación de dos problemas relacionados con la actualización inmediata del contador de amigos y del ranking.
- Corrección de los problemas identificados durante la revisión del Pull Request.
- 6 comprobaciones funcionales posteriores a la corrección, todas satisfactorias.
- Validación de la persistencia de amigos al cerrar y volver a abrir la aplicación.
- Verificación de la conservación de puntos y rachas.
- Pruebas funcionales en modo claro y oscuro.

### Alcances y limitaciones

El registro de amigos funciona mediante almacenamiento local. La aplicación todavía no cuenta con un servidor que permita conectar cuentas de usuarios reales o consultar las rachas de otros usuarios.

### Justificación del versionado

Se incrementó la versión PATCH de 1.5.1 a 1.5.2 debido a la corrección de funcionalidades existentes que no respondían correctamente a las interacciones del usuario. Estos cambios permiten que los botones cumplan con su propósito original, sin introducir modificaciones incompatibles con la versión anterior.

### Build

- Versión: 1.5.2
- VersionCode: 10
- Plataforma: Android
- Formato: AAB
- Perfil: Production
- Estado: Succeeded
- Commit: `0ca527c`
- Fecha de compilación: 08/12/2026

[Ver build en Expo](https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/6c261443-ed61-4e85-a702-20dfbb871897)

[Descargar AAB](https://expo.dev/artifacts/eas/v9PLMaPkn22GqNbk_RMFHcXqtEYqMTByTxylOitohvI.aab)

## [1.5.1] — PATCH

### Correcciones y mejoras

- Corrección del sistema de registro de reciclaje mediante la validación de códigos y el almacenamiento local de los registros.
- Incorporación de una validación que impide registrar códigos duplicados.
- Corrección del cálculo de puntos y semanas de racha a partir de los registros realizados por el usuario.
- Centralización de los datos de reciclaje mediante `RecyclingContext`, garantizando la sincronización de los puntos entre Inicio, Perfil y Tienda.
- Persistencia del historial de reciclaje y canjes mediante AsyncStorage.
- Eliminación de valores ficticios de puntos, semanas de racha, amigos y posiciones del ranking.
- Actualización dinámica del calendario semanal de reciclaje.
- Corrección de las pantallas de éxito para mostrar los puntos y las semanas de racha realmente obtenidos.
- Corrección del indicador de progreso semanal en Inicio.
- Visualización del saldo disponible en la Tienda y Hogar sostenible.
- Validación del saldo antes de confirmar un canje.
- Descuento de los puntos correspondientes a los productos seleccionados, evitando descuentos duplicados.
- Corrección del resumen de compra para mostrar los productos realmente seleccionados.
- Conservación de la compatibilidad con el modo claro y oscuro.

### Validación de códigos

Se implementó una validación local mediante el formato `ECO-25-ABC123`, donde:

- `ECO` identifica el código de reciclaje.
- `25` representa la cantidad de puntos obtenidos.
- `ABC123` corresponde al identificador único del registro.

Los códigos con formatos incorrectos o identificadores previamente registrados son rechazados.

La racha se calcula por semanas consecutivas, de lunes a domingo. Registrar varios reciclajes durante una misma semana incrementa los puntos, pero no incrementa nuevamente la racha.

### Pruebas realizadas

- 42 comprobaciones funcionales en Android.
- 10 comprobaciones automatizadas de la lógica de reciclaje.
- Verificación de TypeScript sin errores.
- Comprobación de persistencia de puntos y registros.
- Validación de códigos incorrectos y duplicados.
- Comprobación de rachas consecutivas, pérdida de racha por inactividad y transición entre años.
- Verificación de la sincronización del saldo entre Inicio, Perfil y Tienda.
- Pruebas de canjes con saldo suficiente e insuficiente.
- Verificación de que las compras de productos sin costo en puntos no afectan el saldo.
- Comprobación de que todos los archivos TypeScript y TSX del directorio `src` tienen menos de 250 líneas.
- Pruebas visuales y funcionales en modo claro y oscuro.

### Alcances y limitaciones

La validación de códigos y las compras funcionan mediante una simulación local, debido a que la aplicación todavía no cuenta con una conexión a máquinas recicladoras, un servidor de usuarios ni un sistema de pagos real.

Los registros de reciclaje y el saldo de puntos se almacenan localmente mediante AsyncStorage. El resumen del último pedido se conserva durante la sesión actual.

### Issue

[#71 — Registrar reciclaje suma puntos y racha reales](https://github.com/xiomaraugarte/Ecogrupo/issues/71)

### Justificación

Se incrementó la versión PATCH debido a la corrección de funcionalidades existentes relacionadas con el registro de reciclaje, la acumulación de puntos, el cálculo de rachas y el canje de productos. Estas correcciones permiten que las funcionalidades operen de acuerdo con su propósito original, reemplazando los valores ficticios por datos generados a partir de las interacciones del usuario, sin introducir cambios incompatibles con la versión anterior.

### Build

- Versión: 1.5.1
- VersionCode: 9
- Plataforma: Android
- Formato: AAB
- Perfil: Production
- Commit: 5ec70be

https://expo.dev/accounts/estefania2005/projects/Ecogrupo/builds/22a10a55-de09-436c-8773-de83636f3a0f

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