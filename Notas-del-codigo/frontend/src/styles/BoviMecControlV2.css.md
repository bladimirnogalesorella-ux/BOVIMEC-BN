# frontend/src/styles/BoviMecControlV2.css

Reglas de presentación de la interfaz.

[Abrir el archivo del proyecto](../../../../frontend/src/styles/BoviMecControlV2.css)

269 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` /* ` | Comentario o separador visual del código. |
| 3 | ` BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 4 | ` Diseño de navegación y control por lote. ` | Comentario que describe ` Diseño de navegación y control por lote. `. |
| 6 | ` No reemplaza componentes React. ` | Comentario que describe ` No reemplaza componentes React. `. |
| 7 | ` No modifica datos ni operaciones GraphQL. ` | Comentario que describe ` No modifica datos ni operaciones GraphQL. `. |
| 8 | ` */ ` | Comentario o separador visual del código. |
| 10 | ` /* ========================================== ` | Comentario o separador visual del código. |
| 11 | ` ENCABEZADO DEL LOTE ` | Comentario que describe ` ENCABEZADO DEL LOTE `. |
| 12 | ` ========================================== */ ` | Comentario o separador visual del código. |
| 14 | ` header.sticky:has(a[aria-label="Volver al inicio"]) { ` | Abre el bloque de estilos del selector ` header.sticky:has(a[aria-label="Volver al inicio"]) `. |
| 15 | ` min-height: 88px; ` | Configura la propiedad CSS ` min-height ` con ` 88px `. |
| 16 | ` padding: 18px 24px; ` | Configura el espacio interior con ` 18px 24px `. |
| 17 | ` background: #ffffff; ` | Configura el fondo con ` #ffffff `. |
| 18 | ` border-bottom: 1px solid #e5e7eb; ` | Configura la propiedad CSS ` border-bottom ` con ` 1px solid #e5e7eb `. |
| 19 | ` box-shadow: none; ` | Configura la propiedad CSS ` box-shadow ` con ` none `. |
| 20 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 22 | ` header.sticky:has(a[aria-label="Volver al inicio"]) h1 { ` | Abre el bloque de estilos del selector ` header.sticky:has(a[aria-label="Volver al inicio"]) h1 `. |
| 23 | ` color: #23252a; ` | Configura el color del texto con ` #23252a `. |
| 24 | ` font-size: 23px; ` | Configura el tamaño del texto con ` 23px `. |
| 25 | ` font-weight: 750; ` | Configura el grosor del texto con ` 750 `. |
| 26 | ` letter-spacing: -0.5px; ` | Configura la propiedad CSS ` letter-spacing ` con ` -0.5px `. |
| 27 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 29 | ` header.sticky:has(a[aria-label="Volver al inicio"]) > span { ` | Abre el bloque de estilos del selector ` header.sticky:has(a[aria-label="Volver al inicio"]) > span `. |
| 30 | ` border-radius: 999px; ` | Configura el redondeo de las esquinas con ` 999px `. |
| 31 | ` padding: 7px 16px; ` | Configura el espacio interior con ` 7px 16px `. |
| 32 | ` font-size: 13px; ` | Configura el tamaño del texto con ` 13px `. |
| 33 | ` font-weight: 700; ` | Configura el grosor del texto con ` 700 `. |
| 34 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` /* ========================================== ` | Comentario o separador visual del código. |
| 37 | ` PESTAÑAS DE CONTROL ` | Comentario que describe ` PESTAÑAS DE CONTROL `. |
| 38 | ` ========================================== */ ` | Comentario o separador visual del código. |
| 40 | ` nav[aria-label="Secciones de control"] { ` | Abre el bloque de estilos del selector ` nav[aria-label="Secciones de control"] `. |
| 41 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 42 | ` align-items: stretch; ` | Configura la propiedad CSS ` align-items ` con ` stretch `. |
| 43 | ` gap: 0; ` | Configura la separación entre elementos con ` 0 `. |
| 44 | ` min-height: 77px; ` | Configura la propiedad CSS ` min-height ` con ` 77px `. |
| 45 | ` overflow-x: auto; ` | Configura la propiedad CSS ` overflow-x ` con ` auto `. |
| 46 | ` overflow-y: hidden; ` | Configura la propiedad CSS ` overflow-y ` con ` hidden `. |
| 47 | ` background: #ffffff; ` | Configura el fondo con ` #ffffff `. |
| 48 | ` border-bottom: 2px solid #dededb; ` | Configura la propiedad CSS ` border-bottom ` con ` 2px solid #dededb `. |
| 49 | ` scrollbar-width: none; ` | Configura la propiedad CSS ` scrollbar-width ` con ` none `. |
| 50 | ` overscroll-behavior-x: contain; ` | Configura la propiedad CSS ` overscroll-behavior-x ` con ` contain `. |
| 51 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` nav[aria-label="Secciones de control"]::-webkit-scrollbar { ` | Abre el bloque de estilos del selector ` nav[aria-label="Secciones de control"]::-webkit-scrollbar `. |
| 54 | ` display: none; ` | Configura el modo de distribución con ` none `. |
| 55 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` nav[aria-label="Secciones de control"] > button { ` | Abre el bloque de estilos del selector ` nav[aria-label="Secciones de control"] > button `. |
| 58 | ` flex: 0 0 auto; ` | Configura la propiedad CSS ` flex ` con ` 0 0 auto `. |
| 59 | ` min-width: 142px; ` | Configura la propiedad CSS ` min-width ` con ` 142px `. |
| 60 | ` min-height: 77px; ` | Configura la propiedad CSS ` min-height ` con ` 77px `. |
| 61 | ` padding: 18px 16px; ` | Configura el espacio interior con ` 18px 16px `. |
| 62 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 63 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 64 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 65 | ` gap: 10px; ` | Configura la separación entre elementos con ` 10px `. |
| 66 | ` color: #9ba0a6; ` | Configura el color del texto con ` #9ba0a6 `. |
| 67 | ` background: #ffffff; ` | Configura el fondo con ` #ffffff `. |
| 68 | ` border-bottom-width: 4px; ` | Configura la propiedad CSS ` border-bottom-width ` con ` 4px `. |
| 69 | ` border-bottom-style: solid; ` | Configura la propiedad CSS ` border-bottom-style ` con ` solid `. |
| 70 | ` border-bottom-color: transparent; ` | Configura la propiedad CSS ` border-bottom-color ` con ` transparent `. |
| 71 | ` white-space: nowrap; ` | Configura la propiedad CSS ` white-space ` con ` nowrap `. |
| 72 | ` font-size: 15px; ` | Configura el tamaño del texto con ` 15px `. |
| 73 | ` font-weight: 500; ` | Configura el grosor del texto con ` 500 `. |
| 74 | ` transition: color 150ms ease; ` | Configura la propiedad CSS ` transition ` con ` color 150ms ease `. |
| 75 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` nav[aria-label="Secciones de control"] > button:hover { ` | Abre el bloque de estilos del selector ` nav[aria-label="Secciones de control"] > button:hover `. |
| 78 | ` color: #168fcb; ` | Configura el color del texto con ` #168fcb `. |
| 79 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 82 | ` > button[class*="border-amber-500"] { ` | Abre el bloque de estilos del selector ` > button[class*="border-amber-500"] `. |
| 83 | ` color: #168fcb; ` | Configura el color del texto con ` #168fcb `. |
| 84 | ` border-bottom-color: #168fcb; ` | Configura la propiedad CSS ` border-bottom-color ` con ` #168fcb `. |
| 85 | ` font-weight: 700; ` | Configura el grosor del texto con ` 700 `. |
| 86 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` /* ========================================== ` | Comentario o separador visual del código. |
| 89 | ` INDICADORES DEL LOTE ` | Comentario que describe ` INDICADORES DEL LOTE `. |
| 90 | ` ========================================== */ ` | Comentario o separador visual del código. |
| 92 | ` nav[aria-label="Secciones de control"] + section { ` | Abre el bloque de estilos del selector ` nav[aria-label="Secciones de control"] + section `. |
| 93 | ` background: #ffffff; ` | Configura el fondo con ` #ffffff `. |
| 94 | ` padding: 6px 8px 4px; ` | Configura el espacio interior con ` 6px 8px 4px `. |
| 95 | ` border-bottom: 1px solid #e5e7eb; ` | Configura la propiedad CSS ` border-bottom ` con ` 1px solid #e5e7eb `. |
| 96 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 99 | ` + section ` | Continúa la expresión con ` + section `. |
| 100 | ` > div:first-child { ` | Abre el bloque de estilos del selector ` > div:first-child `. |
| 101 | ` display: grid; ` | Configura el modo de distribución con ` grid `. |
| 102 | ` grid-template-columns: repeat(4, minmax(0, 1fr)); ` | Configura la propiedad CSS ` grid-template-columns ` con ` repeat(4, minmax(0, 1fr)) `. |
| 103 | ` gap: 0; ` | Configura la separación entre elementos con ` 0 `. |
| 104 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 107 | ` + section ` | Continúa la expresión con ` + section `. |
| 108 | ` > div:first-child ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 109 | ` > div { ` | Abre el bloque de estilos del selector ` > div `. |
| 110 | ` min-width: 0; ` | Configura la propiedad CSS ` min-width ` con ` 0 `. |
| 111 | ` min-height: 55px; ` | Configura la propiedad CSS ` min-height ` con ` 55px `. |
| 112 | ` padding: 6px 3px; ` | Configura el espacio interior con ` 6px 3px `. |
| 113 | ` background: #ffffff; ` | Configura el fondo con ` #ffffff `. |
| 114 | ` border: 0; ` | Configura la propiedad CSS ` border ` con ` 0 `. |
| 115 | ` border-right: 1px solid #e2e4e8; ` | Configura la propiedad CSS ` border-right ` con ` 1px solid #e2e4e8 `. |
| 116 | ` border-radius: 0; ` | Configura el redondeo de las esquinas con ` 0 `. |
| 117 | ` box-shadow: none; ` | Configura la propiedad CSS ` box-shadow ` con ` none `. |
| 118 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 119 | ` flex-direction: column; ` | Configura la propiedad CSS ` flex-direction ` con ` column `. |
| 120 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 121 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 122 | ` gap: 3px; ` | Configura la separación entre elementos con ` 3px `. |
| 123 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 126 | ` + section ` | Continúa la expresión con ` + section `. |
| 127 | ` > div:first-child ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 128 | ` > div:last-child { ` | Abre el bloque de estilos del selector ` > div:last-child `. |
| 129 | ` border-right: 0; ` | Configura la propiedad CSS ` border-right ` con ` 0 `. |
| 130 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 133 | ` + section ` | Continúa la expresión con ` + section `. |
| 134 | ` > div:first-child ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 135 | ` > div ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 136 | ` > p:first-child { ` | Abre el bloque de estilos del selector ` > p:first-child `. |
| 137 | ` margin: 0; ` | Configura el espacio exterior con ` 0 `. |
| 138 | ` font-size: 18px; ` | Configura el tamaño del texto con ` 18px `. |
| 139 | ` line-height: 1.2; ` | Configura la propiedad CSS ` line-height ` con ` 1.2 `. |
| 140 | ` font-weight: 750; ` | Configura el grosor del texto con ` 750 `. |
| 141 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 143 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 144 | ` + section ` | Continúa la expresión con ` + section `. |
| 145 | ` > div:first-child ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 146 | ` > div ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 147 | ` > p:nth-child(2) { ` | Abre el bloque de estilos del selector ` > p:nth-child(2) `. |
| 148 | ` margin: 0; ` | Configura el espacio exterior con ` 0 `. |
| 149 | ` color: #a0a4a9; ` | Configura el color del texto con ` #a0a4a9 `. |
| 150 | ` font-size: 11px; ` | Configura el tamaño del texto con ` 11px `. |
| 151 | ` line-height: 1.4; ` | Configura la propiedad CSS ` line-height ` con ` 1.4 `. |
| 152 | ` font-weight: 400; ` | Configura el grosor del texto con ` 400 `. |
| 153 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` /* Distribución visual similar a la referencia */ ` | Comentario que describe ` Distribución visual similar a la referencia `. |
| 157 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 158 | ` + section ` | Continúa la expresión con ` + section `. |
| 159 | ` > div:first-child ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 160 | ` > div:nth-child(1) { ` | Abre el bloque de estilos del selector ` > div:nth-child(1) `. |
| 161 | ` order: 4; ` | Configura la propiedad CSS ` order ` con ` 4 `. |
| 162 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 165 | ` + section ` | Continúa la expresión con ` + section `. |
| 166 | ` > div:first-child ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 167 | ` > div:nth-child(2) { ` | Abre el bloque de estilos del selector ` > div:nth-child(2) `. |
| 168 | ` order: 1; ` | Configura la propiedad CSS ` order ` con ` 1 `. |
| 169 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 171 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 172 | ` + section ` | Continúa la expresión con ` + section `. |
| 173 | ` > div:first-child ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 174 | ` > div:nth-child(3) { ` | Abre el bloque de estilos del selector ` > div:nth-child(3) `. |
| 175 | ` order: 2; ` | Configura la propiedad CSS ` order ` con ` 2 `. |
| 176 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 179 | ` + section ` | Continúa la expresión con ` + section `. |
| 180 | ` > div:first-child ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 181 | ` > div:nth-child(4) { ` | Abre el bloque de estilos del selector ` > div:nth-child(4) `. |
| 182 | ` order: 3; ` | Configura la propiedad CSS ` order ` con ` 3 `. |
| 183 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` /* ========================================== ` | Comentario o separador visual del código. |
| 186 | ` NAVEGACIÓN INFERIOR ` | Comentario que describe ` NAVEGACIÓN INFERIOR `. |
| 187 | ` ========================================== */ ` | Comentario o separador visual del código. |
| 189 | ` nav[aria-label="Menú principal del lote"] { ` | Abre el bloque de estilos del selector ` nav[aria-label="Menú principal del lote"] `. |
| 190 | ` position: fixed; ` | Configura el tipo de posicionamiento con ` fixed `. |
| 191 | ` z-index: 30; ` | Configura la propiedad CSS ` z-index ` con ` 30 `. |
| 192 | ` bottom: 0; ` | Configura la propiedad CSS ` bottom ` con ` 0 `. |
| 193 | ` left: 0; ` | Configura la propiedad CSS ` left ` con ` 0 `. |
| 194 | ` right: 0; ` | Configura la propiedad CSS ` right ` con ` 0 `. |
| 195 | ` display: grid; ` | Configura el modo de distribución con ` grid `. |
| 196 | ` grid-template-columns: repeat(5, minmax(0, 1fr)); ` | Configura la propiedad CSS ` grid-template-columns ` con ` repeat(5, minmax(0, 1fr)) `. |
| 197 | ` min-height: 82px; ` | Configura la propiedad CSS ` min-height ` con ` 82px `. |
| 198 | ` padding: 10px 4px calc(10px + env(safe-area-inset-bottom)); ` | Configura el espacio interior con ` 10px 4px calc(10px + env(safe-area-inset-bottom)) `. |
| 199 | ` background: #ffffff; ` | Configura el fondo con ` #ffffff `. |
| 200 | ` border-top: 1px solid #e5e7eb; ` | Configura la propiedad CSS ` border-top ` con ` 1px solid #e5e7eb `. |
| 201 | ` box-shadow: 0 -3px 10px rgb(0 0 0 / 4%); ` | Configura la propiedad CSS ` box-shadow ` con ` 0 -3px 10px rgb(0 0 0 / 4%) `. |
| 202 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 204 | ` nav[aria-label="Menú principal del lote"] > button { ` | Abre el bloque de estilos del selector ` nav[aria-label="Menú principal del lote"] > button `. |
| 205 | ` position: relative; ` | Configura el tipo de posicionamiento con ` relative `. |
| 206 | ` min-width: 0; ` | Configura la propiedad CSS ` min-width ` con ` 0 `. |
| 207 | ` min-height: 56px; ` | Configura la propiedad CSS ` min-height ` con ` 56px `. |
| 208 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 209 | ` flex-direction: column; ` | Configura la propiedad CSS ` flex-direction ` con ` column `. |
| 210 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 211 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 212 | ` gap: 5px; ` | Configura la separación entre elementos con ` 5px `. |
| 213 | ` padding: 4px 2px; ` | Configura el espacio interior con ` 4px 2px `. |
| 214 | ` font-size: 11px; ` | Configura el tamaño del texto con ` 11px `. |
| 215 | ` background: transparent; ` | Configura el fondo con ` transparent `. |
| 216 | ` border: 0; ` | Configura la propiedad CSS ` border ` con ` 0 `. |
| 217 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` nav[aria-label="Menú principal del lote"] > button svg { ` | Abre el bloque de estilos del selector ` nav[aria-label="Menú principal del lote"] > button svg `. |
| 220 | ` width: 25px; ` | Configura la anchura con ` 25px `. |
| 221 | ` height: 25px; ` | Configura la altura con ` 25px `. |
| 222 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 224 | ` nav[aria-label="Menú principal del lote"] > button span { ` | Abre el bloque de estilos del selector ` nav[aria-label="Menú principal del lote"] > button span `. |
| 225 | ` overflow: hidden; ` | Configura el tratamiento del contenido desbordado con ` hidden `. |
| 226 | ` white-space: nowrap; ` | Configura la propiedad CSS ` white-space ` con ` nowrap `. |
| 227 | ` text-overflow: ellipsis; ` | Configura la propiedad CSS ` text-overflow ` con ` ellipsis `. |
| 228 | ` max-width: 100%; ` | Configura la propiedad CSS ` max-width ` con ` 100% `. |
| 229 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` nav[aria-label="Menú principal del lote"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 232 | ` > button:has(> span.font-bold)::before { ` | Abre el bloque de estilos del selector ` > button:has(> span.font-bold)::before `. |
| 233 | ` content: ""; ` | Configura la propiedad CSS ` content ` con ` "" `. |
| 234 | ` position: absolute; ` | Configura el tipo de posicionamiento con ` absolute `. |
| 235 | ` top: -10px; ` | Configura la propiedad CSS ` top ` con ` -10px `. |
| 236 | ` left: 50%; ` | Configura la propiedad CSS ` left ` con ` 50% `. |
| 237 | ` transform: translateX(-50%); ` | Configura la propiedad CSS ` transform ` con ` translateX(-50%) `. |
| 238 | ` width: 36px; ` | Configura la anchura con ` 36px `. |
| 239 | ` height: 4px; ` | Configura la altura con ` 4px `. |
| 240 | ` border-radius: 999px; ` | Configura el redondeo de las esquinas con ` 999px `. |
| 241 | ` background: currentColor; ` | Configura el fondo con ` currentColor `. |
| 242 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 244 | ` /* ========================================== ` | Comentario o separador visual del código. |
| 245 | ` ENFOQUE Y ACCESIBILIDAD ` | Comentario que describe ` ENFOQUE Y ACCESIBILIDAD `. |
| 246 | ` ========================================== */ ` | Comentario o separador visual del código. |
| 248 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 249 | ` button:focus-visible, ` | Configura la propiedad CSS ` button ` con ` focus-visible, `. |
| 250 | ` nav[aria-label="Menú principal del lote"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 251 | ` button:focus-visible { ` | Abre el bloque de estilos del selector ` button:focus-visible `. |
| 252 | ` outline: 2px solid #178ed0; ` | Configura la propiedad CSS ` outline ` con ` 2px solid #178ed0 `. |
| 253 | ` outline-offset: -3px; ` | Configura la propiedad CSS ` outline-offset ` con ` -3px `. |
| 254 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 256 | ` /* ========================================== ` | Comentario o separador visual del código. |
| 257 | ` ADAPTACIÓN A CELULARES ` | Comentario que describe ` ADAPTACIÓN A CELULARES `. |
| 258 | ` ========================================== */ ` | Comentario o separador visual del código. |
| 260 | ` @media (max-width: 480px) { ` | Aplica la directiva CSS ` @media ` con las condiciones o recursos indicados. |
| 261 | ` header.sticky:has(a[aria-label="Volver al inicio"]) { ` | Abre el bloque de estilos del selector ` header.sticky:has(a[aria-label="Volver al inicio"]) `. |
| 262 | ` min-height: 82px; ` | Configura la propiedad CSS ` min-height ` con ` 82px `. |
| 263 | ` gap: 13px; ` | Configura la separación entre elementos con ` 13px `. |
| 264 | ` padding: 16px 19px; ` | Configura el espacio interior con ` 16px 19px `. |
| 265 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 267 | ` header.sticky:has(a[aria-label="Volver al inicio"]) h1 { ` | Abre el bloque de estilos del selector ` header.sticky:has(a[aria-label="Volver al inicio"]) h1 `. |
| 268 | ` font-size: 21px; ` | Configura el tamaño del texto con ` 21px `. |
| 269 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 271 | ` nav[aria-label="Secciones de control"] > button { ` | Abre el bloque de estilos del selector ` nav[aria-label="Secciones de control"] > button `. |
| 272 | ` min-width: 137px; ` | Configura la propiedad CSS ` min-width ` con ` 137px `. |
| 273 | ` padding: 17px 12px; ` | Configura el espacio interior con ` 17px 12px `. |
| 274 | ` font-size: 14px; ` | Configura el tamaño del texto con ` 14px `. |
| 275 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 277 | ` nav[aria-label="Secciones de control"] ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 278 | ` + section ` | Continúa la expresión con ` + section `. |
| 279 | ` > div:first-child ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 280 | ` > div ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 281 | ` > p:first-child { ` | Abre el bloque de estilos del selector ` > p:first-child `. |
| 282 | ` font-size: 17px; ` | Configura el tamaño del texto con ` 17px `. |
| 283 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 285 | ` nav[aria-label="Menú principal del lote"] { ` | Abre el bloque de estilos del selector ` nav[aria-label="Menú principal del lote"] `. |
| 286 | ` min-height: 78px; ` | Configura la propiedad CSS ` min-height ` con ` 78px `. |
| 287 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 290 | ` /* ========================================== ` | Comentario o separador visual del código. |
| 291 | ` PANTALLAS DE ESCRITORIO ` | Comentario que describe ` PANTALLAS DE ESCRITORIO `. |
| 292 | ` ========================================== */ ` | Comentario o separador visual del código. |
| 294 | ` @media (min-width: 900px) { ` | Aplica la directiva CSS ` @media ` con las condiciones o recursos indicados. |
| 295 | ` nav[aria-label="Secciones de control"] { ` | Abre el bloque de estilos del selector ` nav[aria-label="Secciones de control"] `. |
| 296 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 297 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 299 | ` nav[aria-label="Secciones de control"] > button { ` | Abre el bloque de estilos del selector ` nav[aria-label="Secciones de control"] > button `. |
| 300 | ` min-width: 165px; ` | Configura la propiedad CSS ` min-width ` con ` 165px `. |
| 301 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 303 | ` nav[aria-label="Menú principal del lote"] { ` | Abre el bloque de estilos del selector ` nav[aria-label="Menú principal del lote"] `. |
| 304 | ` max-width: 900px; ` | Configura la propiedad CSS ` max-width ` con ` 900px `. |
| 305 | ` left: 50%; ` | Configura la propiedad CSS ` left ` con ` 50% `. |
| 306 | ` right: auto; ` | Configura la propiedad CSS ` right ` con ` auto `. |
| 307 | ` width: 100%; ` | Configura la anchura con ` 100% `. |
| 308 | ` transform: translateX(-50%); ` | Configura la propiedad CSS ` transform ` con ` translateX(-50%) `. |
| 309 | ` border-radius: 20px 20px 0 0; ` | Configura el redondeo de las esquinas con ` 20px 20px 0 0 `. |
| 310 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 311 | ` } ` | Abre o cierra los delimitadores de la estructura. |
