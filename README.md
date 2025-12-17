# ✌️ Piedra, Papel o Tijera - React Native

Una recreación moderna y divertida del clásico juego de manos, desarrollada con **React Native** y **Expo**. Este proyecto demuestra el manejo de lógica de juego en tiempo real, estados dinámicos y temporizadores para animaciones.

## 📱 Características Principales

* **Jugabilidad Interactiva:** Lógica completa de juego (Usuario vs CPU) con detección automática de ganador.
* **Animación de CPU:** Efecto de "barajado" visual (`setInterval`) antes de que la máquina elija su jugada, añadiendo suspenso.
* **Marcador en Vivo:** Sistema de puntaje persistente durante la sesión (P1 vs CPU).
* **Feedback Visual:** Cambios de color en los textos según el resultado (Verde=Ganar, Rojo=Perder, Naranja=Empate) y resaltado de selección.
* **Tipografía Personalizada:** Integración de fuentes de Google (`Permanent Marker`) para un estilo "sketch" o callejero.

## 🛠 Tecnologías Utilizadas

* **Core:** React Native, Expo SDK.
* **Lenguaje:** TypeScript (Tipado estático en props y estados).
* **Fuentes:** @expo-google-fonts/permanent-marker.
* **Manejo de Estado:** React Hooks (`useState`).
* **Lógica Asíncrona:** Manejo de `setInterval` y `setTimeout` para la secuencia de juego.

## 🚀 Instalación y Uso


## 📂 Estructura del Código

El núcleo del juego se basa en una función lógica pura:

```typescript
function getResultado(usuario, maquina) {
  // Lógica de comparación para determinar Ganador/Perdedor/Empate
}