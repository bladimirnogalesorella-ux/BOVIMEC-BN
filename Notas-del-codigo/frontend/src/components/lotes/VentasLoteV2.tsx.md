# frontend/src/components/lotes/VentasLoteV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/VentasLoteV2.tsx)

2.344 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState, type FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` AlertCircle, CheckCircle2, LoaderCircle, Minus, MoreVertical, ` | Incluye ` AlertCircle, CheckCircle2, LoaderCircle, Minus, MoreVertical ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` Plus, Printer, RefreshCw, Search, Share2, ShoppingCart, ` | Incluye ` Plus, Printer, RefreshCw, Search, Share2, ShoppingCart ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Truck, Wallet, X, ` | Incluye ` Truck, Wallet, X ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 9 | ` const API = ""; ` | Declara ` API ` y le asigna ` "" `. |
| 11 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 12 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 13 | ` vista?: "ventas" \| "ingresos"; ` | Define la propiedad opcional ` vista ` mediante ` "ventas" \| "ingresos" `. |
| 14 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 16 | ` type Comprador = { ` | Declara un tipo con el nombre ` Comprador `. |
| 17 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 18 | ` nombres: string; ` | Especifica el valor o tipo de ` nombres ` mediante ` string `. |
| 19 | ` apellidos: string; ` | Especifica el valor o tipo de ` apellidos ` mediante ` string `. |
| 20 | ` telefono: string; ` | Especifica el valor o tipo de ` telefono ` mediante ` string `. |
| 21 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 22 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 24 | ` type Venta = { ` | Declara un tipo con el nombre ` Venta `. |
| 25 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 26 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 27 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 28 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 29 | ` total: string; ` | Especifica el valor o tipo de ` total ` mediante ` string `. |
| 30 | ` comprador: { ` | Especifica el valor o tipo de ` comprador ` mediante ` { `. |
| 31 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 32 | ` nombres: string; ` | Especifica el valor o tipo de ` nombres ` mediante ` string `. |
| 33 | ` apellidos: string; ` | Especifica el valor o tipo de ` apellidos ` mediante ` string `. |
| 34 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 35 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 37 | ` type Movimiento = { ` | Declara un tipo con el nombre ` Movimiento `. |
| 38 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 39 | ` tipo: string; ` | Especifica el valor o tipo de ` tipo ` mediante ` string `. |
| 40 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 41 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 42 | ` ventaId: string \| null; ` | Especifica el valor o tipo de ` ventaId ` mediante ` string \| null `. |
| 43 | ` estadoVenta: string \| null; ` | Especifica el valor o tipo de ` estadoVenta ` mediante ` string \| null `. |
| 44 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` type Resumen = { ` | Declara un tipo con el nombre ` Resumen `. |
| 47 | ` cantidadInicial: number; ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` number `. |
| 48 | ` bajas: number; ` | Especifica el valor o tipo de ` bajas ` mediante ` number `. |
| 49 | ` ventasConfirmadas: number; ` | Especifica el valor o tipo de ` ventasConfirmadas ` mediante ` number `. |
| 50 | ` ventasPendientes: number; ` | Especifica el valor o tipo de ` ventasPendientes ` mediante ` number `. |
| 51 | ` cabezasActuales: number; ` | Especifica el valor o tipo de ` cabezasActuales ` mediante ` number `. |
| 52 | ` modoCompatible: boolean; ` | Especifica el valor o tipo de ` modoCompatible ` mediante ` boolean `. |
| 53 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 55 | ` type Balance = { ` | Declara un tipo con el nombre ` Balance `. |
| 56 | ` ventaId: string; ` | Especifica el valor o tipo de ` ventaId ` mediante ` string `. |
| 57 | ` cantidadVendida: number; ` | Especifica el valor o tipo de ` cantidadVendida ` mediante ` number `. |
| 58 | ` cantidadEntregada: number; ` | Especifica el valor o tipo de ` cantidadEntregada ` mediante ` number `. |
| 59 | ` cantidadPendienteEntrega: number; ` | Especifica el valor o tipo de ` cantidadPendienteEntrega ` mediante ` number `. |
| 60 | ` totalVenta: string; ` | Especifica el valor o tipo de ` totalVenta ` mediante ` string `. |
| 61 | ` cobrado: string; ` | Especifica el valor o tipo de ` cobrado ` mediante ` string `. |
| 62 | ` pendienteCobro: string; ` | Especifica el valor o tipo de ` pendienteCobro ` mediante ` string `. |
| 63 | ` pagada: boolean; ` | Especifica el valor o tipo de ` pagada ` mediante ` boolean `. |
| 64 | ` entregada: boolean; ` | Especifica el valor o tipo de ` entregada ` mediante ` boolean `. |
| 65 | ` entregaProgramada: { ` | Especifica el valor o tipo de ` entregaProgramada ` mediante ` { `. |
| 66 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 67 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 68 | ` lugar: string; ` | Especifica el valor o tipo de ` lugar ` mediante ` string `. |
| 69 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 70 | ` } \| null; ` | Completa la declaración o expresión en ` Balance ` con el fragmento indicado. |
| 71 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` type Datos = { ` | Declara un tipo con el nombre ` Datos `. |
| 74 | ` resumenCabezasLoteV2: Resumen; ` | Especifica el valor o tipo de ` resumenCabezasLoteV2 ` mediante ` Resumen `. |
| 75 | ` movimientosCabezasLoteV2: Movimiento[]; ` | Especifica el valor o tipo de ` movimientosCabezasLoteV2 ` mediante ` Movimiento[] `. |
| 76 | ` balancesVentasCabezasLoteV2: Balance[]; ` | Especifica el valor o tipo de ` balancesVentasCabezasLoteV2 ` mediante ` Balance[] `. |
| 77 | ` ventasAdministrativas: Venta[]; ` | Especifica el valor o tipo de ` ventasAdministrativas ` mediante ` Venta[] `. |
| 78 | ` compradoresAdministrativos: Comprador[]; ` | Especifica el valor o tipo de ` compradoresAdministrativos ` mediante ` Comprador[] `. |
| 79 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` type Resultado = { ` | Declara un tipo con el nombre ` Resultado `. |
| 82 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 83 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 84 | ` ventaId?: string \| null; ` | Define la propiedad opcional ` ventaId ` mediante ` string \| null `. |
| 85 | ` compradorId?: number \| null; ` | Define la propiedad opcional ` compradorId ` mediante ` number \| null `. |
| 86 | ` registroId?: string \| null; ` | Define la propiedad opcional ` registroId ` mediante ` string \| null `. |
| 87 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` type Historial = { ` | Declara un tipo con el nombre ` Historial `. |
| 90 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 91 | ` cobros: { ` | Especifica el valor o tipo de ` cobros ` mediante ` { `. |
| 92 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 93 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 94 | ` monto: string; ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 95 | ` medio: string; ` | Especifica el valor o tipo de ` medio ` mediante ` string `. |
| 96 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 97 | ` }[]; ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` entregas: { ` | Especifica el valor o tipo de ` entregas ` mediante ` { `. |
| 99 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 100 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 101 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 102 | ` lugar: string; ` | Especifica el valor o tipo de ` lugar ` mediante ` string `. |
| 103 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 104 | ` }[]; ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` type Registro = { ` | Declara un tipo con el nombre ` Registro `. |
| 108 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 109 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 110 | ` fechaRegistro: string; ` | Especifica el valor o tipo de ` fechaRegistro ` mediante ` string `. |
| 111 | ` comprador: string; ` | Especifica el valor o tipo de ` comprador ` mediante ` string `. |
| 112 | ` ganadoCodigo: string; ` | Especifica el valor o tipo de ` ganadoCodigo ` mediante ` string `. |
| 113 | ` ganadoNombre: string; ` | Especifica el valor o tipo de ` ganadoNombre ` mediante ` string `. |
| 114 | ` precioVenta: string; ` | Especifica el valor o tipo de ` precioVenta ` mediante ` string `. |
| 115 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` type Individuales = { ` | Declara un tipo con el nombre ` Individuales `. |
| 118 | ` totalVentas: number; ` | Especifica el valor o tipo de ` totalVentas ` mediante ` number `. |
| 119 | ` animalesVendidos: number; ` | Especifica el valor o tipo de ` animalesVendidos ` mediante ` number `. |
| 120 | ` importeVendido: string; ` | Especifica el valor o tipo de ` importeVendido ` mediante ` string `. |
| 121 | ` registros: Registro[]; ` | Especifica el valor o tipo de ` registros ` mediante ` Registro[] `. |
| 122 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 124 | ` type Filtro = "TODAS" \| "ENCARGOS" \| "DEBEN" \| "PAGADAS"; ` | Declara un tipo con el nombre ` Filtro `. |
| 125 | ` type Precio = "CABEZA" \| "KG" \| "TOTAL"; ` | Declara un tipo con el nombre ` Precio `. |
| 127 | ` // ============================================== ` | Comentario o separador visual del código. |
| 128 | ` // CONSULTAS Y MUTACIONES GRAPHQL ` | Comentario que describe ` CONSULTAS Y MUTACIONES GRAPHQL `. |
| 129 | ` // ============================================== ` | Comentario o separador visual del código. |
| 131 | `` const LISTAR = ` `` | Declara ` LISTAR ` y le asigna `` ` ``. |
| 132 | ` query ($id: ID!) { ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 133 | ` resumenCabezasLoteV2(loteId: $id) { ` | Invoca ` resumenCabezasLoteV2 ` con los argumentos indicados. |
| 134 | ` cantidadInicial ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 135 | ` bajas ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 136 | ` ventasConfirmadas ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 137 | ` ventasPendientes ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 138 | ` cabezasActuales ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 139 | ` modoCompatible ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 140 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` movimientosCabezasLoteV2(loteId: $id) { ` | Invoca ` movimientosCabezasLoteV2 ` con los argumentos indicados. |
| 142 | ` id tipo cantidad fecha ventaId estadoVenta ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 143 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` balancesVentasCabezasLoteV2(loteId: $id) { ` | Invoca ` balancesVentasCabezasLoteV2 ` con los argumentos indicados. |
| 145 | ` ventaId ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 146 | ` cantidadVendida ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 147 | ` cantidadEntregada ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 148 | ` cantidadPendienteEntrega ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 149 | ` totalVenta ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 150 | ` cobrado ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 151 | ` pendienteCobro ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 152 | ` pagada ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 153 | ` entregada ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 154 | ` entregaProgramada { fecha cantidad lugar observacion } ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 155 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 156 | ` ventasAdministrativas { ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 157 | ` id numeroVenta fecha estado total ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 158 | ` comprador { id nombres apellidos } ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` compradoresAdministrativos { ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 161 | ` id nombres apellidos telefono estado ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 162 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 163 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 164 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 166 | `` const CREAR = ` `` | Declara ` CREAR ` y le asigna `` ` ``. |
| 167 | ` mutation ( ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 168 | ` $lote: ID! ` | Especifica el valor o tipo de ` $lote ` mediante ` ID! `. |
| 169 | ` $comprador: Int! ` | Especifica el valor o tipo de ` $comprador ` mediante ` Int! `. |
| 170 | ` $cantidad: Int! ` | Especifica el valor o tipo de ` $cantidad ` mediante ` Int! `. |
| 171 | ` $precio: String! ` | Especifica el valor o tipo de ` $precio ` mediante ` String! `. |
| 172 | ` $nota: String! ` | Especifica el valor o tipo de ` $nota ` mediante ` String! `. |
| 173 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` registrarVentaCabezasLoteV2( ` | Invoca ` registrarVentaCabezasLoteV2 ` con los argumentos indicados. |
| 175 | ` loteId: $lote ` | Especifica el valor o tipo de ` loteId ` mediante ` $lote `. |
| 176 | ` compradorId: $comprador ` | Especifica el valor o tipo de ` compradorId ` mediante ` $comprador `. |
| 177 | ` cantidad: $cantidad ` | Especifica el valor o tipo de ` cantidad ` mediante ` $cantidad `. |
| 178 | ` precioTotal: $precio ` | Especifica el valor o tipo de ` precioTotal ` mediante ` $precio `. |
| 179 | ` observacion: $nota ` | Especifica el valor o tipo de ` observacion ` mediante ` $nota `. |
| 180 | ` ) { exito mensaje ventaId } ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 182 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 184 | `` const CONFIRMAR = ` `` | Declara ` CONFIRMAR ` y le asigna `` ` ``. |
| 185 | ` mutation ($id: ID!) { ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 186 | ` confirmarVentaCabezasLoteV2(ventaId: $id) { ` | Invoca ` confirmarVentaCabezasLoteV2 ` con los argumentos indicados. |
| 187 | ` exito mensaje ventaId ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 188 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 189 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 190 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 192 | `` const CANCELAR = ` `` | Declara ` CANCELAR ` y le asigna `` ` ``. |
| 193 | ` mutation ($id: ID!, $motivo: String!) { ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 194 | ` cancelarVentaCabezasLoteV2( ` | Invoca ` cancelarVentaCabezasLoteV2 ` con los argumentos indicados. |
| 195 | ` ventaId: $id ` | Especifica el valor o tipo de ` ventaId ` mediante ` $id `. |
| 196 | ` motivo: $motivo ` | Especifica el valor o tipo de ` motivo ` mediante ` $motivo `. |
| 197 | ` ) { exito mensaje ventaId } ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 198 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 199 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 201 | `` const COMPRADOR = ` `` | Declara ` COMPRADOR ` y le asigna `` ` ``. |
| 202 | ` mutation ($datos: RegistroCompradorInput!) { ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 203 | ` crearComprador(datos: $datos) { ` | Invoca ` crearComprador ` con los argumentos indicados. |
| 204 | ` exito mensaje compradorId ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 205 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 206 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 207 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 209 | `` const COBRAR = ` `` | Declara ` COBRAR ` y le asigna `` ` ``. |
| 210 | ` mutation ( ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 211 | ` $id: ID! ` | Especifica el valor o tipo de ` $id ` mediante ` ID! `. |
| 212 | ` $monto: String! ` | Especifica el valor o tipo de ` $monto ` mediante ` String! `. |
| 213 | ` $medio: String! ` | Especifica el valor o tipo de ` $medio ` mediante ` String! `. |
| 214 | ` $fecha: Date! ` | Especifica el valor o tipo de ` $fecha ` mediante ` Date! `. |
| 215 | ` $observacion: String! ` | Especifica el valor o tipo de ` $observacion ` mediante ` String! `. |
| 216 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 217 | ` registrarCobroVentaCabezasV2( ` | Invoca ` registrarCobroVentaCabezasV2 ` con los argumentos indicados. |
| 218 | ` ventaId: $id ` | Especifica el valor o tipo de ` ventaId ` mediante ` $id `. |
| 219 | ` monto: $monto ` | Especifica el valor o tipo de ` monto ` mediante ` $monto `. |
| 220 | ` medio: $medio ` | Especifica el valor o tipo de ` medio ` mediante ` $medio `. |
| 221 | ` fecha: $fecha ` | Especifica el valor o tipo de ` fecha ` mediante ` $fecha `. |
| 222 | ` observacion: $observacion ` | Especifica el valor o tipo de ` observacion ` mediante ` $observacion `. |
| 223 | ` ) { exito mensaje registroId } ` | Completa la declaración o expresión en ` Precio ` con el fragmento indicado. |
| 224 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 225 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` function consultaEntrega( ` | Declara una función con el nombre ` consultaEntrega `. |
| 228 | ` mutacion: "registrarEntregaVentaCabezasV2" \| "programarEntregaVentaCabezasV2" ` | Especifica el valor o tipo de ` mutacion ` mediante ` "registrarEntregaVentaCabezasV2" \| "programarEntregaVentaCabezasV2" `. |
| 229 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 230 | `` return ` `` | Devuelve `` ` `` al llamador. |
| 231 | ` mutation ( ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 232 | ` $id: ID! ` | Especifica el valor o tipo de ` $id ` mediante ` ID! `. |
| 233 | ` $cantidad: Int! ` | Especifica el valor o tipo de ` $cantidad ` mediante ` Int! `. |
| 234 | ` $fecha: Date! ` | Especifica el valor o tipo de ` $fecha ` mediante ` Date! `. |
| 235 | ` $lugar: String! ` | Especifica el valor o tipo de ` $lugar ` mediante ` String! `. |
| 236 | ` $observacion: String! ` | Especifica el valor o tipo de ` $observacion ` mediante ` String! `. |
| 237 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 238 | ` movimiento: ${mutacion}( ` | Especifica el valor o tipo de ` movimiento ` mediante ` ${mutacion}( `. |
| 239 | ` ventaId: $id ` | Especifica el valor o tipo de ` ventaId ` mediante ` $id `. |
| 240 | ` cantidad: $cantidad ` | Especifica el valor o tipo de ` cantidad ` mediante ` $cantidad `. |
| 241 | ` fecha: $fecha ` | Especifica el valor o tipo de ` fecha ` mediante ` $fecha `. |
| 242 | ` lugar: $lugar ` | Especifica el valor o tipo de ` lugar ` mediante ` $lugar `. |
| 243 | ` observacion: $observacion ` | Especifica el valor o tipo de ` observacion ` mediante ` $observacion `. |
| 244 | ` ) { exito mensaje registroId } ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 245 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 246 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` const ENTREGAR = consultaEntrega("registrarEntregaVentaCabezasV2"); ` | Invoca ` consultaEntrega ` con los argumentos indicados y guarda el resultado en ` ENTREGAR `. |
| 250 | ` const PROGRAMAR_ENTREGA = consultaEntrega("programarEntregaVentaCabezasV2"); ` | Invoca ` consultaEntrega ` con los argumentos indicados y guarda el resultado en ` PROGRAMAR_ENTREGA `. |
| 251 | `` const CANCELAR_PROGRAMACION = ` `` | Declara ` CANCELAR_PROGRAMACION ` y le asigna `` ` ``. |
| 252 | ` mutation ($id: ID!) { ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 253 | ` cancelarProgramacionEntregaVentaCabezasV2(ventaId: $id) { exito mensaje } ` | Invoca ` cancelarProgramacionEntregaVentaCabezasV2 ` con los argumentos indicados. |
| 254 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 255 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 257 | `` const HISTORIAL = ` `` | Declara ` HISTORIAL ` y le asigna `` ` ``. |
| 258 | ` query ($id: ID!) { ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 259 | ` historialVentaCabezasV2(ventaId: $id) { ` | Invoca ` historialVentaCabezasV2 ` con los argumentos indicados. |
| 260 | ` observacion ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 261 | ` cobros { id fecha monto medio observacion } ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 262 | ` entregas { id fecha cantidad lugar observacion } ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 263 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 265 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 267 | `` const INDIVIDUALES = ` `` | Declara ` INDIVIDUALES ` y le asigna `` ` ``. |
| 268 | ` query ($lote: ID!, $inicio: Date!, $fin: Date!) { ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 269 | ` ventasConfirmadasLoteV2( ` | Invoca ` ventasConfirmadasLoteV2 ` con los argumentos indicados. |
| 270 | ` loteId: $lote ` | Especifica el valor o tipo de ` loteId ` mediante ` $lote `. |
| 271 | ` fechaInicio: $inicio ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` $inicio `. |
| 272 | ` fechaFin: $fin ` | Especifica el valor o tipo de ` fechaFin ` mediante ` $fin `. |
| 273 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 274 | ` totalVentas ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 275 | ` animalesVendidos ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 276 | ` importeVendido ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 277 | ` registros { ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 278 | ` id numeroVenta fechaRegistro comprador ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 279 | ` ganadoCodigo ganadoNombre precioVenta ` | Completa la declaración o expresión en ` consultaEntrega ` con el fragmento indicado. |
| 280 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 281 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 283 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 285 | ` // ============================================== ` | Comentario o separador visual del código. |
| 286 | ` // UTILIDADES ` | Comentario que describe ` UTILIDADES `. |
| 287 | ` // ============================================== ` | Comentario o separador visual del código. |
| 289 | ` function dinero(n: number \| string): string { ` | Declara una función con el nombre ` dinero `. |
| 290 | ` const numero = Number(n); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 291 | ` if (!Number.isFinite(numero)) return "—"; ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) return "—"; `. |
| 293 | `` return `Bs ${numero.toLocaleString("es-BO", { `` | Devuelve `` `Bs ${numero.toLocaleString("es-BO", { `` al llamador. |
| 294 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 295 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 296 | `` })}`; `` | Abre o cierra los delimitadores de la estructura. |
| 297 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 299 | ` function fecha(s: string): string { ` | Declara una función con el nombre ` fecha `. |
| 300 | ` if (!/^\d{4}-\d\d-\d\d/.test(s)) return s; ` | Decide si ejecuta la rama según ` (!/^\d{4}-\d\d-\d\d/.test(s)) return s; `. |
| 301 | `` return `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}`; `` | Devuelve `` `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}` `` al llamador. |
| 302 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` function fechaBolivia(instant: Date): string { ` | Declara una función con el nombre ` fechaBolivia `. |
| 305 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 306 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 307 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 308 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 309 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 310 | ` }).formatToParts(instant); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 312 | ` const valor = (tipo: string) => ` | Declara ` valor ` y le asigna ` (tipo: string) => `. |
| 313 | ` partes.find((p) => p.type === tipo)?.value ?? ""; ` | Invoca ` partes.find ` con los argumentos indicados. |
| 315 | `` return `${valor("year")}-${valor("month")}-${valor("day")}`; `` | Devuelve `` `${valor("year")}-${valor("month")}-${valor("day")}` `` al llamador. |
| 316 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 318 | ` function hoy(): string { ` | Declara una función con el nombre ` hoy `. |
| 319 | ` return fechaBolivia(new Date()); ` | Devuelve ` fechaBolivia(new Date()) ` al llamador. |
| 320 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 322 | ` function valido(s: string): boolean { ` | Declara una función con el nombre ` valido `. |
| 323 | ` return /^\d+(\.\d{1,2})?$/.test(s) && Number(s) > 0; ` | Devuelve ` /^\d+(\.\d{1,2})?$/.test(s) && Number(s) > 0 ` al llamador. |
| 324 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 326 | ` async function graphql<T>( ` | Declara una función con el nombre ` graphql `. |
| 327 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 328 | ` variables: Record<string, unknown>, ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> `. |
| 329 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 330 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 331 | `` const cs = await fetch(`${API}/api/auth/csrf/`, { `` | Realiza la solicitud HTTP indicada y guarda el resultado en ` cs `. |
| 332 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 333 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 334 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 336 | ` if (!cs.ok) { ` | Decide si ejecuta la rama según ` (!cs.ok) `. |
| 337 | ` throw new Error("No se pudo iniciar la sesión CSRF."); ` | Interrumpe la operación con ` new Error("No se pudo iniciar la sesión CSRF."); `. |
| 338 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 340 | ` const body = (await cs.json()) as { ` | Invoca ` cs.json ` con los argumentos indicados y guarda el resultado en ` body `. |
| 341 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 342 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 343 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 345 | ` const cookie = document.cookie ` | Declara ` cookie ` y le asigna ` document.cookie `. |
| 346 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 347 | ` .map((x) => x.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 348 | ` .find((x) => x.startsWith("csrftoken=")); ` | Invoca ` .find ` con los argumentos indicados. |
| 350 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 351 | ` (cookie ? decodeURIComponent(cookie.slice(10)) : "") \|\| ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 352 | ` body.csrfToken \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 353 | ` body.csrf_token; ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 355 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 356 | ` throw new Error("No se encontró el token CSRF."); ` | Interrumpe la operación con ` new Error("No se encontró el token CSRF."); `. |
| 357 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 359 | `` const respuesta = await fetch(`${API}/graphql/`, { `` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 360 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 361 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 362 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 363 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 364 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 365 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 366 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 367 | ` body: JSON.stringify({ query, variables }), ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ query, variables }) `. |
| 368 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` if (!(respuesta.headers.get("content-type") ?? "").includes("json")) { ` | Decide si ejecuta la rama según ` (!(respuesta.headers.get("content-type") ?? "").includes("json")) `. |
| 371 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 372 | `` `Django respondió HTTP ${respuesta.status} sin JSON.` `` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 373 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 374 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 376 | ` const json = (await respuesta.json()) as { ` | Invoca ` respuesta.json ` con los argumentos indicados y guarda el resultado en ` json `. |
| 377 | ` data?: T; ` | Define la propiedad opcional ` data ` mediante ` T `. |
| 378 | ` errors?: { message: string }[]; ` | Define la propiedad opcional ` errors ` mediante ` { message: string }[] `. |
| 379 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 381 | ` if (json.errors?.length) { ` | Decide si ejecuta la rama según ` (json.errors?.length) `. |
| 382 | ` throw new Error(json.errors.map((e) => e.message).join("; ")); ` | Interrumpe la operación con ` new Error(json.errors.map((e) => e.message).join("; ")); `. |
| 383 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 385 | ` if (!respuesta.ok \|\| !json.data) { ` | Decide si ejecuta la rama según ` (!respuesta.ok \|\| !json.data) `. |
| 386 | `` throw new Error(`Error GraphQL HTTP ${respuesta.status}.`); `` | Interrumpe la operación con `` new Error(`Error GraphQL HTTP ${respuesta.status}.`); ``. |
| 387 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` return json.data; ` | Devuelve ` json.data ` al llamador. |
| 390 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 392 | ` const campo = ` | Declara ` campo ` con el tipo o valor que sigue. |
| 393 | ` "w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500"; ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 395 | ` const boton = ` | Declara ` boton ` con el tipo o valor que sigue. |
| 396 | ` "rounded-xl px-4 py-3 text-sm font-bold disabled:opacity-40"; ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 398 | ` // ============================================== ` | Comentario o separador visual del código. |
| 399 | ` // DETALLE Y COMPROBANTE INTEGRADOS ` | Comentario que describe ` DETALLE Y COMPROBANTE INTEGRADOS `. |
| 400 | ` // ============================================== ` | Comentario o separador visual del código. |
| 402 | ` function DetalleVenta({ ` | Declara una función con el nombre ` DetalleVenta `. |
| 403 | ` venta, ` | Incluye ` venta ` en la lista de elementos, argumentos o campos actual. |
| 404 | ` movimiento, ` | Incluye ` movimiento ` en la lista de elementos, argumentos o campos actual. |
| 405 | ` balance, ` | Incluye ` balance ` en la lista de elementos, argumentos o campos actual. |
| 406 | ` cerrar, ` | Incluye ` cerrar ` en la lista de elementos, argumentos o campos actual. |
| 407 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 408 | ` venta: Venta; ` | Especifica el valor o tipo de ` venta ` mediante ` Venta `. |
| 409 | ` movimiento: Movimiento; ` | Especifica el valor o tipo de ` movimiento ` mediante ` Movimiento `. |
| 410 | ` balance?: Balance; ` | Define la propiedad opcional ` balance ` mediante ` Balance `. |
| 411 | ` cerrar: () => void; ` | Especifica el valor o tipo de ` cerrar ` mediante ` () => void `. |
| 412 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 413 | ` const [historial, setHistorial] = useState<Historial \| null>(null); ` | Declara ` [historial, setHistorial] ` y le asigna ` useState<Historial \| null>(null) `. |
| 414 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 415 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 417 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 418 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 420 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 421 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 422 | ` setHistorial(null); ` | Invoca ` setHistorial ` con los argumentos indicados. |
| 424 | ` void graphql<{ historialVentaCabezasV2: Historial }>( ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 425 | ` HISTORIAL, ` | Incluye ` HISTORIAL ` en la lista de elementos, argumentos o campos actual. |
| 426 | ` { id: venta.id }, ` | Incluye ` { id: venta.id } ` en la lista de elementos, argumentos o campos actual. |
| 427 | ` controller.signal ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 428 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 429 | ` .then((respuesta) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 430 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 431 | ` setHistorial(respuesta.historialVentaCabezasV2); ` | Invoca ` setHistorial ` con los argumentos indicados. |
| 432 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 433 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 434 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 435 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 436 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 437 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 438 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 439 | ` : "No se pudo consultar el historial." ` | Continúa la expresión con ` : "No se pudo consultar el historial." `. |
| 440 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 441 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 442 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 443 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 444 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 445 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 446 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 447 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 449 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 450 | ` }, [venta.id]); ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 452 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 453 | ` <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 sm:items-center sm:p-4"> ` | Agrupa elementos en un contenedor. |
| 454 | ` <style> ` | Abre el elemento ` style `. |
| 455 | `` {` `` | Abre o cierra los delimitadores de la estructura. |
| 456 | ` @media print { ` | Aporta texto o contenido al elemento abierto. |
| 457 | ` @page { margin: 14mm; } ` | Aporta texto o contenido al elemento abierto. |
| 459 | ` body * { visibility: hidden !important; } ` | Aporta texto o contenido al elemento abierto. |
| 461 | ` #bovimec-comprobante, ` | Comentario que describe ` bovimec-comprobante, `. |
| 462 | ` #bovimec-comprobante * { ` | Comentario que describe ` bovimec-comprobante * { `. |
| 463 | ` visibility: visible !important; ` | Especifica el valor o tipo de ` visibility ` mediante ` visible !important `. |
| 464 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 466 | ` #bovimec-comprobante { ` | Comentario que describe ` bovimec-comprobante { `. |
| 467 | ` position: absolute !important; ` | Especifica el valor o tipo de ` position ` mediante ` absolute !important `. |
| 468 | ` top: 0 !important; ` | Especifica el valor o tipo de ` top ` mediante ` 0 !important `. |
| 469 | ` left: 0 !important; ` | Especifica el valor o tipo de ` left ` mediante ` 0 !important `. |
| 470 | ` width: 100% !important; ` | Especifica el valor o tipo de ` width ` mediante ` 100% !important `. |
| 471 | ` max-height: none !important; ` | Especifica el valor o tipo de ` max-height ` mediante ` none !important `. |
| 472 | ` overflow: visible !important; ` | Especifica el valor o tipo de ` overflow ` mediante ` visible !important `. |
| 473 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 475 | ` .no-imprimir { display: none !important; } ` | Continúa la expresión con ` .no-imprimir { display: none !important; } `. |
| 476 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 477 | `` `} `` | Abre o cierra los delimitadores de la estructura. |
| 478 | ` </style> ` | Cierra el elemento ` style `. |
| 480 | ` <div ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 481 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 482 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 483 | ` aria-label="Detalle de venta" ` | Proporciona un nombre accesible mediante ` "Detalle de venta" `. |
| 484 | ` className="max-h-[95vh] w-full max-w-lg overflow-auto rounded-t-3xl bg-white p-5 sm:rounded-3xl" ` | Aplica clases de estilo mediante ` "max-h-[95vh] w-full max-w-lg overflow-auto rounded-t-3xl bg-white p-5 sm:rounded-3xl" `. |
| 485 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 486 | ` <div className="no-imprimir mb-4 flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 487 | ` <strong>Detalle y comprobante</strong> ` | Abre el elemento ` strong `. |
| 488 | ` <button type="button" onClick={cerrar} aria-label="Cerrar"> ` | Presenta un botón de acción. |
| 489 | ` <X /> ` | Renderiza el componente ` X `. |
| 490 | ` </button> ` | Cierra el elemento ` button `. |
| 491 | ` </div> ` | Cierra el elemento ` div `. |
| 493 | ` <article ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 494 | ` id="bovimec-comprobante" ` | Asigna o pasa ` "bovimec-comprobante" ` al nombre ` id `. |
| 495 | ` className="space-y-4 rounded-xl border p-5" ` | Aplica clases de estilo mediante ` "space-y-4 rounded-xl border p-5" `. |
| 496 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 497 | ` <div className="border-b pb-3 text-center"> ` | Agrupa elementos en un contenedor. |
| 498 | ` <h3 className="text-2xl font-black">BoviMec-V2</h3> ` | Abre el elemento ` h3 `. |
| 499 | ` <p className="text-xs"> ` | Añade un párrafo. |
| 500 | ` Comprobante informativo · {venta.numeroVenta} ` | Aporta texto o contenido al elemento abierto. |
| 501 | ` </p> ` | Cierra el elemento ` p `. |
| 502 | ` </div> ` | Cierra el elemento ` div `. |
| 504 | ` <div className="text-sm"> ` | Agrupa elementos en un contenedor. |
| 505 | ` <p> ` | Añade un párrafo. |
| 506 | ` <b>Cliente:</b> {venta.comprador.nombres}{" "} ` | Abre el elemento ` b `. |
| 507 | ` {venta.comprador.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 508 | ` </p> ` | Cierra el elemento ` p `. |
| 509 | ` <p><b>Fecha:</b> {fecha(fechaBolivia(new Date(venta.fecha)))}</p> ` | Añade un párrafo. |
| 510 | ` <p><b>Estado:</b> {venta.estado}</p> ` | Añade un párrafo. |
| 511 | ` <p><b>Bovinos:</b> {movimiento.cantidad}</p> ` | Añade un párrafo. |
| 512 | ` <p><b>Total:</b> {dinero(venta.total)}</p> ` | Añade un párrafo. |
| 513 | ` </div> ` | Cierra el elemento ` div `. |
| 515 | ` <div className="grid grid-cols-2 gap-2 text-sm"> ` | Agrupa elementos en un contenedor. |
| 516 | ` <div className="rounded-xl bg-emerald-50 p-3"> ` | Agrupa elementos en un contenedor. |
| 517 | ` Cobrado ` | Aporta texto o contenido al elemento abierto. |
| 518 | ` <b className="block"> ` | Abre el elemento ` b `. |
| 519 | ` {balance ? dinero(balance.cobrado) : "—"} ` | Invoca ` dinero ` con los argumentos indicados. |
| 520 | ` </b> ` | Cierra el elemento ` b `. |
| 521 | ` </div> ` | Cierra el elemento ` div `. |
| 523 | ` <div className="rounded-xl bg-amber-50 p-3"> ` | Agrupa elementos en un contenedor. |
| 524 | ` Por cobrar ` | Aporta texto o contenido al elemento abierto. |
| 525 | ` <b className="block"> ` | Abre el elemento ` b `. |
| 526 | ` {balance ? dinero(balance.pendienteCobro) : "—"} ` | Invoca ` dinero ` con los argumentos indicados. |
| 527 | ` </b> ` | Cierra el elemento ` b `. |
| 528 | ` </div> ` | Cierra el elemento ` div `. |
| 530 | ` <div className="rounded-xl bg-slate-50 p-3"> ` | Agrupa elementos en un contenedor. |
| 531 | ` Entregados ` | Aporta texto o contenido al elemento abierto. |
| 532 | ` <b className="block"> ` | Abre el elemento ` b `. |
| 533 | ` {balance?.cantidadEntregada ?? "—"} ` | Aporta texto o contenido al elemento abierto. |
| 534 | ` </b> ` | Cierra el elemento ` b `. |
| 535 | ` </div> ` | Cierra el elemento ` div `. |
| 537 | ` <div className="rounded-xl bg-slate-50 p-3"> ` | Agrupa elementos en un contenedor. |
| 538 | ` Por entregar ` | Aporta texto o contenido al elemento abierto. |
| 539 | ` <b className="block"> ` | Abre el elemento ` b `. |
| 540 | ` {balance?.cantidadPendienteEntrega ?? "—"} ` | Aporta texto o contenido al elemento abierto. |
| 541 | ` </b> ` | Cierra el elemento ` b `. |
| 542 | ` </div> ` | Cierra el elemento ` div `. |
| 543 | ` </div> ` | Cierra el elemento ` div `. |
| 545 | ` {cargando && ( ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 546 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 547 | ` Cargando movimientos... ` | Aporta texto o contenido al elemento abierto. |
| 548 | ` </p> ` | Cierra el elemento ` p `. |
| 549 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 551 | ` {error && ( ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 552 | ` <p className="text-sm text-amber-700"> ` | Añade un párrafo. |
| 553 | ` Historial desglosado no disponible: {error} ` | Aporta texto o contenido al elemento abierto. |
| 554 | ` </p> ` | Cierra el elemento ` p `. |
| 555 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 557 | ` {historial && ( ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 558 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 559 | ` {historial.observacion && ( ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 560 | ` <p className="whitespace-pre-wrap text-sm"> ` | Añade un párrafo. |
| 561 | ` {historial.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 562 | ` </p> ` | Cierra el elemento ` p `. |
| 563 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 565 | ` <h4 className="font-bold">Pagos y abonos</h4> ` | Abre el elemento ` h4 `. |
| 567 | ` {historial.cobros.length === 0 && ( ` | Aporta texto o contenido al elemento abierto. |
| 568 | ` <p className="text-sm">Sin pagos registrados</p> ` | Añade un párrafo. |
| 569 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 571 | ` {historial.cobros.map((c) => ( ` | Transforma cada elemento mediante la función indicada. |
| 572 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 573 | ` key={c.id} ` | Identifica el elemento dentro de la lista de React mediante ` {c.id} `. |
| 574 | ` className="flex justify-between border-b py-2 text-sm" ` | Aplica clases de estilo mediante ` "flex justify-between border-b py-2 text-sm" `. |
| 575 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 576 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 577 | ` {fecha(c.fecha)} · {c.medio} ` | Invoca ` fecha ` con los argumentos indicados. |
| 578 | ` <small className="block text-slate-500"> ` | Abre el elemento ` small `. |
| 579 | ` {c.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 580 | ` </small> ` | Cierra el elemento ` small `. |
| 581 | ` </span> ` | Cierra el elemento ` span `. |
| 582 | ` <b>{dinero(c.monto)}</b> ` | Abre el elemento ` b `. |
| 583 | ` </div> ` | Cierra el elemento ` div `. |
| 584 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 586 | ` <h4 className="font-bold">Entregas</h4> ` | Abre el elemento ` h4 `. |
| 588 | ` {historial.entregas.length === 0 && ( ` | Aporta texto o contenido al elemento abierto. |
| 589 | ` <p className="text-sm">Sin entregas registradas</p> ` | Añade un párrafo. |
| 590 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 592 | ` {historial.entregas.map((e) => ( ` | Transforma cada elemento mediante la función indicada. |
| 593 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 594 | ` key={e.id} ` | Identifica el elemento dentro de la lista de React mediante ` {e.id} `. |
| 595 | ` className="flex justify-between border-b py-2 text-sm" ` | Aplica clases de estilo mediante ` "flex justify-between border-b py-2 text-sm" `. |
| 596 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 597 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 598 | ` {fecha(e.fecha)} · {e.lugar} ` | Invoca ` fecha ` con los argumentos indicados. |
| 599 | ` <small className="block text-slate-500"> ` | Abre el elemento ` small `. |
| 600 | ` {e.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 601 | ` </small> ` | Cierra el elemento ` small `. |
| 602 | ` </span> ` | Cierra el elemento ` span `. |
| 603 | ` <b>{e.cantidad} cabezas</b> ` | Abre el elemento ` b `. |
| 604 | ` </div> ` | Cierra el elemento ` div `. |
| 605 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 606 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 607 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 609 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 610 | ` Comprobante informativo. No sustituye una factura fiscal. ` | Aporta texto o contenido al elemento abierto. |
| 611 | ` </p> ` | Cierra el elemento ` p `. |
| 613 | ` <button ` | Completa la declaración o expresión en ` DetalleVenta ` con el fragmento indicado. |
| 614 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 615 | ` onClick={() => window.print()} ` | Define la acción al pulsar mediante ` {() => window.print()} `. |
| 616 | `` className={`no-imprimir ${boton} bg-yellow-200`} `` | Aplica clases de estilo mediante `` {`no-imprimir ${boton} bg-yellow-200`} ``. |
| 617 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 618 | ` <Printer className="mr-2 inline" size={17} /> ` | Renderiza el componente ` Printer `. |
| 619 | ` Imprimir ` | Aporta texto o contenido al elemento abierto. |
| 620 | ` </button> ` | Cierra el elemento ` button `. |
| 621 | ` </article> ` | Cierra el elemento ` article `. |
| 622 | ` </div> ` | Cierra el elemento ` div `. |
| 623 | ` </div> ` | Cierra el elemento ` div `. |
| 624 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 625 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 627 | ` // ============================================== ` | Comentario o separador visual del código. |
| 628 | ` // VISTA DE INGRESOS ` | Comentario que describe ` VISTA DE INGRESOS `. |
| 629 | ` // ============================================== ` | Comentario o separador visual del código. |
| 631 | ` function Ingresos({ loteId }: { loteId: number }) { ` | Declara una función con el nombre ` Ingresos `. |
| 632 | `` const [inicio, setInicio] = useState(`${hoy().slice(0, 7)}-01`); `` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [inicio, setInicio] `. |
| 633 | ` const [fin, setFin] = useState(hoy()); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [fin, setFin] `. |
| 634 | ` const [periodo, setPeriodo] = useState({ inicio, fin }); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [periodo, setPeriodo] `. |
| 636 | ` const [individuales, setIndividuales] = ` | Declara ` [individuales, setIndividuales] ` con el tipo o valor que sigue. |
| 637 | ` useState<Individuales \| null>(null); ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 639 | ` const [balances, setBalances] = useState<Balance[]>([]); ` | Declara ` [balances, setBalances] ` y le asigna ` useState<Balance[]>([]) `. |
| 640 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 641 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 643 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 644 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 646 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 647 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 649 | ` void Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados. |
| 650 | ` graphql<{ ventasConfirmadasLoteV2: Individuales }>( ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 651 | ` INDIVIDUALES, ` | Incluye ` INDIVIDUALES ` en la lista de elementos, argumentos o campos actual. |
| 652 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 653 | ` lote: String(loteId), ` | Especifica el valor o tipo de ` lote ` mediante ` String(loteId) `. |
| 654 | ` inicio: periodo.inicio, ` | Especifica el valor o tipo de ` inicio ` mediante ` periodo.inicio `. |
| 655 | ` fin: periodo.fin, ` | Especifica el valor o tipo de ` fin ` mediante ` periodo.fin `. |
| 656 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 657 | ` controller.signal ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 658 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 660 | ` graphql<{ balancesVentasCabezasLoteV2: Balance[] }>( ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 661 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 662 | ` query ($id: ID!) { ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 663 | ` balancesVentasCabezasLoteV2(loteId: $id) { ` | Invoca ` balancesVentasCabezasLoteV2 ` con los argumentos indicados. |
| 664 | ` ventaId ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 665 | ` cantidadVendida ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 666 | ` cantidadEntregada ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 667 | ` cantidadPendienteEntrega ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 668 | ` totalVenta ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 669 | ` cobrado ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 670 | ` pendienteCobro ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 671 | ` pagada ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 672 | ` entregada ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 673 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 674 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 675 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 676 | ` { id: String(loteId) }, ` | Invoca ` String ` con los argumentos indicados. |
| 677 | ` controller.signal ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 678 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 679 | ` ]) ` | Abre o cierra los delimitadores de la estructura. |
| 680 | ` .then(([a, b]) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 681 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 682 | ` setIndividuales(a.ventasConfirmadasLoteV2); ` | Invoca ` setIndividuales ` con los argumentos indicados. |
| 683 | ` setBalances(b.balancesVentasCabezasLoteV2); ` | Invoca ` setBalances ` con los argumentos indicados. |
| 684 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 685 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 686 | ` .catch((e: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 687 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 688 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 689 | ` e instanceof Error ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 690 | ` ? e.message ` | Continúa la expresión con ` ? e.message `. |
| 691 | ` : "Error consultando ingresos" ` | Continúa la expresión con ` : "Error consultando ingresos" `. |
| 692 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 693 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 694 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 695 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 696 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 697 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 698 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 699 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 701 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 702 | ` }, [loteId, periodo]); ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 704 | ` const cobrado = balances.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` cobrado `. |
| 705 | ` (s, b) => s + Number(b.cobrado), ` | Invoca ` Number ` con los argumentos indicados. |
| 706 | ` 0 ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 707 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 709 | ` const debe = balances.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` debe `. |
| 710 | ` (s, b) => s + Number(b.pendienteCobro), ` | Invoca ` Number ` con los argumentos indicados. |
| 711 | ` 0 ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 712 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 714 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 715 | ` <section className="mx-auto max-w-4xl space-y-5 p-5"> ` | Abre el elemento ` section `. |
| 716 | ` <h2 className="text-2xl font-extrabold">Ingresos del lote</h2> ` | Muestra el encabezado de una sección. |
| 718 | ` {error && ( ` | Aporta texto o contenido al elemento abierto. |
| 719 | ` <p className="rounded-xl bg-red-50 p-3 text-red-700"> ` | Añade un párrafo. |
| 720 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 721 | ` </p> ` | Cierra el elemento ` p `. |
| 722 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 724 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 725 | ` <div className="rounded-2xl bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 726 | ` Cobrado en ventas colectivas (histórico) ` | Aporta texto o contenido al elemento abierto. |
| 727 | ` <b className="block text-xl"> ` | Abre el elemento ` b `. |
| 728 | ` {cargando ? "—" : dinero(cobrado)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 729 | ` </b> ` | Cierra el elemento ` b `. |
| 730 | ` </div> ` | Cierra el elemento ` div `. |
| 732 | ` <div className="rounded-2xl bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 733 | ` Pendiente colectivo ` | Aporta texto o contenido al elemento abierto. |
| 734 | ` <b className="block text-xl"> ` | Abre el elemento ` b `. |
| 735 | ` {cargando ? "—" : dinero(debe)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 736 | ` </b> ` | Cierra el elemento ` b `. |
| 737 | ` </div> ` | Cierra el elemento ` div `. |
| 738 | ` </div> ` | Cierra el elemento ` div `. |
| 740 | ` <div className="rounded-2xl bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 741 | ` <h3 className="font-bold"> ` | Abre el elemento ` h3 `. |
| 742 | ` Ventas individuales confirmadas ` | Aporta texto o contenido al elemento abierto. |
| 743 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 745 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 746 | ` Importes vendidos, no necesariamente cobrados. ` | Aporta texto o contenido al elemento abierto. |
| 747 | ` </p> ` | Cierra el elemento ` p `. |
| 749 | ` <form ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 750 | ` onSubmit={(e: FormEvent<HTMLFormElement>) => { ` | Define la acción al enviar el formulario mediante ` {(e: FormEvent<HTMLFormElement>) => { `. |
| 751 | ` e.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 753 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 754 | ` inicio && ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 755 | ` fin && ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 756 | ` inicio <= fin && ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 757 | ` fin <= hoy() ` | Invoca ` hoy ` con los argumentos indicados. |
| 758 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 759 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 760 | ` setPeriodo({ inicio, fin }); ` | Invoca ` setPeriodo ` con los argumentos indicados. |
| 761 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 762 | ` setError("Período inválido"); ` | Invoca ` setError ` con los argumentos indicados. |
| 763 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 764 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 765 | ` className="mt-3 flex flex-wrap gap-2" ` | Aplica clases de estilo mediante ` "mt-3 flex flex-wrap gap-2" `. |
| 766 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 767 | ` <input ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 768 | ` aria-label="Desde" ` | Proporciona un nombre accesible mediante ` "Desde" `. |
| 769 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 770 | ` style={{ width: 150 }} ` | Asigna o pasa ` {{ width: 150 }} ` al nombre ` style `. |
| 771 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 772 | ` max={hoy()} ` | Asigna o pasa ` {hoy()} ` al nombre ` max `. |
| 773 | ` value={inicio} ` | Establece el valor mostrado o seleccionado mediante ` {inicio} `. |
| 774 | ` onChange={(e) => setInicio(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setInicio(e.target.value)} `. |
| 775 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 777 | ` <input ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 778 | ` aria-label="Hasta" ` | Proporciona un nombre accesible mediante ` "Hasta" `. |
| 779 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 780 | ` style={{ width: 150 }} ` | Asigna o pasa ` {{ width: 150 }} ` al nombre ` style `. |
| 781 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 782 | ` max={hoy()} ` | Asigna o pasa ` {hoy()} ` al nombre ` max `. |
| 783 | ` value={fin} ` | Establece el valor mostrado o seleccionado mediante ` {fin} `. |
| 784 | ` onChange={(e) => setFin(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setFin(e.target.value)} `. |
| 785 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 787 | ` <button ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 788 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 789 | `` className={`${boton} bg-slate-800 text-white`} `` | Aplica clases de estilo mediante `` {`${boton} bg-slate-800 text-white`} ``. |
| 790 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 791 | ` Filtrar ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 792 | ` </button> ` | Cierra el elemento ` button `. |
| 793 | ` </form> ` | Cierra el elemento ` form `. |
| 795 | ` {individuales && !cargando && ( ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 796 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 797 | ` <p className="mt-3 font-semibold"> ` | Añade un párrafo. |
| 798 | ` {individuales.totalVentas} ventas ·{" "} ` | Aporta texto o contenido al elemento abierto. |
| 799 | ` {individuales.animalesVendidos} cabezas ·{" "} ` | Aporta texto o contenido al elemento abierto. |
| 800 | ` {dinero(individuales.importeVendido)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 801 | ` </p> ` | Cierra el elemento ` p `. |
| 803 | ` {individuales.registros.map((x) => ( ` | Transforma cada elemento mediante la función indicada. |
| 804 | ` <div ` | Completa la declaración o expresión en ` Ingresos ` con el fragmento indicado. |
| 805 | ` key={x.id} ` | Identifica el elemento dentro de la lista de React mediante ` {x.id} `. |
| 806 | ` className="border-t py-3 text-sm" ` | Aplica clases de estilo mediante ` "border-t py-3 text-sm" `. |
| 807 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 808 | ` <b>{x.comprador}</b> · {x.ganadoCodigo} ·{" "} ` | Abre el elemento ` b `. |
| 809 | ` {dinero(x.precioVenta)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 811 | ` <p className="text-slate-500"> ` | Añade un párrafo. |
| 812 | ` {x.numeroVenta} · {fecha(x.fechaRegistro)} ` | Invoca ` fecha ` con los argumentos indicados. |
| 813 | ` </p> ` | Cierra el elemento ` p `. |
| 814 | ` </div> ` | Cierra el elemento ` div `. |
| 815 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 816 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 817 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 818 | ` </div> ` | Cierra el elemento ` div `. |
| 819 | ` </section> ` | Cierra el elemento ` section `. |
| 820 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 821 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 823 | ` // ============================================== ` | Comentario o separador visual del código. |
| 824 | ` // VENTAS DE BOVINOS POR LOTE ` | Comentario que describe ` VENTAS DE BOVINOS POR LOTE `. |
| 825 | ` // ============================================== ` | Comentario o separador visual del código. |
| 827 | ` function Ventas({ loteId }: { loteId: number }) { ` | Declara una función con el nombre ` Ventas `. |
| 828 | ` const [datos, setDatos] = useState<Datos \| null>(null); ` | Declara ` [datos, setDatos] ` y le asigna ` useState<Datos \| null>(null) `. |
| 829 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 830 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 831 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 832 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 834 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 835 | ` const [filtro, setFiltro] = useState<Filtro>("TODAS"); ` | Declara ` [filtro, setFiltro] ` y le asigna ` useState<Filtro>("TODAS") `. |
| 836 | ` const [menu, setMenu] = useState<string \| null>(null); ` | Declara ` [menu, setMenu] ` y le asigna ` useState<string \| null>(null) `. |
| 837 | ` const [detalle, setDetalle] = useState<string \| null>(null); ` | Declara ` [detalle, setDetalle] ` y le asigna ` useState<string \| null>(null) `. |
| 839 | ` const [modalVenta, setModalVenta] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [modalVenta, setModalVenta] `. |
| 840 | ` const [modo, setModo] = useState<"VENTA" \| "ENCARGO">("VENTA"); ` | Declara ` [modo, setModo] ` y le asigna ` useState<"VENTA" \| "ENCARGO">("VENTA") `. |
| 841 | ` const [tipoPrecio, setTipoPrecio] = useState<Precio>("CABEZA"); ` | Declara ` [tipoPrecio, setTipoPrecio] ` y le asigna ` useState<Precio>("CABEZA") `. |
| 843 | ` const [clienteTexto, setClienteTexto] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [clienteTexto, setClienteTexto] `. |
| 844 | ` const [clienteId, setClienteId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [clienteId, setClienteId] `. |
| 845 | ` const [clienteNuevoId, setClienteNuevoId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [clienteNuevoId, setClienteNuevoId] `. |
| 846 | ` const [registroCliente, setRegistroCliente] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [registroCliente, setRegistroCliente] `. |
| 848 | ` const [nuevoNombre, setNuevoNombre] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [nuevoNombre, setNuevoNombre] `. |
| 849 | ` const [nuevoApellido, setNuevoApellido] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [nuevoApellido, setNuevoApellido] `. |
| 850 | ` const [nuevoTelefono, setNuevoTelefono] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [nuevoTelefono, setNuevoTelefono] `. |
| 851 | ` const [nuevoCi, setNuevoCi] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [nuevoCi, setNuevoCi] `. |
| 852 | ` const [nuevoDireccion, setNuevoDireccion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [nuevoDireccion, setNuevoDireccion] `. |
| 854 | ` const [cantidad, setCantidad] = useState(1); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cantidad, setCantidad] `. |
| 855 | ` const [precio, setPrecio] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [precio, setPrecio] `. |
| 856 | ` const [peso, setPeso] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [peso, setPeso] `. |
| 857 | ` const [nota, setNota] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [nota, setNota] `. |
| 859 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 860 | ` const [creandoCliente, setCreandoCliente] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [creandoCliente, setCreandoCliente] `. |
| 861 | ` const [operando, setOperando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [operando, setOperando] `. |
| 863 | ` const [accion, setAccion] = useState<{ ` | Declara ` [accion, setAccion] ` y le asigna ` useState<{ `. |
| 864 | ` tipo: "COBRO" \| "ENTREGA"; ` | Especifica el valor o tipo de ` tipo ` mediante ` "COBRO" \| "ENTREGA" `. |
| 865 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 866 | ` } \| null>(null); ` | Completa la declaración o expresión en ` Ventas ` con el fragmento indicado. |
| 868 | ` const [monto, setMonto] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [monto, setMonto] `. |
| 869 | ` const [medio, setMedio] = useState("EFECTIVO"); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [medio, setMedio] `. |
| 870 | ` const [entregaCantidad, setEntregaCantidad] = useState("1"); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [entregaCantidad, setEntregaCantidad] `. |
| 871 | ` const [lugar, setLugar] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [lugar, setLugar] `. |
| 872 | ` const [fechaOperacion, setFechaOperacion] = useState(hoy()); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [fechaOperacion, setFechaOperacion] `. |
| 873 | ` const [notaOperacion, setNotaOperacion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [notaOperacion, setNotaOperacion] `. |
| 875 | ` // ============================================== ` | Comentario o separador visual del código. |
| 876 | ` // CARGAR INFORMACIÓN ` | Comentario que describe ` CARGAR INFORMACIÓN `. |
| 877 | ` // ============================================== ` | Comentario o separador visual del código. |
| 879 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 880 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 882 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 883 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 885 | ` void graphql<Datos>( ` | Completa la declaración o expresión en ` Ventas ` con el fragmento indicado. |
| 886 | ` LISTAR, ` | Incluye ` LISTAR ` en la lista de elementos, argumentos o campos actual. |
| 887 | ` { id: String(loteId) }, ` | Invoca ` String ` con los argumentos indicados. |
| 888 | ` controller.signal ` | Completa la declaración o expresión en ` Ventas ` con el fragmento indicado. |
| 889 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 890 | ` .then((respuesta) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 891 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 892 | ` setDatos(respuesta); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 893 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 894 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 895 | ` .catch((e: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 896 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 897 | ` setDatos(null); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 898 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 899 | ` e instanceof Error ` | Completa la declaración o expresión en ` Ventas ` con el fragmento indicado. |
| 900 | ` ? e.message ` | Continúa la expresión con ` ? e.message `. |
| 901 | ` : "No se pudieron consultar ventas" ` | Continúa la expresión con ` : "No se pudieron consultar ventas" `. |
| 902 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 903 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 904 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 905 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 906 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 907 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 908 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 909 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 911 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 912 | ` }, [loteId, recarga]); ` | Completa la declaración o expresión en ` Ventas ` con el fragmento indicado. |
| 914 | ` function actualizar() { ` | Declara una función con el nombre ` actualizar `. |
| 915 | ` setRecarga((x) => x + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 917 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 918 | ` new CustomEvent("bovimec:lote-actualizado", { ` | Invoca ` CustomEvent ` con los argumentos indicados. |
| 919 | ` detail: { loteId }, ` | Especifica el valor o tipo de ` detail ` mediante ` { loteId } `. |
| 920 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 921 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 922 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 924 | ` // ============================================== ` | Comentario o separador visual del código. |
| 925 | ` // INDICADORES Y FILTROS ` | Comentario que describe ` INDICADORES Y FILTROS `. |
| 926 | ` // ============================================== ` | Comentario o separador visual del código. |
| 928 | ` const resumen = datos?.resumenCabezasLoteV2; ` | Declara ` resumen ` y le asigna ` datos?.resumenCabezasLoteV2 `. |
| 930 | ` const balances = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` balances `. |
| 931 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 932 | ` new Map( ` | Invoca ` Map ` con los argumentos indicados. |
| 933 | ` (datos?.balancesVentasCabezasLoteV2 ?? []).map( ` | Transforma cada elemento mediante la función indicada. |
| 934 | ` (x) => [x.ventaId, x] ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 935 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 936 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 937 | ` [datos] ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 938 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 940 | ` const ventas = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` ventas `. |
| 941 | ` const porId = new Map( ` | Invoca ` Map ` con los argumentos indicados y guarda el resultado en ` porId `. |
| 942 | ` (datos?.ventasAdministrativas ?? []).map( ` | Transforma cada elemento mediante la función indicada. |
| 943 | ` (x) => [x.id, x] ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 944 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 945 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 947 | ` return (datos?.movimientosCabezasLoteV2 ?? []) ` | Devuelve ` (datos?.movimientosCabezasLoteV2 ?? []) ` al llamador. |
| 948 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 949 | ` (x) => ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 950 | ` x.tipo === "VENTA" && ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 951 | ` x.ventaId && ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 952 | ` porId.has(x.ventaId) ` | Invoca ` porId.has ` con los argumentos indicados. |
| 953 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 954 | ` .map((x) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 955 | ` mov: x, ` | Especifica el valor o tipo de ` mov ` mediante ` x `. |
| 956 | ` venta: porId.get(x.ventaId!)!, ` | Especifica el valor o tipo de ` venta ` mediante ` porId.get(x.ventaId!)! `. |
| 957 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 958 | ` .sort((a, b) => ` | Ordena la colección de acuerdo con el criterio indicado. |
| 959 | ` b.venta.fecha.localeCompare(a.venta.fecha) ` | Invoca ` b.venta.fecha.localeCompare ` con los argumentos indicados. |
| 960 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 961 | ` }, [datos]); ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 963 | ` const vigentes = ventas.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` vigentes `. |
| 964 | ` (x) => x.venta.estado !== "CANCELADA" ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 965 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 967 | ` const confirmadas = vigentes.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` confirmadas `. |
| 968 | ` (x) => x.venta.estado === "CONFIRMADA" ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 969 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 971 | ` const pendientes = vigentes.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` pendientes `. |
| 972 | ` (x) => x.venta.estado === "PENDIENTE" ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 973 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 975 | ` const deben = confirmadas.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` deben `. |
| 976 | ` (x) => balances.get(x.venta.id)?.pagada === false ` | Invoca ` balances.get ` con los argumentos indicados. |
| 977 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 979 | ` const pagadas = confirmadas.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` pagadas `. |
| 980 | ` (x) => balances.get(x.venta.id)?.pagada === true ` | Invoca ` balances.get ` con los argumentos indicados. |
| 981 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 983 | ` const totalVendido = confirmadas.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalVendido `. |
| 984 | ` (s, x) => s + Number(x.venta.total), ` | Invoca ` Number ` con los argumentos indicados. |
| 985 | ` 0 ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 986 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 988 | ` const totalCobrado = confirmadas.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalCobrado `. |
| 989 | ` (s, x) => ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 990 | ` s + Number(balances.get(x.venta.id)?.cobrado ?? 0), ` | Invoca ` Number ` con los argumentos indicados. |
| 991 | ` 0 ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 992 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 994 | ` const totalDeuda = confirmadas.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalDeuda `. |
| 995 | ` (s, x) => ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 996 | ` s + Number(balances.get(x.venta.id)?.pendienteCobro ?? 0), ` | Invoca ` Number ` con los argumentos indicados. |
| 997 | ` 0 ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 998 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1000 | ` const vendidos = confirmadas.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` vendidos `. |
| 1001 | ` (s, x) => s + x.mov.cantidad, ` | Incluye ` (s, x) => s + x.mov.cantidad ` en la lista de elementos, argumentos o campos actual. |
| 1002 | ` 0 ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1003 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1005 | ` const entregados = confirmadas.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` entregados `. |
| 1006 | ` (s, x) => ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1007 | ` s + (balances.get(x.venta.id)?.cantidadEntregada ?? 0), ` | Invoca ` balances.get ` con los argumentos indicados. |
| 1008 | ` 0 ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1009 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1011 | ` const pendientesEntrega = confirmadas.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` pendientesEntrega `. |
| 1012 | ` (x) => ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1013 | ` (balances.get(x.venta.id)?.cantidadPendienteEntrega ?? 0) > 0 ` | Invoca ` balances.get ` con los argumentos indicados. |
| 1014 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1016 | ` const porcentaje = ` | Declara ` porcentaje ` con el tipo o valor que sigue. |
| 1017 | ` totalVendido > 0 ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1018 | ` ? Math.min(100, (100 * totalCobrado) / totalVendido) ` | Invoca ` Math.min ` con los argumentos indicados. |
| 1019 | ` : 0; ` | Continúa la expresión con ` : 0; `. |
| 1021 | ` const filtradas = vigentes.filter((x) => { ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` filtradas `. |
| 1022 | ` const b = balances.get(x.venta.id); ` | Invoca ` balances.get ` con los argumentos indicados y guarda el resultado en ` b `. |
| 1024 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1025 | ` filtro === "ENCARGOS" && ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1026 | ` x.venta.estado !== "PENDIENTE" ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1027 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1028 | ` return false; ` | Devuelve ` false ` al llamador. |
| 1029 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1031 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1032 | ` filtro === "DEBEN" && ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1033 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 1034 | ` x.venta.estado !== "CONFIRMADA" \|\| ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1035 | ` b?.pagada !== false ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1036 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1037 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1038 | ` return false; ` | Devuelve ` false ` al llamador. |
| 1039 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1041 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1042 | ` filtro === "PAGADAS" && ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1043 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 1044 | ` x.venta.estado !== "CONFIRMADA" \|\| ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1045 | ` b?.pagada !== true ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1046 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1047 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1048 | ` return false; ` | Devuelve ` false ` al llamador. |
| 1049 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1051 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 1052 | ` x.venta.numeroVenta, ` | Incluye ` x.venta.numeroVenta ` en la lista de elementos, argumentos o campos actual. |
| 1053 | ` x.venta.comprador.nombres, ` | Incluye ` x.venta.comprador.nombres ` en la lista de elementos, argumentos o campos actual. |
| 1054 | ` x.venta.comprador.apellidos, ` | Incluye ` x.venta.comprador.apellidos ` en la lista de elementos, argumentos o campos actual. |
| 1055 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 1056 | ` .join(" ") ` | Invoca ` .join ` con los argumentos indicados. |
| 1057 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 1058 | ` .includes(busqueda.toLowerCase().trim()); ` | Invoca ` .includes ` con los argumentos indicados. |
| 1059 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 1061 | ` const clientes = ( ` | Declara ` clientes ` y le asigna ` ( `. |
| 1062 | ` datos?.compradoresAdministrativos ?? [] ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1063 | ` ).filter((c) => c.estado === "ACTIVO"); ` | Filtra los resultados con los criterios indicados. |
| 1065 | ` const coincidencias = clientes.filter((c) => ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` coincidencias `. |
| 1066 | `` `${c.nombres} ${c.apellidos} ${c.telefono}` `` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1067 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 1068 | ` .includes(clienteTexto.toLowerCase()) ` | Invoca ` .includes ` con los argumentos indicados. |
| 1069 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1071 | ` const total = ` | Declara ` total ` con el tipo o valor que sigue. |
| 1072 | ` tipoPrecio === "CABEZA" ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1073 | ` ? cantidad * Number(precio) ` | Invoca ` Number ` con los argumentos indicados. |
| 1074 | ` : tipoPrecio === "KG" ` | Continúa la expresión con ` : tipoPrecio === "KG" `. |
| 1075 | ` ? Number(precio) * Number(peso) ` | Invoca ` Number ` con los argumentos indicados. |
| 1076 | ` : Number(precio); ` | Invoca ` Number ` con los argumentos indicados. |
| 1078 | ` const validoTotal = ` | Declara ` validoTotal ` con el tipo o valor que sigue. |
| 1079 | ` Number.isFinite(total) && ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 1080 | ` total > 0 && ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1081 | ` total <= 999999999999.99; ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1083 | ` const ventaSeleccionada = ventas.find( ` | Invoca ` ventas.find ` con los argumentos indicados y guarda el resultado en ` ventaSeleccionada `. |
| 1084 | ` (x) => x.venta.id === detalle ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1085 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1086 | ` const fechaVentaOperacion = ventas.find( ` | Invoca ` ventas.find ` con los argumentos indicados y guarda el resultado en ` fechaVentaOperacion `. |
| 1087 | ` (x) => x.venta.id === accion?.id ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1088 | ` )?.venta.fecha; ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 1089 | ` const fechaMinimaOperacion = fechaVentaOperacion ` | Declara ` fechaMinimaOperacion ` y le asigna ` fechaVentaOperacion `. |
| 1090 | ` ? fechaBolivia(new Date(fechaVentaOperacion)) ` | Invoca ` fechaBolivia ` con los argumentos indicados. |
| 1091 | ` : undefined; ` | Continúa la expresión con ` : undefined; `. |
| 1092 | ` const programacionOperacion = accion?.tipo === "ENTREGA" ` | Declara ` programacionOperacion ` y le asigna ` accion?.tipo === "ENTREGA" `. |
| 1093 | ` ? balances.get(accion.id)?.entregaProgramada ` | Invoca ` balances.get ` con los argumentos indicados. |
| 1094 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 1095 | ` const fechaFuturaDeEntrega = ` | Declara ` fechaFuturaDeEntrega ` con el tipo o valor que sigue. |
| 1096 | ` accion?.tipo === "ENTREGA" && fechaOperacion > hoy(); ` | Invoca ` hoy ` con los argumentos indicados. |
| 1098 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1099 | ` // FORMULARIO DE VENTA ` | Comentario que describe ` FORMULARIO DE VENTA `. |
| 1100 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1102 | ` function limpiarVenta() { ` | Declara una función con el nombre ` limpiarVenta `. |
| 1103 | ` setClienteTexto(""); ` | Invoca ` setClienteTexto ` con los argumentos indicados. |
| 1104 | ` setClienteId(""); ` | Invoca ` setClienteId ` con los argumentos indicados. |
| 1105 | ` setClienteNuevoId(""); ` | Invoca ` setClienteNuevoId ` con los argumentos indicados. |
| 1106 | ` setRegistroCliente(false); ` | Invoca ` setRegistroCliente ` con los argumentos indicados. |
| 1108 | ` setNuevoNombre(""); ` | Invoca ` setNuevoNombre ` con los argumentos indicados. |
| 1109 | ` setNuevoApellido(""); ` | Invoca ` setNuevoApellido ` con los argumentos indicados. |
| 1110 | ` setNuevoTelefono(""); ` | Invoca ` setNuevoTelefono ` con los argumentos indicados. |
| 1111 | ` setNuevoCi(""); ` | Invoca ` setNuevoCi ` con los argumentos indicados. |
| 1112 | ` setNuevoDireccion(""); ` | Invoca ` setNuevoDireccion ` con los argumentos indicados. |
| 1114 | ` setCantidad(1); ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 1115 | ` setPrecio(""); ` | Invoca ` setPrecio ` con los argumentos indicados. |
| 1116 | ` setPeso(""); ` | Invoca ` setPeso ` con los argumentos indicados. |
| 1117 | ` setNota(""); ` | Invoca ` setNota ` con los argumentos indicados. |
| 1118 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1120 | ` function abrirVenta() { ` | Declara una función con el nombre ` abrirVenta `. |
| 1121 | ` limpiarVenta(); ` | Invoca ` limpiarVenta ` con los argumentos indicados. |
| 1122 | ` setModo("VENTA"); ` | Invoca ` setModo ` con los argumentos indicados. |
| 1123 | ` setTipoPrecio("CABEZA"); ` | Invoca ` setTipoPrecio ` con los argumentos indicados. |
| 1124 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1125 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1126 | ` setModalVenta(true); ` | Invoca ` setModalVenta ` con los argumentos indicados. |
| 1127 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1129 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1130 | ` // REGISTRAR COMPRADOR ` | Comentario que describe ` REGISTRAR COMPRADOR `. |
| 1131 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1133 | ` async function crearCliente() { ` | Declara una función con el nombre ` crearCliente `. |
| 1134 | ` if (creandoCliente) return; ` | Decide si ejecuta la rama según ` (creandoCliente) return; `. |
| 1136 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1137 | ` !nuevoNombre.trim() \|\| ` | Quita los espacios al inicio y al final del texto. |
| 1138 | ` !nuevoApellido.trim() \|\| ` | Quita los espacios al inicio y al final del texto. |
| 1139 | ` !nuevoTelefono.trim() ` | Quita los espacios al inicio y al final del texto. |
| 1140 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1141 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1142 | ` "Nombre, apellido y teléfono son obligatorios." ` | Completa la declaración o expresión en ` crearCliente ` con el fragmento indicado. |
| 1143 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1144 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1145 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1147 | ` setCreandoCliente(true); ` | Invoca ` setCreandoCliente ` con los argumentos indicados. |
| 1148 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1150 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1151 | ` const respuesta = await graphql<{ ` | Declara ` respuesta ` y le asigna ` await graphql<{ `. |
| 1152 | ` crearComprador: Resultado; ` | Especifica el valor o tipo de ` crearComprador ` mediante ` Resultado `. |
| 1153 | ` }>(COMPRADOR, { ` | Completa la declaración o expresión en ` crearCliente ` con el fragmento indicado. |
| 1154 | ` datos: { ` | Especifica el valor o tipo de ` datos ` mediante ` { `. |
| 1155 | ` nombres: nuevoNombre.trim(), ` | Especifica el valor o tipo de ` nombres ` mediante ` nuevoNombre.trim() `. |
| 1156 | ` apellidos: nuevoApellido.trim(), ` | Especifica el valor o tipo de ` apellidos ` mediante ` nuevoApellido.trim() `. |
| 1157 | ` telefono: nuevoTelefono.trim(), ` | Especifica el valor o tipo de ` telefono ` mediante ` nuevoTelefono.trim() `. |
| 1158 | ` ciNit: nuevoCi.trim() \|\| null, ` | Especifica el valor o tipo de ` ciNit ` mediante ` nuevoCi.trim() \|\| null `. |
| 1159 | ` email: "", ` | Especifica el valor o tipo de ` email ` mediante ` "" `. |
| 1160 | ` direccion: nuevoDireccion.trim(), ` | Especifica el valor o tipo de ` direccion ` mediante ` nuevoDireccion.trim() `. |
| 1161 | ` estado: "ACTIVO", ` | Especifica el valor o tipo de ` estado ` mediante ` "ACTIVO" `. |
| 1162 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1163 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 1165 | ` const creado = respuesta.crearComprador; ` | Declara ` creado ` y le asigna ` respuesta.crearComprador `. |
| 1167 | ` if (!creado.exito \|\| !creado.compradorId) { ` | Decide si ejecuta la rama según ` (!creado.exito \|\| !creado.compradorId) `. |
| 1168 | ` throw new Error(creado.mensaje); ` | Interrumpe la operación con ` new Error(creado.mensaje); `. |
| 1169 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1171 | ` const id = String(creado.compradorId); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` id `. |
| 1173 | ` setClienteId(id); ` | Invoca ` setClienteId ` con los argumentos indicados. |
| 1174 | ` setClienteNuevoId(id); ` | Invoca ` setClienteNuevoId ` con los argumentos indicados. |
| 1176 | ` setClienteTexto( ` | Invoca ` setClienteTexto ` con los argumentos indicados. |
| 1177 | `` `${nuevoNombre.trim()} ${nuevoApellido.trim()}` `` | Quita los espacios al inicio y al final del texto. |
| 1178 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1180 | ` setRegistroCliente(false); ` | Invoca ` setRegistroCliente ` con los argumentos indicados. |
| 1181 | ` setMensaje("Comprador registrado y seleccionado."); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1182 | ` } catch (e) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1183 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1184 | ` e instanceof Error ` | Completa la declaración o expresión en ` crearCliente ` con el fragmento indicado. |
| 1185 | ` ? e.message ` | Continúa la expresión con ` ? e.message `. |
| 1186 | ` : "Error registrando comprador" ` | Continúa la expresión con ` : "Error registrando comprador" `. |
| 1187 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1188 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 1189 | ` setCreandoCliente(false); ` | Invoca ` setCreandoCliente ` con los argumentos indicados. |
| 1190 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1191 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1193 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1194 | ` // GUARDAR VENTA / GUARDAR Y OTRA ` | Comentario que describe ` GUARDAR VENTA / GUARDAR Y OTRA `. |
| 1195 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1197 | ` async function guardarVenta(otra: boolean) { ` | Declara una función con el nombre ` guardarVenta `. |
| 1198 | ` if (guardando \|\| !resumen) return; ` | Decide si ejecuta la rama según ` (guardando \|\| !resumen) return; `. |
| 1200 | ` if (!resumen.modoCompatible) { ` | Decide si ejecuta la rama según ` (!resumen.modoCompatible) `. |
| 1201 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1202 | ` "El lote necesita conciliación de inventario." ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1203 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1204 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1205 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1207 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1208 | ` !Number.isSafeInteger(cantidad) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 1209 | ` cantidad < 1 \|\| ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1210 | ` cantidad > resumen.cabezasActuales ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1211 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1212 | ` setError("Cantidad de cabezas inválida."); ` | Invoca ` setError ` con los argumentos indicados. |
| 1213 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1214 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1216 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1217 | ` !clienteId \|\| ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1218 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 1219 | ` !clientes.some((x) => x.id === clienteId) && ` | Invoca ` clientes.some ` con los argumentos indicados. |
| 1220 | ` clienteNuevoId !== clienteId ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1221 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1222 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1223 | ` setError("Elegí o registrá un comprador."); ` | Invoca ` setError ` con los argumentos indicados. |
| 1224 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1227 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1228 | ` !valido(precio) \|\| ` | Invoca ` valido ` con los argumentos indicados. |
| 1229 | ` (tipoPrecio === "KG" && !valido(peso)) \|\| ` | Invoca ` valido ` con los argumentos indicados. |
| 1230 | ` !validoTotal ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1231 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1232 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1233 | ` "Revisá precio, peso y total. Utilizá hasta dos decimales." ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1234 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1235 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1236 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1238 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 1239 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1240 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1242 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1243 | ` const detallePrecio = ` | Declara ` detallePrecio ` con el tipo o valor que sigue. |
| 1244 | ` tipoPrecio === "KG" ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1245 | `` ? `Peso comercial: ${peso} kg a Bs ${precio}/kg.` `` | Continúa la expresión con `` ? `Peso comercial: ${peso} kg a Bs ${precio}/kg.` ``. |
| 1246 | ` : tipoPrecio === "CABEZA" ` | Continúa la expresión con ` : tipoPrecio === "CABEZA" `. |
| 1247 | `` ? `Precio por cabeza: Bs ${precio}.` `` | Continúa la expresión con `` ? `Precio por cabeza: Bs ${precio}.` ``. |
| 1248 | ` : "Precio total negociado."; ` | Continúa la expresión con ` : "Precio total negociado."; `. |
| 1250 | ` const respuesta = await graphql<{ ` | Declara ` respuesta ` y le asigna ` await graphql<{ `. |
| 1251 | ` registrarVentaCabezasLoteV2: Resultado; ` | Especifica el valor o tipo de ` registrarVentaCabezasLoteV2 ` mediante ` Resultado `. |
| 1252 | ` }>(CREAR, { ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1253 | ` lote: String(loteId), ` | Especifica el valor o tipo de ` lote ` mediante ` String(loteId) `. |
| 1254 | ` comprador: Number(clienteId), ` | Especifica el valor o tipo de ` comprador ` mediante ` Number(clienteId) `. |
| 1255 | ` cantidad, ` | Incluye ` cantidad ` en la lista de elementos, argumentos o campos actual. |
| 1256 | ` precio: total.toFixed(2), ` | Especifica el valor o tipo de ` precio ` mediante ` total.toFixed(2) `. |
| 1257 | `` nota: `${detallePrecio} ${nota.trim()}`.trim(), `` | Especifica el valor o tipo de ` nota ` mediante `` `${detallePrecio} ${nota.trim()}`.trim() ``. |
| 1258 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 1260 | ` const creada = respuesta.registrarVentaCabezasLoteV2; ` | Declara ` creada ` y le asigna ` respuesta.registrarVentaCabezasLoteV2 `. |
| 1262 | ` if (!creada.exito \|\| !creada.ventaId) { ` | Decide si ejecuta la rama según ` (!creada.exito \|\| !creada.ventaId) `. |
| 1263 | ` throw new Error(creada.mensaje); ` | Interrumpe la operación con ` new Error(creada.mensaje); `. |
| 1264 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1266 | ` const id = creada.ventaId; ` | Declara ` id ` y le asigna ` creada.ventaId `. |
| 1267 | ` let confirmada = modo === "ENCARGO"; ` | Declara ` confirmada ` y le asigna ` modo === "ENCARGO" `. |
| 1269 | ` if (modo === "VENTA") { ` | Decide si ejecuta la rama según ` (modo === "VENTA") `. |
| 1270 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1271 | ` const respuesta2 = await graphql<{ ` | Declara ` respuesta2 ` y le asigna ` await graphql<{ `. |
| 1272 | ` confirmarVentaCabezasLoteV2: Resultado; ` | Especifica el valor o tipo de ` confirmarVentaCabezasLoteV2 ` mediante ` Resultado `. |
| 1273 | ` }>(CONFIRMAR, { id }); ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1275 | ` confirmada = ` | Inicia el valor de ` confirmada `. |
| 1276 | ` respuesta2.confirmarVentaCabezasLoteV2.exito; ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1278 | ` if (!confirmada) { ` | Decide si ejecuta la rama según ` (!confirmada) `. |
| 1279 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1280 | ` respuesta2.confirmarVentaCabezasLoteV2.mensaje ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1281 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1282 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1284 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1285 | `` `Venta ${id} confirmada. Se descontaron ${cantidad} cabezas.` `` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1286 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1287 | ` } catch (e) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1288 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1289 | `` `Venta ${id} creada, pero no se confirmó: ${ `` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1290 | ` e instanceof Error ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1291 | ` ? e.message ` | Continúa la expresión con ` ? e.message `. |
| 1292 | ` : "error de conexión" ` | Continúa la expresión con ` : "error de conexión" `. |
| 1293 | `` }. Revisá su estado antes de repetir.` `` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1294 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1295 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1296 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 1297 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1298 | `` `Encargo ${id} registrado. Aún no descuenta inventario.` `` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1299 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1300 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1302 | ` actualizar(); ` | Invoca ` actualizar ` con los argumentos indicados. |
| 1304 | ` // Si la confirmación falla, no permitir duplicar la venta. ` | Comentario que describe ` Si la confirmación falla, no permitir duplicar la venta. `. |
| 1305 | ` if (otra && confirmada) { ` | Decide si ejecuta la rama según ` (otra && confirmada) `. |
| 1306 | ` limpiarVenta(); ` | Invoca ` limpiarVenta ` con los argumentos indicados. |
| 1307 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 1308 | ` setModalVenta(false); ` | Invoca ` setModalVenta ` con los argumentos indicados. |
| 1309 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1310 | ` } catch (e) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1311 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1312 | ` e instanceof Error ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 1313 | ` ? e.message ` | Continúa la expresión con ` ? e.message `. |
| 1314 | ` : "No se pudo guardar la venta." ` | Continúa la expresión con ` : "No se pudo guardar la venta." `. |
| 1315 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1316 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 1317 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 1318 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1319 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1321 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1322 | ` // CONFIRMAR Y CANCELAR ` | Comentario que describe ` CONFIRMAR Y CANCELAR `. |
| 1323 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1325 | ` async function cambiarEstado( ` | Declara una función con el nombre ` cambiarEstado `. |
| 1326 | ` id: string, ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 1327 | ` confirmar: boolean ` | Especifica el valor o tipo de ` confirmar ` mediante ` boolean `. |
| 1328 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1329 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1330 | ` operando \|\| ` | Completa la declaración o expresión en ` cambiarEstado ` con el fragmento indicado. |
| 1331 | ` !window.confirm( ` | Invoca ` window.confirm ` con los argumentos indicados. |
| 1332 | ` confirmar ` | Completa la declaración o expresión en ` cambiarEstado ` con el fragmento indicado. |
| 1333 | ` ? "¿Confirmar y descontar estas cabezas?" ` | Continúa la expresión con ` ? "¿Confirmar y descontar estas cabezas?" `. |
| 1334 | ` : "¿Cancelar el encargo pendiente?" ` | Continúa la expresión con ` : "¿Cancelar el encargo pendiente?" `. |
| 1335 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1336 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1337 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1338 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1340 | ` setOperando(true); ` | Invoca ` setOperando ` con los argumentos indicados. |
| 1341 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1342 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1344 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1345 | ` const respuesta = await graphql<Record<string, Resultado>>( ` | Declara ` respuesta ` y le asigna ` await graphql<Record<string, Resultado>>( `. |
| 1346 | ` confirmar ? CONFIRMAR : CANCELAR, ` | Incluye ` confirmar ? CONFIRMAR : CANCELAR ` en la lista de elementos, argumentos o campos actual. |
| 1347 | ` confirmar ` | Completa la declaración o expresión en ` cambiarEstado ` con el fragmento indicado. |
| 1348 | ` ? { id } ` | Continúa la expresión con ` ? { id } `. |
| 1349 | ` : { id, motivo: "Cancelado desde Ventas" } ` | Continúa la expresión con ` : { id, motivo: "Cancelado desde Ventas" } `. |
| 1350 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1352 | ` const resultado = respuesta[ ` | Declara ` resultado ` y le asigna ` respuesta[ `. |
| 1353 | ` confirmar ` | Completa la declaración o expresión en ` cambiarEstado ` con el fragmento indicado. |
| 1354 | ` ? "confirmarVentaCabezasLoteV2" ` | Continúa la expresión con ` ? "confirmarVentaCabezasLoteV2" `. |
| 1355 | ` : "cancelarVentaCabezasLoteV2" ` | Continúa la expresión con ` : "cancelarVentaCabezasLoteV2" `. |
| 1356 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 1358 | ` if (!resultado?.exito) { ` | Decide si ejecuta la rama según ` (!resultado?.exito) `. |
| 1359 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1360 | ` resultado?.mensaje \|\| "No se pudo actualizar." ` | Completa la declaración o expresión en ` cambiarEstado ` con el fragmento indicado. |
| 1361 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1362 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1364 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1365 | ` actualizar(); ` | Invoca ` actualizar ` con los argumentos indicados. |
| 1366 | ` } catch (e) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1367 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1368 | ` e instanceof Error ` | Completa la declaración o expresión en ` cambiarEstado ` con el fragmento indicado. |
| 1369 | ` ? e.message ` | Continúa la expresión con ` ? e.message `. |
| 1370 | ` : "Error de actualización" ` | Continúa la expresión con ` : "Error de actualización" `. |
| 1371 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1372 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 1373 | ` setOperando(false); ` | Invoca ` setOperando ` con los argumentos indicados. |
| 1374 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1375 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1377 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1378 | ` // COBROS Y ENTREGAS ` | Comentario que describe ` COBROS Y ENTREGAS `. |
| 1379 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1381 | ` function abrirOperacion( ` | Declara una función con el nombre ` abrirOperacion `. |
| 1382 | ` tipo: "COBRO" \| "ENTREGA", ` | Especifica el valor o tipo de ` tipo ` mediante ` "COBRO" \| "ENTREGA" `. |
| 1383 | ` id: string ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 1384 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1385 | ` const b = balances.get(id); ` | Invoca ` balances.get ` con los argumentos indicados y guarda el resultado en ` b `. |
| 1387 | ` if (!b) { ` | Decide si ejecuta la rama según ` (!b) `. |
| 1388 | ` setError("No se encontró el balance de la venta."); ` | Invoca ` setError ` con los argumentos indicados. |
| 1389 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1390 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1392 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1393 | ` (tipo === "COBRO" && b.pagada) \|\| ` | Completa la declaración o expresión en ` abrirOperacion ` con el fragmento indicado. |
| 1394 | ` (tipo === "ENTREGA" && b.entregada) ` | Completa la declaración o expresión en ` abrirOperacion ` con el fragmento indicado. |
| 1395 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1396 | ` setError("Esta operación ya está completada."); ` | Invoca ` setError ` con los argumentos indicados. |
| 1397 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1398 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1400 | ` setAccion({ tipo, id }); ` | Invoca ` setAccion ` con los argumentos indicados. |
| 1401 | ` setMonto(b.pendienteCobro); ` | Invoca ` setMonto ` con los argumentos indicados. |
| 1402 | ` const programacion = tipo === "ENTREGA" ? b.entregaProgramada : null; ` | Declara ` programacion ` y le asigna ` tipo === "ENTREGA" ? b.entregaProgramada : null `. |
| 1403 | ` setEntregaCantidad( ` | Invoca ` setEntregaCantidad ` con los argumentos indicados. |
| 1404 | ` String(programacion?.cantidad ?? b.cantidadPendienteEntrega) ` | Invoca ` String ` con los argumentos indicados. |
| 1405 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1407 | ` setFechaOperacion( ` | Invoca ` setFechaOperacion ` con los argumentos indicados. |
| 1408 | ` programacion && programacion.fecha > hoy() ? programacion.fecha : hoy() ` | Invoca ` hoy ` con los argumentos indicados. |
| 1409 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1410 | ` setMedio("EFECTIVO"); ` | Invoca ` setMedio ` con los argumentos indicados. |
| 1411 | ` setLugar(programacion?.lugar ?? ""); ` | Invoca ` setLugar ` con los argumentos indicados. |
| 1412 | ` setNotaOperacion(programacion?.observacion ?? ""); ` | Invoca ` setNotaOperacion ` con los argumentos indicados. |
| 1413 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1414 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1416 | ` function validarFechaOperacion(fechaIngresada: string): string { ` | Declara una función con el nombre ` validarFechaOperacion `. |
| 1417 | ` if (!fechaIngresada) { ` | Decide si ejecuta la rama según ` (!fechaIngresada) `. |
| 1418 | ` return "Introduce la fecha del movimiento."; ` | Devuelve ` "Introduce la fecha del movimiento." ` al llamador. |
| 1419 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1421 | ` const fechaMaxima = hoy(); ` | Invoca ` hoy ` con los argumentos indicados y guarda el resultado en ` fechaMaxima `. |
| 1422 | ` if (accion?.tipo === "COBRO" && fechaIngresada > fechaMaxima) { ` | Decide si ejecuta la rama según ` (accion?.tipo === "COBRO" && fechaIngresada > fechaMaxima) `. |
| 1423 | `` return `La fecha debe ser el ${fecha(fechaMaxima)} o anterior, según la hora de Bolivia.`; `` | Devuelve `` `La fecha debe ser el ${fecha(fechaMaxima)} o anterior, según la hora de Bolivia.` `` al llamador. |
| 1424 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1426 | ` if (fechaMinimaOperacion && fechaIngresada < fechaMinimaOperacion) { ` | Decide si ejecuta la rama según ` (fechaMinimaOperacion && fechaIngresada < fechaMinimaOperacion) `. |
| 1427 | `` return `La fecha debe ser el ${fecha(fechaMinimaOperacion)} o posterior, según la fecha de venta.`; `` | Devuelve `` `La fecha debe ser el ${fecha(fechaMinimaOperacion)} o posterior, según la fecha de venta.` `` al llamador. |
| 1428 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1430 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 1431 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1433 | ` async function registrarOperacion( ` | Declara una función con el nombre ` registrarOperacion `. |
| 1434 | ` e: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` e ` mediante ` FormEvent<HTMLFormElement> `. |
| 1435 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1436 | ` e.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 1438 | ` if (!accion \|\| operando) return; ` | Decide si ejecuta la rama según ` (!accion \|\| operando) return; `. |
| 1440 | ` const b = balances.get(accion.id); ` | Invoca ` balances.get ` con los argumentos indicados y guarda el resultado en ` b `. |
| 1442 | ` if (!b) { ` | Decide si ejecuta la rama según ` (!b) `. |
| 1443 | ` setError("Balance no encontrado"); ` | Invoca ` setError ` con los argumentos indicados. |
| 1444 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1445 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1447 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1448 | ` accion.tipo === "COBRO" && ` | Completa la declaración o expresión en ` registrarOperacion ` con el fragmento indicado. |
| 1449 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 1450 | ` !valido(monto) \|\| ` | Invoca ` valido ` con los argumentos indicados. |
| 1451 | ` Number(monto) > Number(b.pendienteCobro) ` | Invoca ` Number ` con los argumentos indicados. |
| 1452 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1453 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1454 | ` setError("El pago supera el saldo o es inválido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 1455 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1456 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1458 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1459 | ` accion.tipo === "ENTREGA" && ` | Completa la declaración o expresión en ` registrarOperacion ` con el fragmento indicado. |
| 1460 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 1461 | ` !Number.isSafeInteger(Number(entregaCantidad)) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 1462 | ` Number(entregaCantidad) < 1 \|\| ` | Invoca ` Number ` con los argumentos indicados. |
| 1463 | ` Number(entregaCantidad) > ` | Invoca ` Number ` con los argumentos indicados. |
| 1464 | ` b.cantidadPendienteEntrega ` | Completa la declaración o expresión en ` registrarOperacion ` con el fragmento indicado. |
| 1465 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1466 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1467 | ` setError("Cantidad de entrega inválida."); ` | Invoca ` setError ` con los argumentos indicados. |
| 1468 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1469 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1471 | ` const errorFecha = validarFechaOperacion(fechaOperacion); ` | Invoca ` validarFechaOperacion ` con los argumentos indicados y guarda el resultado en ` errorFecha `. |
| 1472 | ` if (errorFecha) { ` | Decide si ejecuta la rama según ` (errorFecha) `. |
| 1473 | ` setError(errorFecha); ` | Invoca ` setError ` con los argumentos indicados. |
| 1474 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1475 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1477 | ` setOperando(true); ` | Invoca ` setOperando ` con los argumentos indicados. |
| 1478 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1480 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1481 | ` const esCobro = accion.tipo === "COBRO"; ` | Declara ` esCobro ` y le asigna ` accion.tipo === "COBRO" `. |
| 1483 | ` const variables = esCobro ` | Declara ` variables ` y le asigna ` esCobro `. |
| 1484 | ` ? { ` | Continúa la expresión con ` ? { `. |
| 1485 | ` id: accion.id, ` | Especifica el valor o tipo de ` id ` mediante ` accion.id `. |
| 1486 | ` monto, ` | Incluye ` monto ` en la lista de elementos, argumentos o campos actual. |
| 1487 | ` medio, ` | Incluye ` medio ` en la lista de elementos, argumentos o campos actual. |
| 1488 | ` fecha: fechaOperacion, ` | Especifica el valor o tipo de ` fecha ` mediante ` fechaOperacion `. |
| 1489 | ` observacion: notaOperacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` notaOperacion.trim() `. |
| 1490 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1491 | ` : { ` | Continúa la expresión con ` : { `. |
| 1492 | ` id: accion.id, ` | Especifica el valor o tipo de ` id ` mediante ` accion.id `. |
| 1493 | ` cantidad: Number(entregaCantidad), ` | Especifica el valor o tipo de ` cantidad ` mediante ` Number(entregaCantidad) `. |
| 1494 | ` fecha: fechaOperacion, ` | Especifica el valor o tipo de ` fecha ` mediante ` fechaOperacion `. |
| 1495 | ` lugar: lugar.trim(), ` | Especifica el valor o tipo de ` lugar ` mediante ` lugar.trim() `. |
| 1496 | ` observacion: notaOperacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` notaOperacion.trim() `. |
| 1497 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1499 | ` const respuesta = await graphql<Record<string, Resultado>>( ` | Declara ` respuesta ` y le asigna ` await graphql<Record<string, Resultado>>( `. |
| 1500 | ` esCobro ? COBRAR : fechaFuturaDeEntrega ? PROGRAMAR_ENTREGA : ENTREGAR, ` | Incluye ` esCobro ? COBRAR : fechaFuturaDeEntrega ? PROGRAMAR_ENTREGA : ENTREGAR ` en la lista de elementos, argumentos o campos actual. |
| 1501 | ` variables ` | Completa la declaración o expresión en ` registrarOperacion ` con el fragmento indicado. |
| 1502 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1504 | ` const resultado = respuesta[ ` | Declara ` resultado ` y le asigna ` respuesta[ `. |
| 1505 | ` esCobro ` | Completa la declaración o expresión en ` registrarOperacion ` con el fragmento indicado. |
| 1506 | ` ? "registrarCobroVentaCabezasV2" ` | Continúa la expresión con ` ? "registrarCobroVentaCabezasV2" `. |
| 1507 | ` : "movimiento" ` | Continúa la expresión con ` : "movimiento" `. |
| 1508 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 1510 | ` if (!resultado?.exito) { ` | Decide si ejecuta la rama según ` (!resultado?.exito) `. |
| 1511 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1512 | ` resultado?.mensaje \|\| ` | Completa la declaración o expresión en ` registrarOperacion ` con el fragmento indicado. |
| 1513 | ` "No se pudo registrar." ` | Completa la declaración o expresión en ` registrarOperacion ` con el fragmento indicado. |
| 1514 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1515 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1517 | ` setAccion(null); ` | Invoca ` setAccion ` con los argumentos indicados. |
| 1518 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1519 | ` actualizar(); ` | Invoca ` actualizar ` con los argumentos indicados. |
| 1520 | ` } catch (e) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1521 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1522 | ` e instanceof Error ` | Completa la declaración o expresión en ` registrarOperacion ` con el fragmento indicado. |
| 1523 | ` ? e.message ` | Continúa la expresión con ` ? e.message `. |
| 1524 | ` : "No se pudo registrar la operación." ` | Continúa la expresión con ` : "No se pudo registrar la operación." `. |
| 1525 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1526 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 1527 | ` setOperando(false); ` | Invoca ` setOperando ` con los argumentos indicados. |
| 1528 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1529 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1531 | ` async function cancelarProgramacion(ventaId: string) { ` | Declara una función con el nombre ` cancelarProgramacion `. |
| 1532 | ` if (operando) return; ` | Decide si ejecuta la rama según ` (operando) return; `. |
| 1534 | ` setOperando(true); ` | Invoca ` setOperando ` con los argumentos indicados. |
| 1535 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1536 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1537 | ` const { cancelarProgramacionEntregaVentaCabezasV2: resultado } = ` | Declara ` { cancelarProgramacionEntregaVentaCabezasV2 ` con el tipo o valor que sigue. |
| 1538 | ` await graphql<{ cancelarProgramacionEntregaVentaCabezasV2: Resultado }>( ` | Completa la declaración o expresión en ` cancelarProgramacion ` con el fragmento indicado. |
| 1539 | ` CANCELAR_PROGRAMACION, ` | Incluye ` CANCELAR_PROGRAMACION ` en la lista de elementos, argumentos o campos actual. |
| 1540 | ` { id: ventaId } ` | Completa la declaración o expresión en ` cancelarProgramacion ` con el fragmento indicado. |
| 1541 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1542 | ` if (!resultado.exito) throw new Error(resultado.mensaje); ` | Decide si ejecuta la rama según ` (!resultado.exito) throw new Error(resultado.mensaje); `. |
| 1544 | ` setAccion(null); ` | Invoca ` setAccion ` con los argumentos indicados. |
| 1545 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1546 | ` actualizar(); ` | Invoca ` actualizar ` con los argumentos indicados. |
| 1547 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1548 | ` setError(fallo instanceof Error ? fallo.message : "No se pudo quitar la programación."); ` | Invoca ` setError ` con los argumentos indicados. |
| 1549 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 1550 | ` setOperando(false); ` | Invoca ` setOperando ` con los argumentos indicados. |
| 1551 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1552 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1554 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1555 | ` // COMPARTIR RESUMEN ` | Comentario que describe ` COMPARTIR RESUMEN `. |
| 1556 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1558 | ` async function compartir( ` | Declara una función con el nombre ` compartir `. |
| 1559 | ` v: Venta, ` | Especifica el valor o tipo de ` v ` mediante ` Venta `. |
| 1560 | ` cabezas: number ` | Especifica el valor o tipo de ` cabezas ` mediante ` number `. |
| 1561 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1562 | ` const texto = [ ` | Declara ` texto ` y le asigna ` [ `. |
| 1563 | ` "BoviMec-V2", ` | Incluye ` "BoviMec-V2" ` en la lista de elementos, argumentos o campos actual. |
| 1564 | `` `Venta: ${v.numeroVenta}`, `` | Incluye `` `Venta: ${v.numeroVenta}` `` en la lista de elementos, argumentos o campos actual. |
| 1565 | `` `Comprador: ${v.comprador.nombres} ${v.comprador.apellidos}`, `` | Incluye `` `Comprador: ${v.comprador.nombres} ${v.comprador.apellidos}` `` en la lista de elementos, argumentos o campos actual. |
| 1566 | `` `Bovinos: ${cabezas}`, `` | Incluye `` `Bovinos: ${cabezas}` `` en la lista de elementos, argumentos o campos actual. |
| 1567 | `` `Total: ${dinero(v.total)}`, `` | Invoca ` dinero ` con los argumentos indicados. |
| 1568 | `` `Estado: ${v.estado}`, `` | Incluye `` `Estado: ${v.estado}` `` en la lista de elementos, argumentos o campos actual. |
| 1569 | ` ].join("\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 1571 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1572 | ` if (navigator.share) { ` | Decide si ejecuta la rama según ` (navigator.share) `. |
| 1573 | ` await navigator.share({ text: texto }); ` | Invoca ` navigator.share ` con los argumentos indicados. |
| 1574 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 1575 | ` await navigator.clipboard.writeText(texto); ` | Invoca ` navigator.clipboard.writeText ` con los argumentos indicados. |
| 1576 | ` setMensaje("Resumen copiado."); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1577 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1578 | ` } catch { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1579 | ` setError("No se pudo compartir."); ` | Invoca ` setError ` con los argumentos indicados. |
| 1580 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1581 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1583 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1584 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 1585 | ` // ============================================== ` | Comentario o separador visual del código. |
| 1587 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1588 | ` <main className="mx-auto max-w-4xl space-y-5 px-4 pb-36 pt-6 sm:px-6"> ` | Identifica el contenido principal. |
| 1589 | ` {/* RESUMEN */} ` | Comentario que describe ` RESUMEN `. |
| 1591 | ` <section className="rounded-3xl bg-white p-6 shadow-sm"> ` | Abre el elemento ` section `. |
| 1592 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 1593 | ` Total vendido (confirmado) ` | Aporta texto o contenido al elemento abierto. |
| 1594 | ` </p> ` | Cierra el elemento ` p `. |
| 1596 | ` <h2 className="mt-1 text-4xl font-black"> ` | Muestra el encabezado de una sección. |
| 1597 | ` {cargando \|\| !datos ` | Aporta texto o contenido al elemento abierto. |
| 1598 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 1599 | ` : dinero(totalVendido)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1600 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1602 | ` <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200"> ` | Agrupa elementos en un contenedor. |
| 1603 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1604 | ` className="h-full bg-emerald-500" ` | Aplica clases de estilo mediante ` "h-full bg-emerald-500" `. |
| 1605 | `` style={{ width: `${porcentaje}%` }} `` | Configura el atributo ` style ` mediante `` {{ width: `${porcentaje}%` }} ``. |
| 1606 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1607 | ` </div> ` | Cierra el elemento ` div `. |
| 1609 | ` <p className="mt-3 text-sm"> ` | Añade un párrafo. |
| 1610 | ` Cobrado:{" "} ` | Especifica el valor o tipo de ` Cobrado ` mediante ` {" "} `. |
| 1611 | ` <b> ` | Abre el elemento ` b `. |
| 1612 | ` {datos ? dinero(totalCobrado) : "—"} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1613 | ` </b> ` | Cierra el elemento ` b `. |
| 1614 | ` {" · "} ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1615 | ` Deben:{" "} ` | Especifica el valor o tipo de ` Deben ` mediante ` {" "} `. |
| 1616 | ` <b> ` | Abre el elemento ` b `. |
| 1617 | ` {datos ? dinero(totalDeuda) : "—"} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1618 | ` </b> ` | Cierra el elemento ` b `. |
| 1619 | ` </p> ` | Cierra el elemento ` p `. |
| 1621 | ` <div className="mt-5 grid grid-cols-3 divide-x border-t pt-5 text-center"> ` | Agrupa elementos en un contenedor. |
| 1622 | ` {( ` | Abre o cierra los delimitadores de la estructura. |
| 1623 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1624 | ` ["Vendidos", vendidos], ` | Aporta texto o contenido al elemento abierto. |
| 1625 | ` ["Entregados", entregados], ` | Aporta texto o contenido al elemento abierto. |
| 1626 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1627 | ` "Disponibles", ` | Aporta texto o contenido al elemento abierto. |
| 1628 | ` resumen?.cabezasActuales ?? "—", ` | Aporta texto o contenido al elemento abierto. |
| 1629 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 1630 | ` ] as const ` | Aporta texto o contenido al elemento abierto. |
| 1631 | ` ).map(([texto, n]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1632 | ` <div key={texto}> ` | Agrupa elementos en un contenedor. |
| 1633 | ` <b className="block text-2xl"> ` | Abre el elemento ` b `. |
| 1634 | ` {datos ? n : "—"} ` | Aporta texto o contenido al elemento abierto. |
| 1635 | ` </b> ` | Cierra el elemento ` b `. |
| 1636 | ` <span className="text-xs text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1637 | ` {texto} ` | Aporta texto o contenido al elemento abierto. |
| 1638 | ` </span> ` | Cierra el elemento ` span `. |
| 1639 | ` </div> ` | Cierra el elemento ` div `. |
| 1640 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1641 | ` </div> ` | Cierra el elemento ` div `. |
| 1642 | ` </section> ` | Cierra el elemento ` section `. |
| 1644 | ` {/* MENSAJES */} ` | Comentario que describe ` MENSAJES `. |
| 1646 | ` {error && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1647 | ` <p ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1648 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1649 | ` className="flex gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 1650 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1651 | ` <AlertCircle size={18} /> ` | Renderiza el componente ` AlertCircle `. |
| 1652 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 1653 | ` </p> ` | Cierra el elemento ` p `. |
| 1654 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1656 | ` {mensaje && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1657 | ` <p ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1658 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 1659 | ` className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 1660 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1661 | ` {mensaje} ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1662 | ` </p> ` | Cierra el elemento ` p `. |
| 1663 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1665 | ` {resumen && !resumen.modoCompatible && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1666 | ` <p className="rounded-xl bg-amber-50 p-4 text-sm"> ` | Añade un párrafo. |
| 1667 | ` Este lote requiere conciliación antes de vender ` | Aporta texto o contenido al elemento abierto. |
| 1668 | ` por cantidad. ` | Aporta texto o contenido al elemento abierto. |
| 1669 | ` </p> ` | Cierra el elemento ` p `. |
| 1670 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1672 | ` {/* POR ENTREGAR */} ` | Comentario que describe ` POR ENTREGAR `. |
| 1674 | ` {pendientesEntrega.length > 0 && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1675 | ` <section> ` | Abre el elemento ` section `. |
| 1676 | ` <h3 className="mb-3 text-xl font-bold"> ` | Abre el elemento ` h3 `. |
| 1677 | ` Por entregar ({pendientesEntrega.length}) ` | Aporta texto o contenido al elemento abierto. |
| 1678 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1680 | ` <div className="grid gap-3 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 1681 | ` {pendientesEntrega.map(({ venta, mov }) => { ` | Transforma cada elemento mediante la función indicada. |
| 1682 | ` const b = balances.get(venta.id)!; ` | Invoca ` balances.get ` con los argumentos indicados y guarda el resultado en ` b `. |
| 1684 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1685 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 1686 | ` key={venta.id} ` | Identifica el elemento dentro de la lista de React mediante ` {venta.id} `. |
| 1687 | ` className="rounded-2xl bg-white p-4" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-white p-4" `. |
| 1688 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1689 | ` <b> ` | Abre el elemento ` b `. |
| 1690 | ` {venta.comprador.nombres}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1691 | ` {venta.comprador.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 1692 | ` </b> ` | Cierra el elemento ` b `. |
| 1694 | ` <p className="text-sm text-slate-600"> ` | Añade un párrafo. |
| 1695 | ` {mov.cantidad} bovinos ·{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1696 | ` {b.cantidadPendienteEntrega} por entregar ·{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1697 | ` {dinero(venta.total)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1698 | ` </p> ` | Cierra el elemento ` p `. |
| 1699 | ` {b.entregaProgramada && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1700 | ` <p className="mt-1 text-sm font-semibold text-amber-800"> ` | Añade un párrafo. |
| 1701 | ` Programada para el {fecha(b.entregaProgramada.fecha)} ·{" "} ` | Invoca ` fecha ` con los argumentos indicados. |
| 1702 | ` {b.entregaProgramada.cantidad} cabezas ` | Aporta texto o contenido al elemento abierto. |
| 1703 | ` </p> ` | Cierra el elemento ` p `. |
| 1704 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1706 | ` <div className="mt-3 flex gap-2"> ` | Agrupa elementos en un contenedor. |
| 1707 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1708 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1709 | ` disabled={operando} ` | Determina si el control está deshabilitado mediante ` {operando} `. |
| 1710 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1711 | ` abrirOperacion("ENTREGA", venta.id) ` | Invoca ` abrirOperacion ` con los argumentos indicados. |
| 1712 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1713 | `` className={`${boton} flex-1 bg-yellow-200`} `` | Aplica clases de estilo mediante `` {`${boton} flex-1 bg-yellow-200`} ``. |
| 1714 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1715 | ` Entregar ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1716 | ` </button> ` | Cierra el elemento ` button `. |
| 1718 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1719 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1720 | ` disabled={operando \|\| b.pagada} ` | Determina si el control está deshabilitado mediante ` {operando \|\| b.pagada} `. |
| 1721 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1722 | ` abrirOperacion("COBRO", venta.id) ` | Invoca ` abrirOperacion ` con los argumentos indicados. |
| 1723 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1724 | `` className={`${boton} flex-1 bg-emerald-50 text-emerald-800`} `` | Aplica clases de estilo mediante `` {`${boton} flex-1 bg-emerald-50 text-emerald-800`} ``. |
| 1725 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1726 | ` {b.pagada ? "Pagado" : "Abonar / Pagar"} ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1727 | ` </button> ` | Cierra el elemento ` button `. |
| 1728 | ` </div> ` | Cierra el elemento ` div `. |
| 1729 | ` </article> ` | Cierra el elemento ` article `. |
| 1730 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1731 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 1732 | ` </div> ` | Cierra el elemento ` div `. |
| 1733 | ` </section> ` | Cierra el elemento ` section `. |
| 1734 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1736 | ` {/* ENCARGOS */} ` | Comentario que describe ` ENCARGOS `. |
| 1738 | ` {pendientes.length > 0 && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1739 | ` <section> ` | Abre el elemento ` section `. |
| 1740 | ` <h3 className="mb-3 text-xl font-bold"> ` | Abre el elemento ` h3 `. |
| 1741 | ` Encargos pendientes ({pendientes.length}) ` | Aporta texto o contenido al elemento abierto. |
| 1742 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1744 | ` <div className="grid gap-3 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 1745 | ` {pendientes.map(({ venta, mov }) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1746 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 1747 | ` key={venta.id} ` | Identifica el elemento dentro de la lista de React mediante ` {venta.id} `. |
| 1748 | ` className="rounded-2xl bg-white p-4" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-white p-4" `. |
| 1749 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1750 | ` <b> ` | Abre el elemento ` b `. |
| 1751 | ` {venta.comprador.nombres}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1752 | ` {venta.comprador.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 1753 | ` </b> ` | Cierra el elemento ` b `. |
| 1755 | ` <p className="text-sm"> ` | Añade un párrafo. |
| 1756 | ` {mov.cantidad} cabezas · {dinero(venta.total)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1757 | ` </p> ` | Cierra el elemento ` p `. |
| 1759 | ` <div className="mt-3 flex gap-2"> ` | Agrupa elementos en un contenedor. |
| 1760 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1761 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1762 | ` disabled={operando} ` | Determina si el control está deshabilitado mediante ` {operando} `. |
| 1763 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1764 | ` void cambiarEstado(venta.id, true) ` | Invoca ` cambiarEstado ` con los argumentos indicados. |
| 1765 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1766 | `` className={`${boton} flex-1 bg-yellow-200`} `` | Aplica clases de estilo mediante `` {`${boton} flex-1 bg-yellow-200`} ``. |
| 1767 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1768 | ` Confirmar ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1769 | ` </button> ` | Cierra el elemento ` button `. |
| 1771 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1772 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1773 | ` disabled={operando} ` | Determina si el control está deshabilitado mediante ` {operando} `. |
| 1774 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1775 | ` void cambiarEstado(venta.id, false) ` | Invoca ` cambiarEstado ` con los argumentos indicados. |
| 1776 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1777 | `` className={`${boton} flex-1 bg-slate-100`} `` | Aplica clases de estilo mediante `` {`${boton} flex-1 bg-slate-100`} ``. |
| 1778 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1779 | ` Cancelar ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1780 | ` </button> ` | Cierra el elemento ` button `. |
| 1781 | ` </div> ` | Cierra el elemento ` div `. |
| 1782 | ` </article> ` | Cierra el elemento ` article `. |
| 1783 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1784 | ` </div> ` | Cierra el elemento ` div `. |
| 1785 | ` </section> ` | Cierra el elemento ` section `. |
| 1786 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1788 | ` {/* BUSCADOR */} ` | Comentario que describe ` BUSCADOR `. |
| 1790 | ` <div className="flex gap-3 rounded-2xl bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 1791 | ` <Search className="text-slate-500" /> ` | Renderiza el componente ` Search `. |
| 1793 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1794 | ` aria-label="Buscar ventas" ` | Proporciona un nombre accesible mediante ` "Buscar ventas" `. |
| 1795 | ` className="w-full outline-none" ` | Aplica clases de estilo mediante ` "w-full outline-none" `. |
| 1796 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 1797 | ` onChange={(e) => setBusqueda(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setBusqueda(e.target.value)} `. |
| 1798 | ` placeholder="Buscar cliente o venta..." ` | Configura el atributo ` placeholder ` mediante ` "Buscar cliente o venta..." `. |
| 1799 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1801 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1802 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1803 | ` onClick={() => setRecarga((x) => x + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((x) => x + 1)} `. |
| 1804 | ` aria-label="Actualizar" ` | Proporciona un nombre accesible mediante ` "Actualizar" `. |
| 1805 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1806 | ` <RefreshCw size={20} /> ` | Renderiza el componente ` RefreshCw `. |
| 1807 | ` </button> ` | Cierra el elemento ` button `. |
| 1808 | ` </div> ` | Cierra el elemento ` div `. |
| 1810 | ` {/* FILTROS */} ` | Comentario que describe ` FILTROS `. |
| 1812 | ` <div className="flex flex-wrap gap-2"> ` | Agrupa elementos en un contenedor. |
| 1813 | ` {( ` | Abre o cierra los delimitadores de la estructura. |
| 1814 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1815 | ` ["TODAS", "Todas", vigentes.length], ` | Aporta texto o contenido al elemento abierto. |
| 1816 | ` ["ENCARGOS", "Encargos", pendientes.length], ` | Aporta texto o contenido al elemento abierto. |
| 1817 | ` ["DEBEN", "Deben", deben.length], ` | Aporta texto o contenido al elemento abierto. |
| 1818 | ` ["PAGADAS", "Pagadas", pagadas.length], ` | Aporta texto o contenido al elemento abierto. |
| 1819 | ` ] as const ` | Aporta texto o contenido al elemento abierto. |
| 1820 | ` ).map(([id, texto, numero]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1821 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1822 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1823 | ` key={id} ` | Identifica el elemento dentro de la lista de React mediante ` {id} `. |
| 1824 | ` onClick={() => setFiltro(id)} ` | Define la acción al pulsar mediante ` {() => setFiltro(id)} `. |
| 1825 | `` className={`${boton} rounded-full ${ `` | Aplica clases de estilo mediante `` {`${boton} rounded-full ${ ``. |
| 1826 | ` filtro === id ` | Aporta texto o contenido al elemento abierto. |
| 1827 | ` ? "bg-slate-800 text-white" ` | Continúa la expresión con ` ? "bg-slate-800 text-white" `. |
| 1828 | ` : "bg-white text-slate-700" ` | Continúa la expresión con ` : "bg-white text-slate-700" `. |
| 1829 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 1830 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1831 | ` {texto} {numero} ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1832 | ` </button> ` | Cierra el elemento ` button `. |
| 1833 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1834 | ` </div> ` | Cierra el elemento ` div `. |
| 1836 | ` {/* HISTORIAL DE VENTAS */} ` | Comentario que describe ` HISTORIAL DE VENTAS `. |
| 1838 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 1839 | ` <h3 className="text-xl font-bold"> ` | Abre el elemento ` h3 `. |
| 1840 | ` Historial de ventas ` | Aporta texto o contenido al elemento abierto. |
| 1841 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1843 | ` {cargando && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1844 | ` <p className="flex gap-2"> ` | Añade un párrafo. |
| 1845 | ` <LoaderCircle className="animate-spin" /> ` | Renderiza el componente ` LoaderCircle `. |
| 1846 | ` Cargando... ` | Aporta texto o contenido al elemento abierto. |
| 1847 | ` </p> ` | Cierra el elemento ` p `. |
| 1848 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1850 | ` {!cargando && !error && filtradas.length === 0 && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1851 | ` <p className="rounded-xl bg-white p-6 text-slate-500"> ` | Añade un párrafo. |
| 1852 | ` No hay ventas para este filtro. ` | Aporta texto o contenido al elemento abierto. |
| 1853 | ` </p> ` | Cierra el elemento ` p `. |
| 1854 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1856 | ` {filtradas.map(({ venta, mov }) => { ` | Transforma cada elemento mediante la función indicada. |
| 1857 | ` const b = balances.get(venta.id); ` | Invoca ` balances.get ` con los argumentos indicados y guarda el resultado en ` b `. |
| 1858 | ` const confirmado = venta.estado === "CONFIRMADA"; ` | Declara ` confirmado ` y le asigna ` venta.estado === "CONFIRMADA" `. |
| 1860 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1861 | ` <article ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1862 | ` key={venta.id} ` | Identifica el elemento dentro de la lista de React mediante ` {venta.id} `. |
| 1863 | `` className={`rounded-3xl border p-5 ${ `` | Aplica clases de estilo mediante `` {`rounded-3xl border p-5 ${ ``. |
| 1864 | ` confirmado ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1865 | ` ? "border-emerald-200 bg-emerald-50" ` | Continúa la expresión con ` ? "border-emerald-200 bg-emerald-50" `. |
| 1866 | ` : "border-amber-200 bg-amber-50" ` | Continúa la expresión con ` : "border-amber-200 bg-amber-50" `. |
| 1867 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 1868 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1869 | ` <div className="flex gap-3"> ` | Agrupa elementos en un contenedor. |
| 1870 | ` <ShoppingCart size={22} /> ` | Renderiza el componente ` ShoppingCart `. |
| 1872 | ` <div className="min-w-0 flex-1"> ` | Agrupa elementos en un contenedor. |
| 1873 | ` <b className="text-lg"> ` | Abre el elemento ` b `. |
| 1874 | ` {venta.comprador.nombres}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1875 | ` {venta.comprador.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 1876 | ` </b> ` | Cierra el elemento ` b `. |
| 1878 | ` <p className="text-xs"> ` | Añade un párrafo. |
| 1879 | ` {mov.cantidad} bovinos ·{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1880 | ` {fecha(fechaBolivia(new Date(venta.fecha)))} ·{" "} ` | Invoca ` fecha ` con los argumentos indicados. |
| 1881 | ` {venta.numeroVenta} ` | Aporta texto o contenido al elemento abierto. |
| 1882 | ` </p> ` | Cierra el elemento ` p `. |
| 1883 | ` </div> ` | Cierra el elemento ` div `. |
| 1885 | ` <div className="text-right"> ` | Agrupa elementos en un contenedor. |
| 1886 | ` <b>{dinero(venta.total)}</b> ` | Abre el elemento ` b `. |
| 1888 | ` <p className="text-xs"> ` | Añade un párrafo. |
| 1889 | ` {!confirmado ` | Aporta texto o contenido al elemento abierto. |
| 1890 | ` ? "Encargo pendiente" ` | Continúa la expresión con ` ? "Encargo pendiente" `. |
| 1891 | ` : b ` | Continúa la expresión con ` : b `. |
| 1892 | `` ? `${ `` | Continúa la expresión con `` ? `${ ``. |
| 1893 | ` b.entregada ` | Aporta texto o contenido al elemento abierto. |
| 1894 | ` ? "Entregado" ` | Continúa la expresión con ` ? "Entregado" `. |
| 1895 | ` : "Por entregar" ` | Continúa la expresión con ` : "Por entregar" `. |
| 1896 | ` } · ${ ` | Aporta texto o contenido al elemento abierto. |
| 1897 | ` b.pagada ` | Aporta texto o contenido al elemento abierto. |
| 1898 | ` ? "Pagado" ` | Continúa la expresión con ` ? "Pagado" `. |
| 1899 | `` : `Debe ${dinero(b.pendienteCobro)}` `` | Invoca ` dinero ` con los argumentos indicados. |
| 1900 | `` }` `` | Abre o cierra los delimitadores de la estructura. |
| 1901 | ` : "Balance pendiente"} ` | Continúa la expresión con ` : "Balance pendiente"} `. |
| 1902 | ` </p> ` | Cierra el elemento ` p `. |
| 1903 | ` </div> ` | Cierra el elemento ` div `. |
| 1905 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1906 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1907 | ` aria-label="Opciones" ` | Proporciona un nombre accesible mediante ` "Opciones" `. |
| 1908 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1909 | ` setMenu( ` | Invoca ` setMenu ` con los argumentos indicados. |
| 1910 | ` menu === venta.id ? null : venta.id ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1911 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1912 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1913 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1914 | ` <MoreVertical size={19} /> ` | Renderiza el componente ` MoreVertical `. |
| 1915 | ` </button> ` | Cierra el elemento ` button `. |
| 1916 | ` </div> ` | Cierra el elemento ` div `. |
| 1918 | ` {/* OPCIONES DE VENTA */} ` | Comentario que describe ` OPCIONES DE VENTA `. |
| 1920 | ` {menu === venta.id && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1921 | ` <div className="mt-4 space-y-3 rounded-xl bg-white p-3"> ` | Agrupa elementos en un contenedor. |
| 1922 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1923 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1924 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 1925 | ` setDetalle(venta.id); ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 1926 | ` setMenu(null); ` | Invoca ` setMenu ` con los argumentos indicados. |
| 1927 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1928 | ` className="flex items-center gap-2 text-sm font-semibold" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 text-sm font-semibold" `. |
| 1929 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1930 | ` <Printer size={17} /> ` | Renderiza el componente ` Printer `. |
| 1931 | ` Ver detalle e imprimir ` | Aporta texto o contenido al elemento abierto. |
| 1932 | ` </button> ` | Cierra el elemento ` button `. |
| 1934 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1935 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1936 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1937 | ` void compartir(venta, mov.cantidad) ` | Invoca ` compartir ` con los argumentos indicados. |
| 1938 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1939 | ` className="flex items-center gap-2 text-sm" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 text-sm" `. |
| 1940 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1941 | ` <Share2 size={17} /> ` | Renderiza el componente ` Share2 `. |
| 1942 | ` Compartir resumen ` | Aporta texto o contenido al elemento abierto. |
| 1943 | ` </button> ` | Cierra el elemento ` button `. |
| 1944 | ` </div> ` | Cierra el elemento ` div `. |
| 1945 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1947 | ` {confirmado && b && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1948 | ` <p className="mt-3 text-xs"> ` | Añade un párrafo. |
| 1949 | ` <CheckCircle2 ` | Aporta texto o contenido al elemento abierto. |
| 1950 | ` className="mr-1 inline" ` | Aplica clases de estilo mediante ` "mr-1 inline" `. |
| 1951 | ` size={14} ` | Configura el atributo ` size ` mediante ` {14} `. |
| 1952 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1953 | ` {b.cantidadEntregada}/{mov.cantidad} entregados ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1954 | ` {" · "} ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1955 | ` {dinero(b.cobrado)} cobrados ` | Invoca ` dinero ` con los argumentos indicados. |
| 1956 | ` </p> ` | Cierra el elemento ` p `. |
| 1957 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1959 | ` <div className="mt-4 grid grid-cols-2 gap-2"> ` | Agrupa elementos en un contenedor. |
| 1960 | ` {confirmado ? ( ` | Aporta texto o contenido al elemento abierto. |
| 1961 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 1962 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1963 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1964 | ` disabled={operando \|\| !b \|\| b.entregada} ` | Determina si el control está deshabilitado mediante ` {operando \|\| !b \|\| b.entregada} `. |
| 1965 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1966 | ` abrirOperacion("ENTREGA", venta.id) ` | Invoca ` abrirOperacion ` con los argumentos indicados. |
| 1967 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1968 | `` className={`${boton} bg-white text-amber-800`} `` | Aplica clases de estilo mediante `` {`${boton} bg-white text-amber-800`} ``. |
| 1969 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1970 | ` <Truck ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1971 | ` className="mr-1 inline" ` | Aplica clases de estilo mediante ` "mr-1 inline" `. |
| 1972 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 1973 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1974 | ` {b?.entregada ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1975 | ` ? "Entregado" ` | Continúa la expresión con ` ? "Entregado" `. |
| 1976 | ` : "Entregar"} ` | Continúa la expresión con ` : "Entregar"} `. |
| 1977 | ` </button> ` | Cierra el elemento ` button `. |
| 1979 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1980 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1981 | ` disabled={operando \|\| !b \|\| b.pagada} ` | Determina si el control está deshabilitado mediante ` {operando \|\| !b \|\| b.pagada} `. |
| 1982 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1983 | ` abrirOperacion("COBRO", venta.id) ` | Invoca ` abrirOperacion ` con los argumentos indicados. |
| 1984 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1985 | `` className={`${boton} bg-white text-emerald-700`} `` | Aplica clases de estilo mediante `` {`${boton} bg-white text-emerald-700`} ``. |
| 1986 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1987 | ` <Wallet ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1988 | ` className="mr-1 inline" ` | Aplica clases de estilo mediante ` "mr-1 inline" `. |
| 1989 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 1990 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1991 | ` {b?.pagada ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1992 | ` ? "Pagado" ` | Continúa la expresión con ` ? "Pagado" `. |
| 1993 | ` : "Abonar / Pagar"} ` | Continúa la expresión con ` : "Abonar / Pagar"} `. |
| 1994 | ` </button> ` | Cierra el elemento ` button `. |
| 1995 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 1996 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1997 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 1998 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 1999 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2000 | ` disabled={operando} ` | Determina si el control está deshabilitado mediante ` {operando} `. |
| 2001 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 2002 | ` void cambiarEstado(venta.id, true) ` | Invoca ` cambiarEstado ` con los argumentos indicados. |
| 2003 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2004 | `` className={`${boton} bg-yellow-200`} `` | Aplica clases de estilo mediante `` {`${boton} bg-yellow-200`} ``. |
| 2005 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2006 | ` Confirmar ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2007 | ` </button> ` | Cierra el elemento ` button `. |
| 2009 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2010 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2011 | ` disabled={operando} ` | Determina si el control está deshabilitado mediante ` {operando} `. |
| 2012 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 2013 | ` void cambiarEstado(venta.id, false) ` | Invoca ` cambiarEstado ` con los argumentos indicados. |
| 2014 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2015 | `` className={`${boton} bg-white`} `` | Aplica clases de estilo mediante `` {`${boton} bg-white`} ``. |
| 2016 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2017 | ` Cancelar ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2018 | ` </button> ` | Cierra el elemento ` button `. |
| 2019 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 2020 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2021 | ` </div> ` | Cierra el elemento ` div `. |
| 2022 | ` </article> ` | Cierra el elemento ` article `. |
| 2023 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2024 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 2025 | ` </section> ` | Cierra el elemento ` section `. |
| 2027 | ` {/* BOTÓN NUEVA VENTA */} ` | Comentario que describe ` BOTÓN NUEVA VENTA `. |
| 2029 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2030 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2031 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 2032 | ` cargando \|\| ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2033 | ` !resumen?.modoCompatible \|\| ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2034 | ` (resumen?.cabezasActuales ?? 0) < 1 ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2035 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2036 | ` onClick={abrirVenta} ` | Define la acción al pulsar mediante ` {abrirVenta} `. |
| 2037 | ` className="fixed bottom-24 right-5 z-20 flex items-center gap-2 rounded-full bg-slate-900 p-4 font-bold text-white shadow-xl disabled:opacity-40" ` | Aplica clases de estilo mediante ` "fixed bottom-24 right-5 z-20 flex items-center gap-2 rounded-full bg-slate-900 p-4 font-bold text-white shadow-xl disabled:opacity-40" `. |
| 2038 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2039 | ` <Plus ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2040 | ` className="rounded-full bg-yellow-200 p-1 text-black" ` | Aplica clases de estilo mediante ` "rounded-full bg-yellow-200 p-1 text-black" `. |
| 2041 | ` size={30} ` | Asigna o pasa ` {30} ` al nombre ` size `. |
| 2042 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2043 | ` Nueva venta ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2044 | ` </button> ` | Cierra el elemento ` button `. |
| 2046 | ` {/* DETALLE DE VENTA */} ` | Comentario que describe ` DETALLE DE VENTA `. |
| 2048 | ` {detalle && ventaSeleccionada && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2049 | ` <DetalleVenta ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2050 | ` venta={ventaSeleccionada.venta} ` | Asigna o pasa ` {ventaSeleccionada.venta} ` al nombre ` venta `. |
| 2051 | ` movimiento={ventaSeleccionada.mov} ` | Asigna o pasa ` {ventaSeleccionada.mov} ` al nombre ` movimiento `. |
| 2052 | ` balance={balances.get(detalle)} ` | Asigna o pasa ` {balances.get(detalle)} ` al nombre ` balance `. |
| 2053 | ` cerrar={() => setDetalle(null)} ` | Asigna o pasa ` {() => setDetalle(null)} ` al nombre ` cerrar `. |
| 2054 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2055 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2057 | ` {/* FORMULARIO COBROS / ENTREGAS */} ` | Comentario que describe ` FORMULARIO COBROS / ENTREGAS `. |
| 2059 | ` {accion && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2060 | ` <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 sm:items-center sm:p-4"> ` | Agrupa elementos en un contenedor. |
| 2061 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 2062 | ` role="dialog" ` | Configura el atributo ` role ` mediante ` "dialog" `. |
| 2063 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 2064 | ` aria-label="Registrar movimiento" ` | Proporciona un nombre accesible mediante ` "Registrar movimiento" `. |
| 2065 | ` className="max-h-[95vh] w-full max-w-lg overflow-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl" ` | Aplica clases de estilo mediante ` "max-h-[95vh] w-full max-w-lg overflow-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl" `. |
| 2066 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2067 | ` <div className="flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 2068 | ` <h3 className="text-xl font-bold"> ` | Abre el elemento ` h3 `. |
| 2069 | ` {accion.tipo === "COBRO" ` | Aporta texto o contenido al elemento abierto. |
| 2070 | ` ? "Registrar pago" ` | Continúa la expresión con ` ? "Registrar pago" `. |
| 2071 | ` : fechaFuturaDeEntrega ? "Programar entrega" : "Registrar entrega"} ` | Continúa la expresión con ` : fechaFuturaDeEntrega ? "Programar entrega" : "Registrar entrega"} `. |
| 2072 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 2074 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2075 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2076 | ` disabled={operando} ` | Determina si el control está deshabilitado mediante ` {operando} `. |
| 2077 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 2078 | ` setAccion(null); ` | Invoca ` setAccion ` con los argumentos indicados. |
| 2079 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 2080 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 2081 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 2082 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2083 | ` <X /> ` | Renderiza el componente ` X `. |
| 2084 | ` </button> ` | Cierra el elemento ` button `. |
| 2085 | ` </div> ` | Cierra el elemento ` div `. |
| 2087 | ` <form ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2088 | ` className="mt-4 space-y-4" ` | Aplica clases de estilo mediante ` "mt-4 space-y-4" `. |
| 2089 | ` onSubmit={(e) => void registrarOperacion(e)} ` | Define la acción al enviar el formulario mediante ` {(e) => void registrarOperacion(e)} `. |
| 2090 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2091 | ` {accion.tipo === "COBRO" ? ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2092 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 2093 | ` <p> ` | Añade un párrafo. |
| 2094 | ` Saldo pendiente:{" "} ` | Aporta texto o contenido al elemento abierto. |
| 2095 | ` <b> ` | Abre el elemento ` b `. |
| 2096 | ` {dinero( ` | Invoca ` dinero ` con los argumentos indicados. |
| 2097 | ` balances.get(accion.id)?.pendienteCobro ?? 0 ` | Invoca ` balances.get ` con los argumentos indicados. |
| 2098 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2099 | ` </b> ` | Cierra el elemento ` b `. |
| 2100 | ` </p> ` | Cierra el elemento ` p `. |
| 2102 | ` <label className="block text-sm font-semibold"> ` | Etiqueta un campo. |
| 2103 | ` Monto recibido (Bs) ` | Aporta texto o contenido al elemento abierto. |
| 2104 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2105 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2106 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 2107 | ` inputMode="decimal" ` | Configura el atributo ` inputMode ` mediante ` "decimal" `. |
| 2108 | ` value={monto} ` | Establece el valor mostrado o seleccionado mediante ` {monto} `. |
| 2109 | ` onChange={(e) => setMonto(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setMonto(e.target.value)} `. |
| 2110 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2111 | ` </label> ` | Cierra el elemento ` label `. |
| 2113 | ` <label className="block text-sm font-semibold"> ` | Etiqueta un campo. |
| 2114 | ` Medio de pago ` | Aporta texto o contenido al elemento abierto. |
| 2115 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 2116 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2117 | ` value={medio} ` | Establece el valor mostrado o seleccionado mediante ` {medio} `. |
| 2118 | ` onChange={(e) => setMedio(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setMedio(e.target.value)} `. |
| 2119 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2120 | ` <option value="EFECTIVO">Efectivo</option> ` | Define una opción seleccionable. |
| 2121 | ` <option value="QR">QR</option> ` | Define una opción seleccionable. |
| 2122 | ` <option value="TRANSFERENCIA"> ` | Define una opción seleccionable. |
| 2123 | ` Transferencia ` | Aporta texto o contenido al elemento abierto. |
| 2124 | ` </option> ` | Cierra el elemento ` option `. |
| 2125 | ` <option value="OTRO">Otro</option> ` | Define una opción seleccionable. |
| 2126 | ` </select> ` | Cierra el elemento ` select `. |
| 2127 | ` </label> ` | Cierra el elemento ` label `. |
| 2128 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 2129 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 2130 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 2131 | ` <p> ` | Añade un párrafo. |
| 2132 | ` Pendientes:{" "} ` | Especifica el valor o tipo de ` Pendientes ` mediante ` {" "} `. |
| 2133 | ` <b> ` | Abre el elemento ` b `. |
| 2134 | ` {balances.get(accion.id) ` | Invoca ` balances.get ` con los argumentos indicados. |
| 2135 | ` ?.cantidadPendienteEntrega ?? 0} cabezas ` | Continúa la expresión con ` ?.cantidadPendienteEntrega ?? 0} cabezas `. |
| 2136 | ` </b> ` | Cierra el elemento ` b `. |
| 2137 | ` </p> ` | Cierra el elemento ` p `. |
| 2139 | ` {programacionOperacion && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2140 | ` <div className="rounded-xl bg-amber-50 p-3 text-sm"> ` | Agrupa elementos en un contenedor. |
| 2141 | ` <p> ` | Añade un párrafo. |
| 2142 | ` Programada para el {fecha(programacionOperacion.fecha)} ·{" "} ` | Invoca ` fecha ` con los argumentos indicados. |
| 2143 | ` {programacionOperacion.cantidad} cabezas ` | Aporta texto o contenido al elemento abierto. |
| 2144 | ` </p> ` | Cierra el elemento ` p `. |
| 2145 | ` <div className="mt-2 flex flex-wrap gap-3"> ` | Agrupa elementos en un contenedor. |
| 2146 | ` {fechaFuturaDeEntrega && ( ` | Aporta texto o contenido al elemento abierto. |
| 2147 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 2148 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 2149 | ` className="font-semibold text-slate-800 underline" ` | Aplica clases de estilo mediante ` "font-semibold text-slate-800 underline" `. |
| 2150 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 2151 | ` setFechaOperacion(hoy()); ` | Invoca ` setFechaOperacion ` con los argumentos indicados. |
| 2152 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 2153 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 2154 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2155 | ` Usar la fecha de hoy ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2156 | ` </button> ` | Cierra el elemento ` button `. |
| 2157 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2158 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2159 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2160 | ` disabled={operando} ` | Determina si el control está deshabilitado mediante ` {operando} `. |
| 2161 | ` className="font-semibold text-red-700 underline" ` | Aplica clases de estilo mediante ` "font-semibold text-red-700 underline" `. |
| 2162 | ` onClick={() => void cancelarProgramacion(accion.id)} ` | Define la acción al pulsar mediante ` {() => void cancelarProgramacion(accion.id)} `. |
| 2163 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2164 | ` Quitar programación ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2165 | ` </button> ` | Cierra el elemento ` button `. |
| 2166 | ` </div> ` | Cierra el elemento ` div `. |
| 2167 | ` </div> ` | Cierra el elemento ` div `. |
| 2168 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2170 | ` <label className="block text-sm font-semibold"> ` | Etiqueta un campo. |
| 2171 | ` {fechaFuturaDeEntrega ? "Cabezas a entregar" : "Cabezas entregadas"} ` | Aporta texto o contenido al elemento abierto. |
| 2172 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2173 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2174 | ` type="number" ` | Configura el atributo ` type ` mediante ` "number" `. |
| 2175 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 2176 | ` min={1} ` | Configura el atributo ` min ` mediante ` {1} `. |
| 2177 | ` step={1} ` | Configura el atributo ` step ` mediante ` {1} `. |
| 2178 | ` max={ ` | Configura el atributo ` max ` mediante ` { `. |
| 2179 | ` balances.get(accion.id) ` | Invoca ` balances.get ` con los argumentos indicados. |
| 2180 | ` ?.cantidadPendienteEntrega ` | Continúa la expresión con ` ?.cantidadPendienteEntrega `. |
| 2181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2182 | ` value={entregaCantidad} ` | Establece el valor mostrado o seleccionado mediante ` {entregaCantidad} `. |
| 2183 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 2184 | ` setEntregaCantidad(e.target.value) ` | Invoca ` setEntregaCantidad ` con los argumentos indicados. |
| 2185 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2186 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2187 | ` </label> ` | Cierra el elemento ` label `. |
| 2189 | ` <label className="block text-sm font-semibold"> ` | Etiqueta un campo. |
| 2190 | ` Lugar de entrega ` | Aporta texto o contenido al elemento abierto. |
| 2191 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2192 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2193 | ` maxLength={255} ` | Configura el atributo ` maxLength ` mediante ` {255} `. |
| 2194 | ` value={lugar} ` | Establece el valor mostrado o seleccionado mediante ` {lugar} `. |
| 2195 | ` onChange={(e) => setLugar(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setLugar(e.target.value)} `. |
| 2196 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2197 | ` </label> ` | Cierra el elemento ` label `. |
| 2198 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 2199 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2201 | ` <label className="block text-sm font-semibold"> ` | Etiqueta un campo. |
| 2202 | ` {fechaFuturaDeEntrega ? "Fecha prevista" : "Fecha"} ` | Aporta texto o contenido al elemento abierto. |
| 2203 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2204 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2205 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 2206 | ` type="date" ` | Configura el atributo ` type ` mediante ` "date" `. |
| 2207 | ` min={fechaMinimaOperacion} ` | Configura el atributo ` min ` mediante ` {fechaMinimaOperacion} `. |
| 2208 | ` max={accion.tipo === "COBRO" ? hoy() : undefined} ` | Configura el atributo ` max ` mediante ` {accion.tipo === "COBRO" ? hoy() : undefined} `. |
| 2209 | ` aria-describedby="fecha-movimiento-ayuda" ` | Configura el atributo ` aria-describedby ` mediante ` "fecha-movimiento-ayuda" `. |
| 2210 | ` value={fechaOperacion} ` | Establece el valor mostrado o seleccionado mediante ` {fechaOperacion} `. |
| 2211 | ` onInvalid={(e) => { ` | Configura el atributo ` onInvalid ` mediante ` {(e) => { `. |
| 2212 | ` e.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 2213 | ` setError(validarFechaOperacion(e.currentTarget.value)); ` | Invoca ` setError ` con los argumentos indicados. |
| 2214 | ` e.currentTarget.focus(); ` | Solicita que el elemento o la ventana reciba el foco. |
| 2215 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 2216 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 2217 | ` setFechaOperacion(e.target.value); ` | Invoca ` setFechaOperacion ` con los argumentos indicados. |
| 2218 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 2219 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 2220 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2221 | ` <span ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2222 | ` id="fecha-movimiento-ayuda" ` | Asigna o pasa ` "fecha-movimiento-ayuda" ` al nombre ` id `. |
| 2223 | ` className="mt-1 block text-xs font-normal text-slate-600" ` | Aplica clases de estilo mediante ` "mt-1 block text-xs font-normal text-slate-600" `. |
| 2224 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2225 | `` {fechaMinimaOperacion && `Desde el ${fecha(fechaMinimaOperacion)}. `} `` | Invoca ` fecha ` con los argumentos indicados. |
| 2226 | ` {accion.tipo === "COBRO" ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2227 | `` ? `Hasta el ${fecha(hoy())} (hora de Bolivia).` `` | Invoca ` fecha ` con los argumentos indicados. |
| 2228 | ` : "Elige una fecha futura para programar la entrega."} ` | Continúa la expresión con ` : "Elige una fecha futura para programar la entrega."} `. |
| 2229 | ` </span> ` | Cierra el elemento ` span `. |
| 2230 | ` </label> ` | Cierra el elemento ` label `. |
| 2232 | ` <label className="block text-sm font-semibold"> ` | Etiqueta un campo. |
| 2233 | ` Observación ` | Aporta texto o contenido al elemento abierto. |
| 2234 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 2235 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2236 | ` rows={2} ` | Configura el atributo ` rows ` mediante ` {2} `. |
| 2237 | ` value={notaOperacion} ` | Establece el valor mostrado o seleccionado mediante ` {notaOperacion} `. |
| 2238 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 2239 | ` setNotaOperacion(e.target.value) ` | Invoca ` setNotaOperacion ` con los argumentos indicados. |
| 2240 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2241 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2242 | ` </label> ` | Cierra el elemento ` label `. |
| 2244 | ` {error && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2245 | ` <p role="alert" className="text-sm text-red-700"> ` | Añade un párrafo. |
| 2246 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 2247 | ` </p> ` | Cierra el elemento ` p `. |
| 2248 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2250 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2251 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 2252 | ` disabled={operando} ` | Determina si el control está deshabilitado mediante ` {operando} `. |
| 2253 | `` className={`${boton} w-full bg-yellow-200`} `` | Aplica clases de estilo mediante `` {`${boton} w-full bg-yellow-200`} ``. |
| 2254 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2255 | ` {operando ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2256 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 2257 | ` : fechaFuturaDeEntrega ` | Continúa la expresión con ` : fechaFuturaDeEntrega `. |
| 2258 | ` ? programacionOperacion ? "Actualizar programación" : "Programar entrega" ` | Continúa la expresión con ` ? programacionOperacion ? "Actualizar programación" : "Programar entrega" `. |
| 2259 | ` : accion.tipo === "ENTREGA" ? "Registrar entrega realizada" : "Guardar movimiento"} ` | Continúa la expresión con ` : accion.tipo === "ENTREGA" ? "Registrar entrega realizada" : "Guardar movimiento"} `. |
| 2260 | ` </button> ` | Cierra el elemento ` button `. |
| 2261 | ` </form> ` | Cierra el elemento ` form `. |
| 2262 | ` </div> ` | Cierra el elemento ` div `. |
| 2263 | ` </div> ` | Cierra el elemento ` div `. |
| 2264 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2266 | ` {/* ========================================== ` | Comentario o separador visual del código. |
| 2267 | ` FORMULARIO NUEVA VENTA ` | Comentario que describe ` FORMULARIO NUEVA VENTA `. |
| 2268 | ` ========================================== */} ` | Comentario o separador visual del código. |
| 2270 | ` {modalVenta && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2271 | ` <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"> ` | Agrupa elementos en un contenedor. |
| 2272 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 2273 | ` role="dialog" ` | Configura el atributo ` role ` mediante ` "dialog" `. |
| 2274 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 2275 | ` aria-label="Nueva venta" ` | Proporciona un nombre accesible mediante ` "Nueva venta" `. |
| 2276 | ` className="flex max-h-[97vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-slate-50 sm:rounded-3xl" ` | Aplica clases de estilo mediante ` "flex max-h-[97vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-slate-50 sm:rounded-3xl" `. |
| 2277 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2278 | ` {/* ENCABEZADO MORADO */} ` | Comentario que describe ` ENCABEZADO MORADO `. |
| 2280 | ` <div className="bg-[#6954df] p-5 text-white"> ` | Agrupa elementos en un contenedor. |
| 2281 | ` <div className="flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 2282 | ` <h3 className="text-2xl font-extrabold"> ` | Abre el elemento ` h3 `. |
| 2283 | ` Nueva venta · Lote {loteId} ` | Aporta texto o contenido al elemento abierto. |
| 2284 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 2286 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2287 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2288 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 2289 | ` onClick={() => setModalVenta(false)} ` | Define la acción al pulsar mediante ` {() => setModalVenta(false)} `. |
| 2290 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 2291 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2292 | ` <X /> ` | Renderiza el componente ` X `. |
| 2293 | ` </button> ` | Cierra el elemento ` button `. |
| 2294 | ` </div> ` | Cierra el elemento ` div `. |
| 2296 | ` <div className="mt-4 grid grid-cols-2 gap-2"> ` | Agrupa elementos en un contenedor. |
| 2297 | ` {(["VENTA", "ENCARGO"] as const).map((x) => ( ` | Transforma cada elemento mediante la función indicada. |
| 2298 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 2299 | ` key={x} ` | Identifica el elemento dentro de la lista de React mediante ` {x} `. |
| 2300 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 2301 | ` onClick={() => setModo(x)} ` | Define la acción al pulsar mediante ` {() => setModo(x)} `. |
| 2302 | `` className={`${boton} ${ `` | Aplica clases de estilo mediante `` {`${boton} ${ ``. |
| 2303 | ` modo === x ` | Aporta texto o contenido al elemento abierto. |
| 2304 | ` ? "bg-white text-violet-700" ` | Continúa la expresión con ` ? "bg-white text-violet-700" `. |
| 2305 | ` : "bg-white/20 text-white" ` | Continúa la expresión con ` : "bg-white/20 text-white" `. |
| 2306 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 2307 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2308 | ` {x === "VENTA" ? "Venta" : "Encargo"} ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2309 | ` </button> ` | Cierra el elemento ` button `. |
| 2310 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 2311 | ` </div> ` | Cierra el elemento ` div `. |
| 2313 | ` <label className="mt-4 block font-bold"> ` | Etiqueta un campo. |
| 2314 | ` ¿A quién le vendés? ` | Aporta texto o contenido al elemento abierto. |
| 2315 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2316 | `` className={`${campo} mt-2 text-slate-900`} `` | Aplica clases de estilo mediante `` {`${campo} mt-2 text-slate-900`} ``. |
| 2317 | ` placeholder="Buscar comprador" ` | Configura el atributo ` placeholder ` mediante ` "Buscar comprador" `. |
| 2318 | ` value={clienteTexto} ` | Establece el valor mostrado o seleccionado mediante ` {clienteTexto} `. |
| 2319 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 2320 | ` setClienteTexto(e.target.value); ` | Invoca ` setClienteTexto ` con los argumentos indicados. |
| 2321 | ` setClienteId(""); ` | Invoca ` setClienteId ` con los argumentos indicados. |
| 2322 | ` setClienteNuevoId(""); ` | Invoca ` setClienteNuevoId ` con los argumentos indicados. |
| 2323 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 2324 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2325 | ` </label> ` | Cierra el elemento ` label `. |
| 2326 | ` </div> ` | Cierra el elemento ` div `. |
| 2328 | ` <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5"> ` | Agrupa elementos en un contenedor. |
| 2329 | ` {/* COMPRADORES */} ` | Comentario que describe ` COMPRADORES `. |
| 2331 | ` {!clienteId && ( ` | Aporta texto o contenido al elemento abierto. |
| 2332 | ` <div className="rounded-2xl bg-white p-3"> ` | Agrupa elementos en un contenedor. |
| 2333 | ` <div className="max-h-28 overflow-y-auto"> ` | Agrupa elementos en un contenedor. |
| 2334 | ` {coincidencias.map((c) => ( ` | Transforma cada elemento mediante la función indicada. |
| 2335 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 2336 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 2337 | ` key={c.id} ` | Identifica el elemento dentro de la lista de React mediante ` {c.id} `. |
| 2338 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 2339 | ` setClienteTexto( ` | Invoca ` setClienteTexto ` con los argumentos indicados. |
| 2340 | `` `${c.nombres} ${c.apellidos}` `` | Aporta texto o contenido al elemento abierto. |
| 2341 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2342 | ` setClienteId(c.id); ` | Invoca ` setClienteId ` con los argumentos indicados. |
| 2343 | ` setRegistroCliente(false); ` | Invoca ` setRegistroCliente ` con los argumentos indicados. |
| 2344 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 2345 | ` className="block w-full rounded-xl p-2 text-left text-sm hover:bg-violet-50" ` | Aplica clases de estilo mediante ` "block w-full rounded-xl p-2 text-left text-sm hover:bg-violet-50" `. |
| 2346 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2347 | ` {c.nombres} {c.apellidos} · {c.telefono} ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2348 | ` </button> ` | Cierra el elemento ` button `. |
| 2349 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 2350 | ` </div> ` | Cierra el elemento ` div `. |
| 2352 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2353 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2354 | ` className="mt-2 font-bold text-violet-700" ` | Aplica clases de estilo mediante ` "mt-2 font-bold text-violet-700" `. |
| 2355 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 2356 | ` setRegistroCliente(!registroCliente); ` | Invoca ` setRegistroCliente ` con los argumentos indicados. |
| 2357 | ` setNuevoNombre(clienteTexto.trim()); ` | Invoca ` setNuevoNombre ` con los argumentos indicados. |
| 2358 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 2359 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 2360 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2361 | ` + Registrar comprador nuevo ` | Continúa la expresión con ` + Registrar comprador nuevo `. |
| 2362 | ` </button> ` | Cierra el elemento ` button `. |
| 2363 | ` </div> ` | Cierra el elemento ` div `. |
| 2364 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2366 | ` {clienteId && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2367 | ` <p className="rounded-xl bg-emerald-50 p-3 text-sm"> ` | Añade un párrafo. |
| 2368 | ` Comprador seleccionado:{" "} ` | Aporta texto o contenido al elemento abierto. |
| 2369 | ` <b>{clienteTexto}</b> ` | Abre el elemento ` b `. |
| 2370 | ` </p> ` | Cierra el elemento ` p `. |
| 2371 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2373 | ` {/* FORMULARIO COMPRADOR */} ` | Comentario que describe ` FORMULARIO COMPRADOR `. |
| 2375 | ` {registroCliente && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2376 | ` <section className="space-y-3 rounded-2xl border border-violet-200 bg-white p-4"> ` | Abre el elemento ` section `. |
| 2377 | ` <h4 className="font-bold text-violet-700"> ` | Abre el elemento ` h4 `. |
| 2378 | ` Registrar comprador ` | Aporta texto o contenido al elemento abierto. |
| 2379 | ` </h4> ` | Cierra el elemento ` h4 `. |
| 2381 | ` <label className="block text-sm"> ` | Etiqueta un campo. |
| 2382 | ` Nombres ` | Aporta texto o contenido al elemento abierto. |
| 2383 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2384 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2385 | ` value={nuevoNombre} ` | Establece el valor mostrado o seleccionado mediante ` {nuevoNombre} `. |
| 2386 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 2387 | ` setNuevoNombre(e.target.value) ` | Invoca ` setNuevoNombre ` con los argumentos indicados. |
| 2388 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2389 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2390 | ` </label> ` | Cierra el elemento ` label `. |
| 2392 | ` <label className="block text-sm"> ` | Etiqueta un campo. |
| 2393 | ` Apellidos ` | Aporta texto o contenido al elemento abierto. |
| 2394 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2395 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2396 | ` value={nuevoApellido} ` | Establece el valor mostrado o seleccionado mediante ` {nuevoApellido} `. |
| 2397 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 2398 | ` setNuevoApellido(e.target.value) ` | Invoca ` setNuevoApellido ` con los argumentos indicados. |
| 2399 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2400 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2401 | ` </label> ` | Cierra el elemento ` label `. |
| 2403 | ` <label className="block text-sm"> ` | Etiqueta un campo. |
| 2404 | ` Teléfono ` | Aporta texto o contenido al elemento abierto. |
| 2405 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2406 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2407 | ` type="tel" ` | Configura el atributo ` type ` mediante ` "tel" `. |
| 2408 | ` value={nuevoTelefono} ` | Establece el valor mostrado o seleccionado mediante ` {nuevoTelefono} `. |
| 2409 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 2410 | ` setNuevoTelefono(e.target.value) ` | Invoca ` setNuevoTelefono ` con los argumentos indicados. |
| 2411 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2412 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2413 | ` </label> ` | Cierra el elemento ` label `. |
| 2415 | ` <label className="block text-sm"> ` | Etiqueta un campo. |
| 2416 | ` CI/NIT (opcional) ` | Aporta texto o contenido al elemento abierto. |
| 2417 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2418 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2419 | ` value={nuevoCi} ` | Establece el valor mostrado o seleccionado mediante ` {nuevoCi} `. |
| 2420 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 2421 | ` setNuevoCi(e.target.value) ` | Invoca ` setNuevoCi ` con los argumentos indicados. |
| 2422 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2423 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2424 | ` </label> ` | Cierra el elemento ` label `. |
| 2426 | ` <label className="block text-sm"> ` | Etiqueta un campo. |
| 2427 | ` Dirección (opcional) ` | Aporta texto o contenido al elemento abierto. |
| 2428 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2429 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2430 | ` value={nuevoDireccion} ` | Establece el valor mostrado o seleccionado mediante ` {nuevoDireccion} `. |
| 2431 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 2432 | ` setNuevoDireccion(e.target.value) ` | Invoca ` setNuevoDireccion ` con los argumentos indicados. |
| 2433 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2434 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2435 | ` </label> ` | Cierra el elemento ` label `. |
| 2437 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2438 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2439 | ` disabled={creandoCliente} ` | Determina si el control está deshabilitado mediante ` {creandoCliente} `. |
| 2440 | ` onClick={() => void crearCliente()} ` | Define la acción al pulsar mediante ` {() => void crearCliente()} `. |
| 2441 | `` className={`${boton} bg-yellow-200`} `` | Aplica clases de estilo mediante `` {`${boton} bg-yellow-200`} ``. |
| 2442 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2443 | ` {creandoCliente ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2444 | ` ? "Registrando..." ` | Continúa la expresión con ` ? "Registrando..." `. |
| 2445 | ` : "Guardar comprador"} ` | Continúa la expresión con ` : "Guardar comprador"} `. |
| 2446 | ` </button> ` | Cierra el elemento ` button `. |
| 2447 | ` </section> ` | Cierra el elemento ` section `. |
| 2448 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2450 | ` {/* DATOS DE VENTA */} ` | Comentario que describe ` DATOS DE VENTA `. |
| 2452 | ` <section className="space-y-4 rounded-2xl bg-white p-5"> ` | Abre el elemento ` section `. |
| 2453 | ` <p className="text-xs font-bold tracking-widest text-slate-400"> ` | Añade un párrafo. |
| 2454 | ` 1 · QUÉ VENDE ` | Aporta texto o contenido al elemento abierto. |
| 2455 | ` </p> ` | Cierra el elemento ` p `. |
| 2457 | ` <span className="inline-block rounded-full bg-violet-700 px-4 py-2 text-sm text-white"> ` | Agrupa contenido dentro de una línea. |
| 2458 | ` Ganado bovino ` | Aporta texto o contenido al elemento abierto. |
| 2459 | ` </span> ` | Cierra el elemento ` span `. |
| 2461 | ` <p className="text-xs font-bold tracking-widest text-slate-400"> ` | Añade un párrafo. |
| 2462 | ` 2 · PRECIO ` | Aporta texto o contenido al elemento abierto. |
| 2463 | ` </p> ` | Cierra el elemento ` p `. |
| 2465 | ` <div className="flex flex-wrap gap-2"> ` | Agrupa elementos en un contenedor. |
| 2466 | ` {( ` | Abre o cierra los delimitadores de la estructura. |
| 2467 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 2468 | ` ["CABEZA", "Por cabeza"], ` | Aporta texto o contenido al elemento abierto. |
| 2469 | ` ["KG", "Por kilo"], ` | Aporta texto o contenido al elemento abierto. |
| 2470 | ` ["TOTAL", "Total negociado"], ` | Aporta texto o contenido al elemento abierto. |
| 2471 | ` ] as const ` | Aporta texto o contenido al elemento abierto. |
| 2472 | ` ).map(([id, texto]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 2473 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 2474 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 2475 | ` key={id} ` | Identifica el elemento dentro de la lista de React mediante ` {id} `. |
| 2476 | ` onClick={() => setTipoPrecio(id)} ` | Define la acción al pulsar mediante ` {() => setTipoPrecio(id)} `. |
| 2477 | `` className={`${boton} ${ `` | Aplica clases de estilo mediante `` {`${boton} ${ ``. |
| 2478 | ` tipoPrecio === id ` | Aporta texto o contenido al elemento abierto. |
| 2479 | ` ? "bg-violet-700 text-white" ` | Continúa la expresión con ` ? "bg-violet-700 text-white" `. |
| 2480 | ` : "bg-slate-100" ` | Continúa la expresión con ` : "bg-slate-100" `. |
| 2481 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 2482 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2483 | ` {texto} ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2484 | ` </button> ` | Cierra el elemento ` button `. |
| 2485 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 2486 | ` </div> ` | Cierra el elemento ` div `. |
| 2488 | ` <label className="block text-sm font-semibold"> ` | Etiqueta un campo. |
| 2489 | ` {tipoPrecio === "CABEZA" ` | Aporta texto o contenido al elemento abierto. |
| 2490 | ` ? "Bs por bovino" ` | Continúa la expresión con ` ? "Bs por bovino" `. |
| 2491 | ` : tipoPrecio === "KG" ` | Continúa la expresión con ` : tipoPrecio === "KG" `. |
| 2492 | ` ? "Bs por kilo" ` | Continúa la expresión con ` ? "Bs por kilo" `. |
| 2493 | ` : "Bs total"} ` | Continúa la expresión con ` : "Bs total"} `. |
| 2495 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2496 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 2497 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2498 | ` inputMode="decimal" ` | Configura el atributo ` inputMode ` mediante ` "decimal" `. |
| 2499 | ` placeholder="0.00" ` | Configura el atributo ` placeholder ` mediante ` "0.00" `. |
| 2500 | ` value={precio} ` | Establece el valor mostrado o seleccionado mediante ` {precio} `. |
| 2501 | ` onChange={(e) => setPrecio(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setPrecio(e.target.value)} `. |
| 2502 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2503 | ` </label> ` | Cierra el elemento ` label `. |
| 2505 | ` <p className="text-xs font-bold tracking-widest text-slate-400"> ` | Añade un párrafo. |
| 2506 | ` 3 · CABEZAS Y PESO ` | Aporta texto o contenido al elemento abierto. |
| 2507 | ` </p> ` | Cierra el elemento ` p `. |
| 2509 | ` <div className="flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 2510 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 2511 | ` Bovinos · {resumen?.cabezasActuales ?? "—"} disponibles ` | Aporta texto o contenido al elemento abierto. |
| 2512 | ` </span> ` | Cierra el elemento ` span `. |
| 2514 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 2515 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 2516 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 2517 | ` aria-label="Menos" ` | Proporciona un nombre accesible mediante ` "Menos" `. |
| 2518 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 2519 | ` setCantidad((x) => Math.max(1, x - 1)) ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 2520 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2521 | ` className="rounded-full bg-violet-100 p-2" ` | Aplica clases de estilo mediante ` "rounded-full bg-violet-100 p-2" `. |
| 2522 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2523 | ` <Minus size={16} /> ` | Renderiza el componente ` Minus `. |
| 2524 | ` </button> ` | Cierra el elemento ` button `. |
| 2526 | ` <input ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2527 | ` aria-label="Cantidad" ` | Proporciona un nombre accesible mediante ` "Cantidad" `. |
| 2528 | ` className="w-16 rounded-xl border p-2 text-center" ` | Aplica clases de estilo mediante ` "w-16 rounded-xl border p-2 text-center" `. |
| 2529 | ` type="number" ` | Asigna o pasa ` "number" ` al nombre ` type `. |
| 2530 | ` min={1} ` | Asigna o pasa ` {1} ` al nombre ` min `. |
| 2531 | ` step={1} ` | Asigna o pasa ` {1} ` al nombre ` step `. |
| 2532 | ` max={resumen?.cabezasActuales} ` | Asigna o pasa ` {resumen?.cabezasActuales} ` al nombre ` max `. |
| 2533 | ` value={cantidad} ` | Establece el valor mostrado o seleccionado mediante ` {cantidad} `. |
| 2534 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 2535 | ` setCantidad(Number(e.target.value)) ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 2536 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2537 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2539 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2540 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2541 | ` aria-label="Más" ` | Proporciona un nombre accesible mediante ` "Más" `. |
| 2542 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 2543 | ` setCantidad((x) => ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 2544 | ` Math.min( ` | Invoca ` Math.min ` con los argumentos indicados. |
| 2545 | ` resumen?.cabezasActuales ?? x, ` | Incluye ` resumen?.cabezasActuales ?? x ` en la lista de elementos, argumentos o campos actual. |
| 2546 | ` x + 1 ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2547 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 2548 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 2549 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2550 | ` className="rounded-full bg-violet-100 p-2" ` | Aplica clases de estilo mediante ` "rounded-full bg-violet-100 p-2" `. |
| 2551 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2552 | ` <Plus size={16} /> ` | Renderiza el componente ` Plus `. |
| 2553 | ` </button> ` | Cierra el elemento ` button `. |
| 2554 | ` </div> ` | Cierra el elemento ` div `. |
| 2555 | ` </div> ` | Cierra el elemento ` div `. |
| 2557 | ` {tipoPrecio === "KG" && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2558 | ` <label className="block text-sm font-semibold"> ` | Etiqueta un campo. |
| 2559 | ` Peso total de bovinos (kg) ` | Aporta texto o contenido al elemento abierto. |
| 2560 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 2561 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 2562 | ` inputMode="decimal" ` | Configura el atributo ` inputMode ` mediante ` "decimal" `. |
| 2563 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2564 | ` value={peso} ` | Establece el valor mostrado o seleccionado mediante ` {peso} `. |
| 2565 | ` onChange={(e) => setPeso(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setPeso(e.target.value)} `. |
| 2566 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2567 | ` <small className="text-slate-500"> ` | Abre el elemento ` small `. |
| 2568 | ` Este peso se conserva como observación comercial. ` | Aporta texto o contenido al elemento abierto. |
| 2569 | ` </small> ` | Cierra el elemento ` small `. |
| 2570 | ` </label> ` | Cierra el elemento ` label `. |
| 2571 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2573 | ` <p className="text-xs font-bold tracking-widest text-slate-400"> ` | Añade un párrafo. |
| 2574 | ` 4 · TOTAL ` | Aporta texto o contenido al elemento abierto. |
| 2575 | ` </p> ` | Cierra el elemento ` p `. |
| 2577 | ` <strong className="block text-2xl text-violet-700"> ` | Abre el elemento ` strong `. |
| 2578 | ` {dinero(total)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 2579 | ` </strong> ` | Cierra el elemento ` strong `. |
| 2581 | ` <label className="block text-sm"> ` | Etiqueta un campo. |
| 2582 | ` Observaciones ` | Aporta texto o contenido al elemento abierto. |
| 2583 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 2584 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 2585 | ` rows={2} ` | Configura el atributo ` rows ` mediante ` {2} `. |
| 2586 | ` value={nota} ` | Establece el valor mostrado o seleccionado mediante ` {nota} `. |
| 2587 | ` onChange={(e) => setNota(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setNota(e.target.value)} `. |
| 2588 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2589 | ` </label> ` | Cierra el elemento ` label `. |
| 2590 | ` </section> ` | Cierra el elemento ` section `. |
| 2592 | ` {error && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2593 | ` <p ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2594 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 2595 | ` className="rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 2596 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2597 | ` {error} ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2598 | ` </p> ` | Cierra el elemento ` p `. |
| 2599 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2601 | ` {mensaje && ( ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2602 | ` <p ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2603 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 2604 | ` className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700" `. |
| 2605 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2606 | ` {mensaje} ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2607 | ` </p> ` | Cierra el elemento ` p `. |
| 2608 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2609 | ` </div> ` | Cierra el elemento ` div `. |
| 2611 | ` {/* BOTONES INFERIORES */} ` | Comentario que describe ` BOTONES INFERIORES `. |
| 2613 | ` <div className="grid shrink-0 grid-cols-2 gap-2 bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 2614 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 2615 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 2616 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 2617 | ` guardando \|\| ` | Aporta texto o contenido al elemento abierto. |
| 2618 | ` creandoCliente \|\| ` | Aporta texto o contenido al elemento abierto. |
| 2619 | ` !clienteId \|\| ` | Aporta texto o contenido al elemento abierto. |
| 2620 | ` !resumen?.modoCompatible ` | Aporta texto o contenido al elemento abierto. |
| 2621 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2622 | ` onClick={() => void guardarVenta(true)} ` | Define la acción al pulsar mediante ` {() => void guardarVenta(true)} `. |
| 2623 | `` className={`${boton} border border-violet-300 text-violet-700`} `` | Aplica clases de estilo mediante `` {`${boton} border border-violet-300 text-violet-700`} ``. |
| 2624 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2625 | ` Guardar y otra ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2626 | ` </button> ` | Cierra el elemento ` button `. |
| 2628 | ` <button ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2629 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2630 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 2631 | ` guardando \|\| ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2632 | ` creandoCliente \|\| ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2633 | ` !clienteId \|\| ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2634 | ` !resumen?.modoCompatible ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2635 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2636 | ` onClick={() => void guardarVenta(false)} ` | Define la acción al pulsar mediante ` {() => void guardarVenta(false)} `. |
| 2637 | `` className={`${boton} bg-violet-700 text-white`} `` | Aplica clases de estilo mediante `` {`${boton} bg-violet-700 text-white`} ``. |
| 2638 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2639 | ` {guardando ` | Completa la declaración o expresión en ` compartir ` con el fragmento indicado. |
| 2640 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 2641 | ` : modo === "VENTA" ` | Continúa la expresión con ` : modo === "VENTA" `. |
| 2642 | ` ? "Guardar venta" ` | Continúa la expresión con ` ? "Guardar venta" `. |
| 2643 | ` : "Guardar encargo"} ` | Continúa la expresión con ` : "Guardar encargo"} `. |
| 2644 | ` </button> ` | Cierra el elemento ` button `. |
| 2645 | ` </div> ` | Cierra el elemento ` div `. |
| 2646 | ` </div> ` | Cierra el elemento ` div `. |
| 2647 | ` </div> ` | Cierra el elemento ` div `. |
| 2648 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2649 | ` </main> ` | Cierra el elemento ` main `. |
| 2650 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2651 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2653 | ` // ============================================== ` | Comentario o separador visual del código. |
| 2654 | ` // EXPORTACIÓN PARA APP.TSX ` | Comentario que describe ` EXPORTACIÓN PARA APP.TSX `. |
| 2655 | ` // ============================================== ` | Comentario o separador visual del código. |
| 2657 | ` export default function VentasLoteV2({ ` | Declara una función con el nombre ` VentasLoteV2 `. |
| 2658 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 2659 | ` vista = "ventas", ` | Asigna o pasa ` "ventas" ` al nombre ` vista `. |
| 2660 | ` }: Props) { ` | Completa la declaración o expresión en ` VentasLoteV2 ` con el fragmento indicado. |
| 2661 | ` return vista === "ingresos" ? ( ` | Devuelve ` vista === "ingresos" ? ( ` al llamador. |
| 2662 | ` <Ingresos loteId={loteId} /> ` | Renderiza el componente ` Ingresos `. |
| 2663 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 2664 | ` <Ventas loteId={loteId} /> ` | Renderiza el componente ` Ventas `. |
| 2665 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2666 | ` } ` | Abre o cierra los delimitadores de la estructura. |
