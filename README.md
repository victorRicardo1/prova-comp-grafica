# Galeria de Superfícies — Futurista (Three.js)

## Requisitos atendidos
- 2 viewports: esquerda = perspectiva, direita = ortográfica.
- Model/View/Projection overlay.
- Transformações interativas + demonstração de ordem.
- Iluminação (direcional, pontual, ambiente).
- Materiais Phong / Flat.
- Textura difusa (procedural) + ON/OFF.
- Superfícies paramétricas: Torus, Lathe (revolução).
- Sólido por extrusão ao longo de curva.
- Editor de curvas: Bézier e B-Spline (arraste pontos).
- Animação com delta time: esfera segue curva.
- Controles: mouse + WASD, UI toggles.
- FPS counter.
- Otimização: frustum culling toggle (manual) e instancing example.

## Como rodar
1. `npm install`
2. `npm run dev`
3. Abra `http://localhost:5173`

## Teclas
- `1` Torus, `2` Lathe
- `T` textura on/off
- `F` shading flat/phong
- `W` wireframe
- `C` culling front/double
- `O` toggle frustum culling test
- `B` / `S` switches curve modes (ou use botões HUD)
- WASD + Q/E para mover o objeto selecionado

