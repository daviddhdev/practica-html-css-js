# Ejercicio: Login de Streamflix

Bienvenida a tu primer ejercicio. Vas a construir una página de login
inspirada en Netflix, paso a paso.

---

## Estructura del proyecto

```
practica-html-css/
├── index.html        ← La estructura de la página (ya está hecha)
├── css/
│   └── styles.css    ← Aquí escribirás tú el CSS (ya hay una parte empezada)
├── js/
│   └── main.js       ← Aquí escribirás tú el JavaScript (arreglar errores y terminar la lógica)
└── README.md         ← Este archivo
```

---

## Cómo abrirlo

Abre el archivo `index.html` directamente en tu navegador.
No necesitas ningún servidor ni instalar nada.

---

## Pasos del ejercicio

### Paso 1 — Examina el HTML

Abre `index.html` y léelo entero antes de tocar nada.
Fíjate en:
- Las clases (atributo `class`) de cada elemento
- Cómo está organizada la estructura: header, main, form...
- Los `id` que tienen algunos elementos (los usarás en JS)

### Paso 2 — Escribe el CSS

Abre `css/styles.css` y dale estilos a la página.

Debería quedar algo así:

![resultado](https://i.imgur.com/MxHCF1J.png)

**Objetivo visual**: que se parezca a la pantalla de login de Netflix.
- Fondo oscuro con imagen
- Caja semitransparente centrada
- Inputs con fondo gris oscuro
- Botón rojo

Recursos útiles:
- https://javascript.info/styles-and-classes (cómo funciona CSS en general)
- https://developer.mozilla.org/es/docs/Web/CSS (referencia de propiedades)
- https://flexboxfroggy.com/#es (para practicar Flexbox de forma divertida)

### Paso 3 — Escribe el JavaScript

Abre `js/main.js` y añade la lógica del formulario.

**Qué debe hacer:**
1. Cuando el usuario pulse "Iniciar sesión", leer lo que hay en los inputs
2. Si algún campo está vacío → mostrar un mensaje de error en el `<p id="errorMessage">`
3. Si las credenciales son incorrectas → mostrar otro mensaje de error
4. Si todo es correcto → ocultar el formulario y mostrar un mensaje de bienvenida

**Credenciales de prueba** (las que deben funcionar):
- Email: `usuario@streamflix.com`
- Contraseña: `1234`

Recursos útiles:
- https://javascript.info/events (eventos en JS)
- https://javascript.info/dom-nodes (qué es el DOM)
- https://developer.mozilla.org/es/docs/Web/API/Document/getElementById

---

## Pistas

- Para seleccionar un elemento por su id: `document.getElementById("miId")`
- Para leer el valor de un input: `miInput.value`
- Para cambiar el texto de un elemento: `miElemento.textContent = "nuevo texto"`
- Para escuchar el submit del formulario: `formulario.addEventListener("submit", función)`
- Para que el formulario no recargue la página: `evento.preventDefault()`

---

## Bonus (si terminas antes)

- Añade un icono de ojo para mostrar/ocultar la contraseña
- Haz que el botón muestre un spinner mientras "carga" (puedes usar `setTimeout`)
- Añade una animación suave a la caja de login al cargar la página
- Como ya has visto como funcionan las apis, si te atreves intentando implementar esta api: https://www.tvmaze.com/api para mostrar películas cuando el usuario se loguee. No necesita registro ni API key. Pista: fetch("https://api.tvmaze.com/search/shows?q=action")

---

¡Suerte!
