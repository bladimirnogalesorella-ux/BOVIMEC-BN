# frontend/src/components/control/ControlLote.css

Reglas de presentación de la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/control/ControlLote.css)

608 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` /* BoviMec-V2 - Control de lotes */ ` | Comentario que describe ` BoviMec-V2 - Control de lotes `. |
| 4 | ` .bvm-screen { ` | Abre el bloque de estilos del selector ` .bvm-screen `. |
| 5 | ` --bvm-bg: #f4f4f6; ` | Configura la propiedad CSS ` --bvm-bg ` con ` #f4f4f6 `. |
| 6 | ` --bvm-ink: #222329; ` | Configura la propiedad CSS ` --bvm-ink ` con ` #222329 `. |
| 7 | ` --bvm-blue: #1d2f51; ` | Configura la propiedad CSS ` --bvm-blue ` con ` #1d2f51 `. |
| 8 | ` --bvm-yellow: #ffff64; ` | Configura la propiedad CSS ` --bvm-yellow ` con ` #ffff64 `. |
| 9 | ` --bvm-muted: #9aa0a6; ` | Configura la propiedad CSS ` --bvm-muted ` con ` #9aa0a6 `. |
| 10 | ` --bvm-green: #11b69d; ` | Configura la propiedad CSS ` --bvm-green ` con ` #11b69d `. |
| 12 | ` box-sizing: border-box; ` | Configura la propiedad CSS ` box-sizing ` con ` border-box `. |
| 13 | ` min-height: 100dvh; ` | Configura la propiedad CSS ` min-height ` con ` 100dvh `. |
| 14 | ` background: var(--bvm-bg); ` | Configura el fondo con ` var(--bvm-bg) `. |
| 15 | ` color: var(--bvm-ink); ` | Configura el color del texto con ` var(--bvm-ink) `. |
| 16 | ` font-family: Inter, system-ui, -apple-system, ` | Configura la propiedad CSS ` font-family ` con ` Inter, system-ui, -apple-system, `. |
| 17 | ` "Segoe UI", sans-serif; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 18 | ` font-size: 15px; ` | Configura el tamaño del texto con ` 15px `. |
| 19 | ` padding-bottom: 88px; ` | Configura la propiedad CSS ` padding-bottom ` con ` 88px `. |
| 20 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 22 | ` .bvm-screen *, ` | Continúa la expresión con ` .bvm-screen *, `. |
| 23 | ` .bvm-screen *::before, ` | Continúa la expresión con ` .bvm-screen *::before, `. |
| 24 | ` .bvm-screen *::after { ` | Abre el bloque de estilos del selector ` .bvm-screen *::after `. |
| 25 | ` box-sizing: border-box; ` | Configura la propiedad CSS ` box-sizing ` con ` border-box `. |
| 26 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 28 | ` .bvm-screen button, ` | Continúa la expresión con ` .bvm-screen button, `. |
| 29 | ` .bvm-screen input, ` | Continúa la expresión con ` .bvm-screen input, `. |
| 30 | ` .bvm-screen select, ` | Continúa la expresión con ` .bvm-screen select, `. |
| 31 | ` .bvm-screen textarea { ` | Abre el bloque de estilos del selector ` .bvm-screen textarea `. |
| 32 | ` font: inherit; ` | Configura la propiedad CSS ` font ` con ` inherit `. |
| 33 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 35 | ` .bvm-screen button { ` | Abre el bloque de estilos del selector ` .bvm-screen button `. |
| 36 | ` cursor: pointer; ` | Configura la propiedad CSS ` cursor ` con ` pointer `. |
| 37 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` /* ENCABEZADO */ ` | Comentario que describe ` ENCABEZADO `. |
| 41 | ` .bvm-header { ` | Abre el bloque de estilos del selector ` .bvm-header `. |
| 42 | ` height: 94px; ` | Configura la altura con ` 94px `. |
| 43 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 44 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 45 | ` gap: 15px; ` | Configura la separación entre elementos con ` 15px `. |
| 46 | ` background: white; ` | Configura el fondo con ` white `. |
| 47 | ` border-bottom: 1px solid #e8e8ea; ` | Configura la propiedad CSS ` border-bottom ` con ` 1px solid #e8e8ea `. |
| 48 | ` padding: 0 clamp(18px, 4vw, 36px); ` | Configura el espacio interior con ` 0 clamp(18px, 4vw, 36px) `. |
| 49 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` .bvm-back { ` | Abre el bloque de estilos del selector ` .bvm-back `. |
| 52 | ` display: grid; ` | Configura el modo de distribución con ` grid `. |
| 53 | ` place-items: center; ` | Configura la propiedad CSS ` place-items ` con ` center `. |
| 54 | ` background: none; ` | Configura el fondo con ` none `. |
| 55 | ` border: 0; ` | Configura la propiedad CSS ` border ` con ` 0 `. |
| 56 | ` color: #1c2948; ` | Configura el color del texto con ` #1c2948 `. |
| 57 | ` padding: 5px; ` | Configura el espacio interior con ` 5px `. |
| 58 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` .bvm-header h1 { ` | Abre el bloque de estilos del selector ` .bvm-header h1 `. |
| 61 | ` font-size: clamp(20px, 4.1vw, 26px); ` | Configura el tamaño del texto con ` clamp(20px, 4.1vw, 26px) `. |
| 62 | ` font-weight: 750; ` | Configura el grosor del texto con ` 750 `. |
| 63 | ` line-height: 1.15; ` | Configura la propiedad CSS ` line-height ` con ` 1.15 `. |
| 64 | ` letter-spacing: -0.5px; ` | Configura la propiedad CSS ` letter-spacing ` con ` -0.5px `. |
| 65 | ` margin: 0; ` | Configura el espacio exterior con ` 0 `. |
| 66 | ` flex: 1; ` | Configura la propiedad CSS ` flex ` con ` 1 `. |
| 67 | ` overflow: hidden; ` | Configura el tratamiento del contenido desbordado con ` hidden `. |
| 68 | ` text-overflow: ellipsis; ` | Configura la propiedad CSS ` text-overflow ` con ` ellipsis `. |
| 69 | ` white-space: nowrap; ` | Configura la propiedad CSS ` white-space ` con ` nowrap `. |
| 70 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 72 | ` .bvm-header-badge { ` | Abre el bloque de estilos del selector ` .bvm-header-badge `. |
| 73 | ` font-weight: 650; ` | Configura el grosor del texto con ` 650 `. |
| 74 | ` background: #fffaec; ` | Configura el fondo con ` #fffaec `. |
| 75 | ` color: #f0ab38; ` | Configura el color del texto con ` #f0ab38 `. |
| 76 | ` padding: 8px 17px; ` | Configura el espacio interior con ` 8px 17px `. |
| 77 | ` border: 1px solid #f9e7b4; ` | Configura la propiedad CSS ` border ` con ` 1px solid #f9e7b4 `. |
| 78 | ` border-radius: 25px; ` | Configura el redondeo de las esquinas con ` 25px `. |
| 79 | ` box-shadow: 0 1px 5px #00000008; ` | Configura la propiedad CSS ` box-shadow ` con ` 0 1px 5px #00000008 `. |
| 80 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 82 | ` /* PESTAÑAS HORIZONTALES */ ` | Comentario que describe ` PESTAÑAS HORIZONTALES `. |
| 84 | ` .bvm-tabs { ` | Abre el bloque de estilos del selector ` .bvm-tabs `. |
| 85 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 86 | ` gap: 0; ` | Configura la separación entre elementos con ` 0 `. |
| 87 | ` align-items: stretch; ` | Configura la propiedad CSS ` align-items ` con ` stretch `. |
| 88 | ` overflow-x: auto; ` | Configura la propiedad CSS ` overflow-x ` con ` auto `. |
| 89 | ` white-space: nowrap; ` | Configura la propiedad CSS ` white-space ` con ` nowrap `. |
| 90 | ` background: #fff; ` | Configura el fondo con ` #fff `. |
| 91 | ` border-bottom: 2px solid #e5e4e1; ` | Configura la propiedad CSS ` border-bottom ` con ` 2px solid #e5e4e1 `. |
| 92 | ` scrollbar-width: none; ` | Configura la propiedad CSS ` scrollbar-width ` con ` none `. |
| 93 | ` overscroll-behavior-inline: contain; ` | Configura la propiedad CSS ` overscroll-behavior-inline ` con ` contain `. |
| 94 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 96 | ` .bvm-tabs::-webkit-scrollbar { ` | Abre el bloque de estilos del selector ` .bvm-tabs::-webkit-scrollbar `. |
| 97 | ` display: none; ` | Configura el modo de distribución con ` none `. |
| 98 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` .bvm-tab { ` | Abre el bloque de estilos del selector ` .bvm-tab `. |
| 101 | ` flex: 0 0 auto; ` | Configura la propiedad CSS ` flex ` con ` 0 0 auto `. |
| 102 | ` min-width: 143px; ` | Configura la propiedad CSS ` min-width ` con ` 143px `. |
| 103 | ` padding: 26px 12px 25px; ` | Configura el espacio interior con ` 26px 12px 25px `. |
| 104 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 105 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 106 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 107 | ` gap: 10px; ` | Configura la separación entre elementos con ` 10px `. |
| 108 | ` color: #a1a4a8; ` | Configura el color del texto con ` #a1a4a8 `. |
| 109 | ` background: white; ` | Configura el fondo con ` white `. |
| 110 | ` border: 0; ` | Configura la propiedad CSS ` border ` con ` 0 `. |
| 111 | ` border-bottom: 4px solid transparent; ` | Configura la propiedad CSS ` border-bottom ` con ` 4px solid transparent `. |
| 112 | ` font-size: 15px; ` | Configura el tamaño del texto con ` 15px `. |
| 113 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` .bvm-tab.active { ` | Abre el bloque de estilos del selector ` .bvm-tab.active `. |
| 116 | ` color: #1698d3; ` | Configura el color del texto con ` #1698d3 `. |
| 117 | ` border-bottom-color: #1698d3; ` | Configura la propiedad CSS ` border-bottom-color ` con ` #1698d3 `. |
| 118 | ` font-weight: 700; ` | Configura el grosor del texto con ` 700 `. |
| 119 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` /* INDICADORES DEL LOTE */ ` | Comentario que describe ` INDICADORES DEL LOTE `. |
| 123 | ` .bvm-stats { ` | Abre el bloque de estilos del selector ` .bvm-stats `. |
| 124 | ` background: #fff; ` | Configura el fondo con ` #fff `. |
| 125 | ` min-height: 65px; ` | Configura la propiedad CSS ` min-height ` con ` 65px `. |
| 126 | ` display: grid; ` | Configura el modo de distribución con ` grid `. |
| 127 | ` grid-template-columns: repeat(4, 1fr); ` | Configura la propiedad CSS ` grid-template-columns ` con ` repeat(4, 1fr) `. |
| 128 | ` padding: 9px 6px; ` | Configura el espacio interior con ` 9px 6px `. |
| 129 | ` border-bottom: 1px solid #e4e4e7; ` | Configura la propiedad CSS ` border-bottom ` con ` 1px solid #e4e4e7 `. |
| 130 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` .bvm-stats > div { ` | Abre el bloque de estilos del selector ` .bvm-stats > div `. |
| 133 | ` position: relative; ` | Configura el tipo de posicionamiento con ` relative `. |
| 134 | ` display: grid; ` | Configura el modo de distribución con ` grid `. |
| 135 | ` align-content: center; ` | Configura la propiedad CSS ` align-content ` con ` center `. |
| 136 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 137 | ` column-gap: 7px; ` | Configura la propiedad CSS ` column-gap ` con ` 7px `. |
| 138 | ` grid-template-columns: auto auto; ` | Configura la propiedad CSS ` grid-template-columns ` con ` auto auto `. |
| 139 | ` grid-template-rows: auto auto; ` | Configura la propiedad CSS ` grid-template-rows ` con ` auto auto `. |
| 140 | ` text-align: center; ` | Configura la propiedad CSS ` text-align ` con ` center `. |
| 141 | ` border-right: 1px solid #e7e7e9; ` | Configura la propiedad CSS ` border-right ` con ` 1px solid #e7e7e9 `. |
| 142 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` .bvm-stats > div:last-child { ` | Abre el bloque de estilos del selector ` .bvm-stats > div:last-child `. |
| 145 | ` border-right: 0; ` | Configura la propiedad CSS ` border-right ` con ` 0 `. |
| 146 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` .bvm-stats svg { ` | Abre el bloque de estilos del selector ` .bvm-stats svg `. |
| 149 | ` grid-row: 1; ` | Configura la propiedad CSS ` grid-row ` con ` 1 `. |
| 150 | ` grid-column: 1; ` | Configura la propiedad CSS ` grid-column ` con ` 1 `. |
| 151 | ` align-self: center; ` | Configura la propiedad CSS ` align-self ` con ` center `. |
| 152 | ` width: 18px; ` | Configura la anchura con ` 18px `. |
| 153 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` .bvm-stats strong { ` | Abre el bloque de estilos del selector ` .bvm-stats strong `. |
| 156 | ` font-weight: 750; ` | Configura el grosor del texto con ` 750 `. |
| 157 | ` font-size: 18px; ` | Configura el tamaño del texto con ` 18px `. |
| 158 | ` grid-row: 1; ` | Configura la propiedad CSS ` grid-row ` con ` 1 `. |
| 159 | ` grid-column: 2; ` | Configura la propiedad CSS ` grid-column ` con ` 2 `. |
| 160 | ` text-align: left; ` | Configura la propiedad CSS ` text-align ` con ` left `. |
| 161 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 163 | ` .bvm-stats small { ` | Abre el bloque de estilos del selector ` .bvm-stats small `. |
| 164 | ` grid-column: 1 / span 2; ` | Configura la propiedad CSS ` grid-column ` con ` 1 / span 2 `. |
| 165 | ` font-size: 11px; ` | Configura el tamaño del texto con ` 11px `. |
| 166 | ` color: #a1a3a8; ` | Configura el color del texto con ` #a1a3a8 `. |
| 167 | ` margin-top: 1px; ` | Configura la propiedad CSS ` margin-top ` con ` 1px `. |
| 168 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` .bvm-stats .green { ` | Abre el bloque de estilos del selector ` .bvm-stats .green `. |
| 171 | ` color: #10b29c; ` | Configura el color del texto con ` #10b29c `. |
| 172 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` .bvm-stats .red { ` | Abre el bloque de estilos del selector ` .bvm-stats .red `. |
| 175 | ` color: #d87e68; ` | Configura el color del texto con ` #d87e68 `. |
| 176 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` .bvm-stats .amber { ` | Abre el bloque de estilos del selector ` .bvm-stats .amber `. |
| 179 | ` color: #efb847; ` | Configura el color del texto con ` #efb847 `. |
| 180 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` .bvm-stats .dark { ` | Abre el bloque de estilos del selector ` .bvm-stats .dark `. |
| 183 | ` color: #1c2a47; ` | Configura el color del texto con ` #1c2a47 `. |
| 184 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` /* CONTENIDO PRINCIPAL */ ` | Comentario que describe ` CONTENIDO PRINCIPAL `. |
| 188 | ` .bvm-body { ` | Abre el bloque de estilos del selector ` .bvm-body `. |
| 189 | ` width: 100%; ` | Configura la anchura con ` 100% `. |
| 190 | ` max-width: 1140px; ` | Configura la propiedad CSS ` max-width ` con ` 1140px `. |
| 191 | ` padding: 25px clamp(16px, 4vw, 32px) 35px; ` | Configura el espacio interior con ` 25px clamp(16px, 4vw, 32px) 35px `. |
| 192 | ` margin: 0 auto; ` | Configura el espacio exterior con ` 0 auto `. |
| 193 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 195 | ` .bvm-card { ` | Abre el bloque de estilos del selector ` .bvm-card `. |
| 196 | ` background: #fff; ` | Configura el fondo con ` #fff `. |
| 197 | ` border-radius: 21px; ` | Configura el redondeo de las esquinas con ` 21px `. |
| 198 | ` border: 1px solid #e5e5e7; ` | Configura la propiedad CSS ` border ` con ` 1px solid #e5e5e7 `. |
| 199 | ` box-shadow: 0 2px 9px #0000000b; ` | Configura la propiedad CSS ` box-shadow ` con ` 0 2px 9px #0000000b `. |
| 200 | ` overflow: hidden; ` | Configura el tratamiento del contenido desbordado con ` hidden `. |
| 201 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 203 | ` .bvm-section-heading { ` | Abre el bloque de estilos del selector ` .bvm-section-heading `. |
| 204 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 205 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 206 | ` gap: 13px; ` | Configura la separación entre elementos con ` 13px `. |
| 207 | ` padding: 26px 23px; ` | Configura el espacio interior con ` 26px 23px `. |
| 208 | ` color: #1e91c2; ` | Configura el color del texto con ` #1e91c2 `. |
| 209 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 211 | ` .bvm-section-heading h2 { ` | Abre el bloque de estilos del selector ` .bvm-section-heading h2 `. |
| 212 | ` color: #22232a; ` | Configura el color del texto con ` #22232a `. |
| 213 | ` margin: 0; ` | Configura el espacio exterior con ` 0 `. |
| 214 | ` font-size: clamp(19px, 3.7vw, 23px); ` | Configura el tamaño del texto con ` clamp(19px, 3.7vw, 23px) `. |
| 215 | ` font-weight: 730; ` | Configura el grosor del texto con ` 730 `. |
| 216 | ` flex: 1; ` | Configura la propiedad CSS ` flex ` con ` 1 `. |
| 217 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` .bvm-section-heading > :last-child:not(h2) { ` | Abre el bloque de estilos del selector ` .bvm-section-heading > :last-child:not(h2) `. |
| 220 | ` color: var(--bvm-blue); ` | Configura el color del texto con ` var(--bvm-blue) `. |
| 221 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 223 | ` .bvm-circle-button { ` | Abre el bloque de estilos del selector ` .bvm-circle-button `. |
| 224 | ` display: grid; ` | Configura el modo de distribución con ` grid `. |
| 225 | ` place-items: center; ` | Configura la propiedad CSS ` place-items ` con ` center `. |
| 226 | ` border: 0; ` | Configura la propiedad CSS ` border ` con ` 0 `. |
| 227 | ` background: transparent; ` | Configura el fondo con ` transparent `. |
| 228 | ` padding: 3px; ` | Configura el espacio interior con ` 3px `. |
| 229 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` /* TARJETAS DE RESUMEN */ ` | Comentario que describe ` TARJETAS DE RESUMEN `. |
| 233 | ` .bvm-stock-card .bvm-summary-pills { ` | Abre el bloque de estilos del selector ` .bvm-stock-card .bvm-summary-pills `. |
| 234 | ` display: grid; ` | Configura el modo de distribución con ` grid `. |
| 235 | ` grid-template-columns: 1fr 1fr; ` | Configura la propiedad CSS ` grid-template-columns ` con ` 1fr 1fr `. |
| 236 | ` gap: 12px; ` | Configura la separación entre elementos con ` 12px `. |
| 237 | ` padding: 0 20px 20px; ` | Configura el espacio interior con ` 0 20px 20px `. |
| 238 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` .bvm-summary-pills > div { ` | Abre el bloque de estilos del selector ` .bvm-summary-pills > div `. |
| 241 | ` border-radius: 14px; ` | Configura el redondeo de las esquinas con ` 14px `. |
| 242 | ` background: #eefaf8; ` | Configura el fondo con ` #eefaf8 `. |
| 243 | ` padding: 15px; ` | Configura el espacio interior con ` 15px `. |
| 244 | ` min-height: 76px; ` | Configura la propiedad CSS ` min-height ` con ` 76px `. |
| 245 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 246 | ` flex-direction: column; ` | Configura la propiedad CSS ` flex-direction ` con ` column `. |
| 247 | ` gap: 6px; ` | Configura la separación entre elementos con ` 6px `. |
| 248 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 250 | ` .bvm-summary-pills > div:nth-child(2) { ` | Abre el bloque de estilos del selector ` .bvm-summary-pills > div:nth-child(2) `. |
| 251 | ` background: #f6f6f8; ` | Configura el fondo con ` #f6f6f8 `. |
| 252 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 254 | ` .bvm-summary-pills span { ` | Abre el bloque de estilos del selector ` .bvm-summary-pills span `. |
| 255 | ` color: #787e84; ` | Configura el color del texto con ` #787e84 `. |
| 256 | ` font-size: 12px; ` | Configura el tamaño del texto con ` 12px `. |
| 257 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 259 | ` .bvm-summary-pills strong { ` | Abre el bloque de estilos del selector ` .bvm-summary-pills strong `. |
| 260 | ` font-size: 17px; ` | Configura el tamaño del texto con ` 17px `. |
| 261 | ` color: #0dae95; ` | Configura el color del texto con ` #0dae95 `. |
| 262 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` .bvm-summary-pills > div:nth-child(2) strong { ` | Abre el bloque de estilos del selector ` .bvm-summary-pills > div:nth-child(2) strong `. |
| 265 | ` color: #1b2c4d; ` | Configura el color del texto con ` #1b2c4d `. |
| 266 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 268 | ` /* TABLAS */ ` | Comentario que describe ` TABLAS `. |
| 270 | ` .bvm-table-wrap { ` | Abre el bloque de estilos del selector ` .bvm-table-wrap `. |
| 271 | ` width: 100%; ` | Configura la anchura con ` 100% `. |
| 272 | ` overflow: auto; ` | Configura el tratamiento del contenido desbordado con ` auto `. |
| 273 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` .bvm-table { ` | Abre el bloque de estilos del selector ` .bvm-table `. |
| 276 | ` width: 100%; ` | Configura la anchura con ` 100% `. |
| 277 | ` border-collapse: collapse; ` | Configura la propiedad CSS ` border-collapse ` con ` collapse `. |
| 278 | ` text-align: center; ` | Configura la propiedad CSS ` text-align ` con ` center `. |
| 279 | ` min-width: 310px; ` | Configura la propiedad CSS ` min-width ` con ` 310px `. |
| 280 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` .bvm-table th { ` | Abre el bloque de estilos del selector ` .bvm-table th `. |
| 283 | ` background: #1d2e51; ` | Configura el fondo con ` #1d2e51 `. |
| 284 | ` color: #fff; ` | Configura el color del texto con ` #fff `. |
| 285 | ` padding: 13px 12px; ` | Configura el espacio interior con ` 13px 12px `. |
| 286 | ` border-right: 1px solid #ffffffa0; ` | Configura la propiedad CSS ` border-right ` con ` 1px solid #ffffffa0 `. |
| 287 | ` font-size: 14px; ` | Configura el tamaño del texto con ` 14px `. |
| 288 | ` font-weight: 700; ` | Configura el grosor del texto con ` 700 `. |
| 289 | ` white-space: nowrap; ` | Configura la propiedad CSS ` white-space ` con ` nowrap `. |
| 290 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` .bvm-table td { ` | Abre el bloque de estilos del selector ` .bvm-table td `. |
| 293 | ` background: #e0effa; ` | Configura el fondo con ` #e0effa `. |
| 294 | ` padding: 13px 10px; ` | Configura el espacio interior con ` 13px 10px `. |
| 295 | ` border-right: 1px solid #d2e2ee; ` | Configura la propiedad CSS ` border-right ` con ` 1px solid #d2e2ee `. |
| 296 | ` color: #4b5560; ` | Configura el color del texto con ` #4b5560 `. |
| 297 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 299 | ` .bvm-table tr:nth-child(even) td { ` | Abre el bloque de estilos del selector ` .bvm-table tr:nth-child(even) td `. |
| 300 | ` background: #edf6fb; ` | Configura el fondo con ` #edf6fb `. |
| 301 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 303 | ` .bvm-table .bvm-table-muted { ` | Abre el bloque de estilos del selector ` .bvm-table .bvm-table-muted `. |
| 304 | ` background: #edf5fc; ` | Configura el fondo con ` #edf5fc `. |
| 305 | ` text-align: center; ` | Configura la propiedad CSS ` text-align ` con ` center `. |
| 306 | ` color: #66727e; ` | Configura el color del texto con ` #66727e `. |
| 307 | ` font-size: 13px; ` | Configura el tamaño del texto con ` 13px `. |
| 308 | ` line-height: 1.6; ` | Configura la propiedad CSS ` line-height ` con ` 1.6 `. |
| 309 | ` padding: 20px; ` | Configura el espacio interior con ` 20px `. |
| 310 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` /* BOTONES */ ` | Comentario que describe ` BOTONES `. |
| 314 | ` .bvm-inline-actions { ` | Abre el bloque de estilos del selector ` .bvm-inline-actions `. |
| 315 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 316 | ` gap: 10px; ` | Configura la separación entre elementos con ` 10px `. |
| 317 | ` justify-content: flex-end; ` | Configura la propiedad CSS ` justify-content ` con ` flex-end `. |
| 318 | ` flex-wrap: wrap; ` | Configura la propiedad CSS ` flex-wrap ` con ` wrap `. |
| 319 | ` padding: 21px 18px; ` | Configura el espacio interior con ` 21px 18px `. |
| 320 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 322 | ` .bvm-yellow { ` | Abre el bloque de estilos del selector ` .bvm-yellow `. |
| 323 | ` min-height: 53px; ` | Configura la propiedad CSS ` min-height ` con ` 53px `. |
| 324 | ` border: 0; ` | Configura la propiedad CSS ` border ` con ` 0 `. |
| 325 | ` border-radius: 19px; ` | Configura el redondeo de las esquinas con ` 19px `. |
| 326 | ` background: var(--bvm-yellow); ` | Configura el fondo con ` var(--bvm-yellow) `. |
| 327 | ` display: inline-flex; ` | Configura el modo de distribución con ` inline-flex `. |
| 328 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 329 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 330 | ` gap: 11px; ` | Configura la separación entre elementos con ` 11px `. |
| 331 | ` color: #1f2025; ` | Configura el color del texto con ` #1f2025 `. |
| 332 | ` font-size: 15px; ` | Configura el tamaño del texto con ` 15px `. |
| 333 | ` font-weight: 750; ` | Configura el grosor del texto con ` 750 `. |
| 334 | ` padding: 11px 22px; ` | Configura el espacio interior con ` 11px 22px `. |
| 335 | ` box-shadow: 0 4px 8px #00000010; ` | Configura la propiedad CSS ` box-shadow ` con ` 0 4px 8px #00000010 `. |
| 336 | ` white-space: nowrap; ` | Configura la propiedad CSS ` white-space ` con ` nowrap `. |
| 337 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` .bvm-secondary { ` | Abre el bloque de estilos del selector ` .bvm-secondary `. |
| 340 | ` min-height: 49px; ` | Configura la propiedad CSS ` min-height ` con ` 49px `. |
| 341 | ` border: 1px solid #dedee5; ` | Configura la propiedad CSS ` border ` con ` 1px solid #dedee5 `. |
| 342 | ` border-radius: 16px; ` | Configura el redondeo de las esquinas con ` 16px `. |
| 343 | ` background: #f5f5f7; ` | Configura el fondo con ` #f5f5f7 `. |
| 344 | ` color: #252631; ` | Configura el color del texto con ` #252631 `. |
| 345 | ` display: inline-flex; ` | Configura el modo de distribución con ` inline-flex `. |
| 346 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 347 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 348 | ` gap: 6px; ` | Configura la separación entre elementos con ` 6px `. |
| 349 | ` font-size: 14px; ` | Configura el tamaño del texto con ` 14px `. |
| 350 | ` font-weight: 650; ` | Configura el grosor del texto con ` 650 `. |
| 351 | ` padding: 10px 16px; ` | Configura el espacio interior con ` 10px 16px `. |
| 352 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 354 | ` .bvm-yellow:disabled, ` | Configura la propiedad CSS ` .bvm-yellow ` con ` disabled, `. |
| 355 | ` .bvm-secondary:disabled { ` | Abre el bloque de estilos del selector ` .bvm-secondary:disabled `. |
| 356 | ` opacity: 0.5; ` | Configura la propiedad CSS ` opacity ` con ` 0.5 `. |
| 357 | ` cursor: not-allowed; ` | Configura la propiedad CSS ` cursor ` con ` not-allowed `. |
| 358 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 360 | ` /* HISTORIALES */ ` | Comentario que describe ` HISTORIALES `. |
| 362 | ` .bvm-history { ` | Abre el bloque de estilos del selector ` .bvm-history `. |
| 363 | ` margin-top: 32px; ` | Configura la propiedad CSS ` margin-top ` con ` 32px `. |
| 364 | ` min-height: 150px; ` | Configura la propiedad CSS ` min-height ` con ` 150px `. |
| 365 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 367 | ` .bvm-history-title { ` | Abre el bloque de estilos del selector ` .bvm-history-title `. |
| 368 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 369 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 370 | ` justify-content: space-between; ` | Configura la propiedad CSS ` justify-content ` con ` space-between `. |
| 371 | ` gap: 12px; ` | Configura la separación entre elementos con ` 12px `. |
| 372 | ` margin-bottom: 20px; ` | Configura la propiedad CSS ` margin-bottom ` con ` 20px `. |
| 373 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 375 | ` .bvm-history-title h2 { ` | Abre el bloque de estilos del selector ` .bvm-history-title h2 `. |
| 376 | ` font-size: clamp(19px, 3.7vw, 22px); ` | Configura el tamaño del texto con ` clamp(19px, 3.7vw, 22px) `. |
| 377 | ` font-weight: 720; ` | Configura el grosor del texto con ` 720 `. |
| 378 | ` margin: 0; ` | Configura el espacio exterior con ` 0 `. |
| 379 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 381 | ` .bvm-entry-section { ` | Abre el bloque de estilos del selector ` .bvm-entry-section `. |
| 382 | ` margin-top: 38px; ` | Configura la propiedad CSS ` margin-top ` con ` 38px `. |
| 383 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 385 | ` .bvm-record-list { ` | Abre el bloque de estilos del selector ` .bvm-record-list `. |
| 386 | ` padding: 0 18px; ` | Configura el espacio interior con ` 0 18px `. |
| 387 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` .bvm-record { ` | Abre el bloque de estilos del selector ` .bvm-record `. |
| 390 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 391 | ` gap: 13px; ` | Configura la separación entre elementos con ` 13px `. |
| 392 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 393 | ` padding: 16px 0; ` | Configura el espacio interior con ` 16px 0 `. |
| 394 | ` border-bottom: 1px solid #f0f0f2; ` | Configura la propiedad CSS ` border-bottom ` con ` 1px solid #f0f0f2 `. |
| 395 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 397 | ` .bvm-record:last-child { ` | Abre el bloque de estilos del selector ` .bvm-record:last-child `. |
| 398 | ` border-bottom: 0; ` | Configura la propiedad CSS ` border-bottom ` con ` 0 `. |
| 399 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 401 | ` .bvm-record-icon { ` | Abre el bloque de estilos del selector ` .bvm-record-icon `. |
| 402 | ` display: grid; ` | Configura el modo de distribución con ` grid `. |
| 403 | ` place-items: center; ` | Configura la propiedad CSS ` place-items ` con ` center `. |
| 404 | ` flex: 0 0 44px; ` | Configura la propiedad CSS ` flex ` con ` 0 0 44px `. |
| 405 | ` height: 44px; ` | Configura la altura con ` 44px `. |
| 406 | ` border-radius: 14px; ` | Configura el redondeo de las esquinas con ` 14px `. |
| 407 | ` color: #11ae97; ` | Configura el color del texto con ` #11ae97 `. |
| 408 | ` background: #e6f9f5; ` | Configura el fondo con ` #e6f9f5 `. |
| 409 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 411 | ` .bvm-record > div:nth-child(2) { ` | Abre el bloque de estilos del selector ` .bvm-record > div:nth-child(2) `. |
| 412 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 413 | ` flex-direction: column; ` | Configura la propiedad CSS ` flex-direction ` con ` column `. |
| 414 | ` gap: 6px; ` | Configura la separación entre elementos con ` 6px `. |
| 415 | ` min-width: 0; ` | Configura la propiedad CSS ` min-width ` con ` 0 `. |
| 416 | ` flex: 1; ` | Configura la propiedad CSS ` flex ` con ` 1 `. |
| 417 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 419 | ` .bvm-record strong { ` | Abre el bloque de estilos del selector ` .bvm-record strong `. |
| 420 | ` font-size: 15px; ` | Configura el tamaño del texto con ` 15px `. |
| 421 | ` overflow-wrap: anywhere; ` | Configura la propiedad CSS ` overflow-wrap ` con ` anywhere `. |
| 422 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 424 | ` .bvm-record small { ` | Abre el bloque de estilos del selector ` .bvm-record small `. |
| 425 | ` font-size: 12px; ` | Configura el tamaño del texto con ` 12px `. |
| 426 | ` color: #9399a1; ` | Configura el color del texto con ` #9399a1 `. |
| 427 | ` overflow-wrap: anywhere; ` | Configura la propiedad CSS ` overflow-wrap ` con ` anywhere `. |
| 428 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 430 | ` .bvm-record b { ` | Abre el bloque de estilos del selector ` .bvm-record b `. |
| 431 | ` font-size: 14px; ` | Configura el tamaño del texto con ` 14px `. |
| 432 | ` white-space: nowrap; ` | Configura la propiedad CSS ` white-space ` con ` nowrap `. |
| 433 | ` color: #182b4d; ` | Configura el color del texto con ` #182b4d `. |
| 434 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 436 | ` /* PANTALLAS VACÍAS Y MENSAJES */ ` | Comentario que describe ` PANTALLAS VACÍAS Y MENSAJES `. |
| 438 | ` .bvm-empty { ` | Abre el bloque de estilos del selector ` .bvm-empty `. |
| 439 | ` min-height: 224px; ` | Configura la propiedad CSS ` min-height ` con ` 224px `. |
| 440 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 441 | ` flex-direction: column; ` | Configura la propiedad CSS ` flex-direction ` con ` column `. |
| 442 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 443 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 444 | ` color: #a3a8ac; ` | Configura el color del texto con ` #a3a8ac `. |
| 445 | ` text-align: center; ` | Configura la propiedad CSS ` text-align ` con ` center `. |
| 446 | ` gap: 13px; ` | Configura la separación entre elementos con ` 13px `. |
| 447 | ` padding: 35px 16px; ` | Configura el espacio interior con ` 35px 16px `. |
| 448 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` .bvm-empty strong { ` | Abre el bloque de estilos del selector ` .bvm-empty strong `. |
| 451 | ` font-size: 18px; ` | Configura el tamaño del texto con ` 18px `. |
| 452 | ` font-weight: 560; ` | Configura el grosor del texto con ` 560 `. |
| 453 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 455 | ` .bvm-empty p { ` | Abre el bloque de estilos del selector ` .bvm-empty p `. |
| 456 | ` margin: 0; ` | Configura el espacio exterior con ` 0 `. |
| 457 | ` max-width: 300px; ` | Configura la propiedad CSS ` max-width ` con ` 300px `. |
| 458 | ` font-size: 13px; ` | Configura el tamaño del texto con ` 13px `. |
| 459 | ` line-height: 1.5; ` | Configura la propiedad CSS ` line-height ` con ` 1.5 `. |
| 460 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 462 | ` .bvm-loading { ` | Abre el bloque de estilos del selector ` .bvm-loading `. |
| 463 | ` padding: 16px; ` | Configura el espacio interior con ` 16px `. |
| 464 | ` text-align: center; ` | Configura la propiedad CSS ` text-align ` con ` center `. |
| 465 | ` color: #848995; ` | Configura el color del texto con ` #848995 `. |
| 466 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 468 | ` .bvm-error { ` | Abre el bloque de estilos del selector ` .bvm-error `. |
| 469 | ` border-radius: 13px; ` | Configura el redondeo de las esquinas con ` 13px `. |
| 470 | ` padding: 14px; ` | Configura el espacio interior con ` 14px `. |
| 471 | ` margin: 0 0 16px; ` | Configura el espacio exterior con ` 0 0 16px `. |
| 472 | ` background: #fff1ee; ` | Configura el fondo con ` #fff1ee `. |
| 473 | ` color: #9c3836; ` | Configura el color del texto con ` #9c3836 `. |
| 474 | ` font-size: 13px; ` | Configura el tamaño del texto con ` 13px `. |
| 475 | ` overflow-wrap: anywhere; ` | Configura la propiedad CSS ` overflow-wrap ` con ` anywhere `. |
| 476 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 478 | ` .bvm-error button { ` | Abre el bloque de estilos del selector ` .bvm-error button `. |
| 479 | ` margin-left: 12px; ` | Configura la propiedad CSS ` margin-left ` con ` 12px `. |
| 480 | ` background: none; ` | Configura el fondo con ` none `. |
| 481 | ` border: 0; ` | Configura la propiedad CSS ` border ` con ` 0 `. |
| 482 | ` color: #a42823; ` | Configura el color del texto con ` #a42823 `. |
| 483 | ` text-decoration: underline; ` | Configura la propiedad CSS ` text-decoration ` con ` underline `. |
| 484 | ` font-weight: 700; ` | Configura el grosor del texto con ` 700 `. |
| 485 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 487 | ` .bvm-notice { ` | Abre el bloque de estilos del selector ` .bvm-notice `. |
| 488 | ` background: #eafaf3; ` | Configura el fondo con ` #eafaf3 `. |
| 489 | ` border: 1px solid #c0e8d8; ` | Configura la propiedad CSS ` border ` con ` 1px solid #c0e8d8 `. |
| 490 | ` color: #19895f; ` | Configura el color del texto con ` #19895f `. |
| 491 | ` padding: 13px 16px; ` | Configura el espacio interior con ` 13px 16px `. |
| 492 | ` border-radius: 13px; ` | Configura el redondeo de las esquinas con ` 13px `. |
| 493 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 495 | ` .bvm-ideal-card .bvm-section-heading { ` | Abre el bloque de estilos del selector ` .bvm-ideal-card .bvm-section-heading `. |
| 496 | ` min-height: 86px; ` | Configura la propiedad CSS ` min-height ` con ` 86px `. |
| 497 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 499 | ` .bvm-text-action { ` | Abre el bloque de estilos del selector ` .bvm-text-action `. |
| 500 | ` color: #0cb2a0; ` | Configura el color del texto con ` #0cb2a0 `. |
| 501 | ` background: transparent; ` | Configura el fondo con ` transparent `. |
| 502 | ` border: 0; ` | Configura la propiedad CSS ` border ` con ` 0 `. |
| 503 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 505 | ` /* NAVEGACIÓN INFERIOR */ ` | Comentario que describe ` NAVEGACIÓN INFERIOR `. |
| 507 | ` .bvm-nav { ` | Abre el bloque de estilos del selector ` .bvm-nav `. |
| 508 | ` position: fixed; ` | Configura el tipo de posicionamiento con ` fixed `. |
| 509 | ` z-index: 20; ` | Configura la propiedad CSS ` z-index ` con ` 20 `. |
| 510 | ` bottom: 0; ` | Configura la propiedad CSS ` bottom ` con ` 0 `. |
| 511 | ` left: 0; ` | Configura la propiedad CSS ` left ` con ` 0 `. |
| 512 | ` right: 0; ` | Configura la propiedad CSS ` right ` con ` 0 `. |
| 513 | ` height: 77px; ` | Configura la altura con ` 77px `. |
| 514 | ` display: grid; ` | Configura el modo de distribución con ` grid `. |
| 515 | ` grid-template-columns: repeat(5, 1fr); ` | Configura la propiedad CSS ` grid-template-columns ` con ` repeat(5, 1fr) `. |
| 516 | ` background: #fff; ` | Configura el fondo con ` #fff `. |
| 517 | ` border-top: 1px solid #e5e5e8; ` | Configura la propiedad CSS ` border-top ` con ` 1px solid #e5e5e8 `. |
| 518 | ` box-shadow: 0 -3px 9px #00000009; ` | Configura la propiedad CSS ` box-shadow ` con ` 0 -3px 9px #00000009 `. |
| 519 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 521 | ` .bvm-nav-item { ` | Abre el bloque de estilos del selector ` .bvm-nav-item `. |
| 522 | ` border: 0; ` | Configura la propiedad CSS ` border ` con ` 0 `. |
| 523 | ` background: #fff; ` | Configura el fondo con ` #fff `. |
| 524 | ` position: relative; ` | Configura el tipo de posicionamiento con ` relative `. |
| 525 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 526 | ` flex-direction: column; ` | Configura la propiedad CSS ` flex-direction ` con ` column `. |
| 527 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 528 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 529 | ` gap: 6px; ` | Configura la separación entre elementos con ` 6px `. |
| 530 | ` color: #a4a7ac; ` | Configura el color del texto con ` #a4a7ac `. |
| 531 | ` font-size: 11px; ` | Configura el tamaño del texto con ` 11px `. |
| 532 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` .bvm-nav-item:disabled { ` | Abre el bloque de estilos del selector ` .bvm-nav-item:disabled `. |
| 535 | ` cursor: default; ` | Configura la propiedad CSS ` cursor ` con ` default `. |
| 536 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 538 | ` .bvm-nav-item.selected { ` | Abre el bloque de estilos del selector ` .bvm-nav-item.selected `. |
| 539 | ` color: #efb33f; ` | Configura el color del texto con ` #efb33f `. |
| 540 | ` font-weight: 650; ` | Configura el grosor del texto con ` 650 `. |
| 541 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 543 | ` .bvm-nav-item.selected::before { ` | Abre el bloque de estilos del selector ` .bvm-nav-item.selected::before `. |
| 544 | ` content: ""; ` | Configura la propiedad CSS ` content ` con ` "" `. |
| 545 | ` height: 4px; ` | Configura la altura con ` 4px `. |
| 546 | ` width: 35px; ` | Configura la anchura con ` 35px `. |
| 547 | ` border-radius: 5px; ` | Configura el redondeo de las esquinas con ` 5px `. |
| 548 | ` background: #f9b93e; ` | Configura el fondo con ` #f9b93e `. |
| 549 | ` position: absolute; ` | Configura el tipo de posicionamiento con ` absolute `. |
| 550 | ` top: 0; ` | Configura la propiedad CSS ` top ` con ` 0 `. |
| 551 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 553 | ` /* MODALES DE REGISTRO */ ` | Comentario que describe ` MODALES DE REGISTRO `. |
| 555 | ` .bvm-modal-overlay { ` | Abre el bloque de estilos del selector ` .bvm-modal-overlay `. |
| 556 | ` position: fixed; ` | Configura el tipo de posicionamiento con ` fixed `. |
| 557 | ` inset: 0; ` | Configura la propiedad CSS ` inset ` con ` 0 `. |
| 558 | ` background: #0d172987; ` | Configura el fondo con ` #0d172987 `. |
| 559 | ` z-index: 40; ` | Configura la propiedad CSS ` z-index ` con ` 40 `. |
| 560 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 561 | ` justify-content: center; ` | Configura la propiedad CSS ` justify-content ` con ` center `. |
| 562 | ` align-items: flex-end; ` | Configura la propiedad CSS ` align-items ` con ` flex-end `. |
| 563 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 565 | ` .bvm-modal { ` | Abre el bloque de estilos del selector ` .bvm-modal `. |
| 566 | ` width: 100%; ` | Configura la anchura con ` 100% `. |
| 567 | ` max-width: 590px; ` | Configura la propiedad CSS ` max-width ` con ` 590px `. |
| 568 | ` background: #fff; ` | Configura el fondo con ` #fff `. |
| 569 | ` border-radius: 26px 26px 0 0; ` | Configura el redondeo de las esquinas con ` 26px 26px 0 0 `. |
| 570 | ` padding: 16px 24px 28px; ` | Configura el espacio interior con ` 16px 24px 28px `. |
| 571 | ` max-height: 89dvh; ` | Configura la propiedad CSS ` max-height ` con ` 89dvh `. |
| 572 | ` overflow: auto; ` | Configura el tratamiento del contenido desbordado con ` auto `. |
| 573 | ` box-shadow: 0 -10px 40px #0002; ` | Configura la propiedad CSS ` box-shadow ` con ` 0 -10px 40px #0002 `. |
| 574 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 576 | ` .bvm-modal-handle { ` | Abre el bloque de estilos del selector ` .bvm-modal-handle `. |
| 577 | ` background: #d7d9dd; ` | Configura el fondo con ` #d7d9dd `. |
| 578 | ` border-radius: 6px; ` | Configura el redondeo de las esquinas con ` 6px `. |
| 579 | ` height: 5px; ` | Configura la altura con ` 5px `. |
| 580 | ` width: 75px; ` | Configura la anchura con ` 75px `. |
| 581 | ` margin: 0 auto 22px; ` | Configura el espacio exterior con ` 0 auto 22px `. |
| 582 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 584 | ` .bvm-modal h2 { ` | Abre el bloque de estilos del selector ` .bvm-modal h2 `. |
| 585 | ` margin: 0 0 22px; ` | Configura el espacio exterior con ` 0 0 22px `. |
| 586 | ` font-size: 22px; ` | Configura el tamaño del texto con ` 22px `. |
| 587 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 589 | ` .bvm-modal label { ` | Abre el bloque de estilos del selector ` .bvm-modal label `. |
| 590 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 591 | ` flex-direction: column; ` | Configura la propiedad CSS ` flex-direction ` con ` column `. |
| 592 | ` gap: 7px; ` | Configura la separación entre elementos con ` 7px `. |
| 593 | ` font-size: 13px; ` | Configura el tamaño del texto con ` 13px `. |
| 594 | ` font-weight: 650; ` | Configura el grosor del texto con ` 650 `. |
| 595 | ` margin: 0 0 17px; ` | Configura el espacio exterior con ` 0 0 17px `. |
| 596 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 598 | ` .bvm-modal input, ` | Continúa la expresión con ` .bvm-modal input, `. |
| 599 | ` .bvm-modal select, ` | Continúa la expresión con ` .bvm-modal select, `. |
| 600 | ` .bvm-modal textarea { ` | Abre el bloque de estilos del selector ` .bvm-modal textarea `. |
| 601 | ` padding: 13px 14px; ` | Configura el espacio interior con ` 13px 14px `. |
| 602 | ` border: 1px solid #dddfe4; ` | Configura la propiedad CSS ` border ` con ` 1px solid #dddfe4 `. |
| 603 | ` border-radius: 13px; ` | Configura el redondeo de las esquinas con ` 13px `. |
| 604 | ` outline: none; ` | Configura la propiedad CSS ` outline ` con ` none `. |
| 605 | ` min-width: 0; ` | Configura la propiedad CSS ` min-width ` con ` 0 `. |
| 606 | ` width: 100%; ` | Configura la anchura con ` 100% `. |
| 607 | ` background: #fbfbfc; ` | Configura el fondo con ` #fbfbfc `. |
| 608 | ` color: #1c2430; ` | Configura el color del texto con ` #1c2430 `. |
| 609 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 611 | ` .bvm-modal input:focus, ` | Continúa la expresión con ` .bvm-modal input:focus, `. |
| 612 | ` .bvm-modal select:focus, ` | Continúa la expresión con ` .bvm-modal select:focus, `. |
| 613 | ` .bvm-modal textarea:focus { ` | Abre el bloque de estilos del selector ` .bvm-modal textarea:focus `. |
| 614 | ` border-color: #24a99a; ` | Configura la propiedad CSS ` border-color ` con ` #24a99a `. |
| 615 | ` box-shadow: 0 0 0 3px #22ac9b24; ` | Configura la propiedad CSS ` box-shadow ` con ` 0 0 0 3px #22ac9b24 `. |
| 616 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 618 | ` .bvm-form-error { ` | Abre el bloque de estilos del selector ` .bvm-form-error `. |
| 619 | ` background: #fff1ed; ` | Configura el fondo con ` #fff1ed `. |
| 620 | ` border-radius: 12px; ` | Configura el redondeo de las esquinas con ` 12px `. |
| 621 | ` color: #b23f33; ` | Configura el color del texto con ` #b23f33 `. |
| 622 | ` font-size: 13px; ` | Configura el tamaño del texto con ` 13px `. |
| 623 | ` padding: 10px 13px; ` | Configura el espacio interior con ` 10px 13px `. |
| 624 | ` overflow-wrap: anywhere; ` | Configura la propiedad CSS ` overflow-wrap ` con ` anywhere `. |
| 625 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 627 | ` .bvm-form-actions { ` | Abre el bloque de estilos del selector ` .bvm-form-actions `. |
| 628 | ` display: flex; ` | Configura el modo de distribución con ` flex `. |
| 629 | ` gap: 12px; ` | Configura la separación entre elementos con ` 12px `. |
| 630 | ` justify-content: flex-end; ` | Configura la propiedad CSS ` justify-content ` con ` flex-end `. |
| 631 | ` margin-top: 22px; ` | Configura la propiedad CSS ` margin-top ` con ` 22px `. |
| 632 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 634 | ` .bvm-form-actions > * { ` | Abre el bloque de estilos del selector ` .bvm-form-actions > * `. |
| 635 | ` flex: 1; ` | Configura la propiedad CSS ` flex ` con ` 1 `. |
| 636 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 638 | ` /* ESCRITORIO */ ` | Comentario que describe ` ESCRITORIO `. |
| 640 | ` @media (min-width: 760px) { ` | Aplica la directiva CSS ` @media ` con las condiciones o recursos indicados. |
| 641 | ` .bvm-header, ` | Continúa la expresión con ` .bvm-header, `. |
| 642 | ` .bvm-tabs, ` | Continúa la expresión con ` .bvm-tabs, `. |
| 643 | ` .bvm-stats { ` | Abre el bloque de estilos del selector ` .bvm-stats `. |
| 644 | ` padding-left: max( ` | Configura la propiedad CSS ` padding-left ` con ` max( `. |
| 645 | ` 24px, ` | Incluye ` 24px ` en la lista de elementos, argumentos o campos actual. |
| 646 | ` calc((100vw - 1100px) / 2) ` | Invoca ` calc ` con los argumentos indicados. |
| 647 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 648 | ` padding-right: max( ` | Configura la propiedad CSS ` padding-right ` con ` max( `. |
| 649 | ` 24px, ` | Incluye ` 24px ` en la lista de elementos, argumentos o campos actual. |
| 650 | ` calc((100vw - 1100px) / 2) ` | Invoca ` calc ` con los argumentos indicados. |
| 651 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 654 | ` .bvm-body { ` | Abre el bloque de estilos del selector ` .bvm-body `. |
| 655 | ` padding-top: 32px; ` | Configura la propiedad CSS ` padding-top ` con ` 32px `. |
| 656 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 658 | ` .bvm-stock-card .bvm-summary-pills { ` | Abre el bloque de estilos del selector ` .bvm-stock-card .bvm-summary-pills `. |
| 659 | ` padding: 0 24px 23px; ` | Configura el espacio interior con ` 0 24px 23px `. |
| 660 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 662 | ` .bvm-nav { ` | Abre el bloque de estilos del selector ` .bvm-nav `. |
| 663 | ` left: 50%; ` | Configura la propiedad CSS ` left ` con ` 50% `. |
| 664 | ` max-width: 680px; ` | Configura la propiedad CSS ` max-width ` con ` 680px `. |
| 665 | ` transform: translateX(-50%); ` | Configura la propiedad CSS ` transform ` con ` translateX(-50%) `. |
| 666 | ` border-radius: 18px 18px 0 0; ` | Configura el redondeo de las esquinas con ` 18px 18px 0 0 `. |
| 667 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 669 | ` .bvm-modal-overlay { ` | Abre el bloque de estilos del selector ` .bvm-modal-overlay `. |
| 670 | ` align-items: center; ` | Configura la propiedad CSS ` align-items ` con ` center `. |
| 671 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 673 | ` .bvm-modal { ` | Abre el bloque de estilos del selector ` .bvm-modal `. |
| 674 | ` border-radius: 25px; ` | Configura el redondeo de las esquinas con ` 25px `. |
| 675 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 677 | ` .bvm-modal-handle { ` | Abre el bloque de estilos del selector ` .bvm-modal-handle `. |
| 678 | ` display: none; ` | Configura el modo de distribución con ` none `. |
| 679 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 680 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 682 | ` /* CELULARES PEQUEÑOS */ ` | Comentario que describe ` CELULARES PEQUEÑOS `. |
| 684 | ` @media (max-width: 420px) { ` | Aplica la directiva CSS ` @media ` con las condiciones o recursos indicados. |
| 685 | ` .bvm-tab { ` | Abre el bloque de estilos del selector ` .bvm-tab `. |
| 686 | ` min-width: 135px; ` | Configura la propiedad CSS ` min-width ` con ` 135px `. |
| 687 | ` padding-left: 9px; ` | Configura la propiedad CSS ` padding-left ` con ` 9px `. |
| 688 | ` padding-right: 9px; ` | Configura la propiedad CSS ` padding-right ` con ` 9px `. |
| 689 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 691 | ` .bvm-stats > div { ` | Abre el bloque de estilos del selector ` .bvm-stats > div `. |
| 692 | ` column-gap: 3px; ` | Configura la propiedad CSS ` column-gap ` con ` 3px `. |
| 693 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 695 | ` .bvm-stats strong { ` | Abre el bloque de estilos del selector ` .bvm-stats strong `. |
| 696 | ` font-size: 16px; ` | Configura el tamaño del texto con ` 16px `. |
| 697 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 699 | ` .bvm-stats svg { ` | Abre el bloque de estilos del selector ` .bvm-stats svg `. |
| 700 | ` width: 16px; ` | Configura la anchura con ` 16px `. |
| 701 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 703 | ` .bvm-section-heading { ` | Abre el bloque de estilos del selector ` .bvm-section-heading `. |
| 704 | ` padding: 21px 16px; ` | Configura el espacio interior con ` 21px 16px `. |
| 705 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 707 | ` .bvm-inline-actions { ` | Abre el bloque de estilos del selector ` .bvm-inline-actions `. |
| 708 | ` padding: 15px 12px; ` | Configura el espacio interior con ` 15px 12px `. |
| 709 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 711 | ` .bvm-yellow { ` | Abre el bloque de estilos del selector ` .bvm-yellow `. |
| 712 | ` padding: 9px 14px; ` | Configura el espacio interior con ` 9px 14px `. |
| 713 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 715 | ` .bvm-record b { ` | Abre el bloque de estilos del selector ` .bvm-record b `. |
| 716 | ` font-size: 12px; ` | Configura el tamaño del texto con ` 12px `. |
| 717 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 718 | ` } ` | Abre o cierra los delimitadores de la estructura. |
