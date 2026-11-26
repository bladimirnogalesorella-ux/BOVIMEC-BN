# backend/ganado/graphql_masivo.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/ganado/graphql_masivo.py)

89 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 4 | ` import strawberry ` | Importa ` strawberry `. |
| 5 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 7 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 9 | ` from ganado.services_masivo import ( ` | Importa ` registrar_ganado_masivo ` desde ` ganado.services_masivo `. |
| 10 | ` registrar_ganado_masivo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 9. |
| 14 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` AnimalRegistroMasivoInput `. |
| 15 | ` class AnimalRegistroMasivoInput: ` | Define la clase ` AnimalRegistroMasivoInput `. |
| 16 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 17 | ` nombre_identificador: str ` | Declara el tipo ` str ` para ` nombre_identificador `. |
| 18 | ` raza_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` raza_id `. |
| 19 | ` sexo: str ` | Declara el tipo ` str ` para ` sexo `. |
| 20 | ` precio: str ` | Declara el tipo ` str ` para ` precio `. |
| 21 | ` fecha_nacimiento: date \| None = None ` | Asigna ` None ` a ` fecha_nacimiento `. |
| 24 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoRegistroMasivo `. |
| 25 | ` class ResultadoRegistroMasivo: ` | Define la clase ` ResultadoRegistroMasivo `. |
| 26 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 27 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 28 | ` total_animales: int ` | Declara el tipo ` int ` para ` total_animales `. |
| 29 | ` codigos: list[str] ` | Declara el tipo ` list[str] ` para ` codigos `. |
| 32 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesGanadoMasivo `. |
| 33 | ` class MutacionesGanadoMasivo: ` | Define la clase ` MutacionesGanadoMasivo `. |
| 35 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_ganado_masivo `. |
| 36 | ` def registrar_ganado_masivo( ` | Define la función ` registrar_ganado_masivo ` con los parámetros ` self, info, lote_id, animales, publicado `. |
| 37 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 38 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 39 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 40 | ` animales: list[AnimalRegistroMasivoInput], ` | Especifica el valor o tipo de ` animales ` mediante ` list[AnimalRegistroMasivoInput] `. |
| 41 | ` publicado: bool = False, ` | Especifica el valor o tipo de ` publicado ` mediante ` bool = False `. |
| 42 | ` ) -> ResultadoRegistroMasivo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 44 | ` contexto = info.context ` | Asigna ` info.context ` a ` contexto `. |
| 45 | ` request = getattr( ` | Asigna el resultado de ` getattr ` a ` request `. |
| 46 | ` contexto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 47 | ` "request", ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 48 | ` contexto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 51 | ` usuario = getattr( ` | Asigna el resultado de ` getattr ` a ` usuario `. |
| 52 | ` request, ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` "user", ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 54 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 57 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 58 | ` identificador = int(lote_id) ` | Asigna ` int(lote_id) ` a ` identificador `. |
| 60 | ` datos_animales = [ ` | Asigna ` [{'codigo': animal.codigo, 'nombre_identificador': animal.nombre_identificador, 'raza_id': int(animal.raza_id), 'sexo': animal.sexo, '… ` a ` datos_animales `. |
| 61 | ` { ` | Delimita la estructura de la instrucción de la línea 60. |
| 62 | ` "codigo": animal.codigo, ` | Especifica el valor o tipo de ` codigo ` mediante ` animal.codigo `. |
| 63 | ` "nombre_identificador": ( ` | Especifica el valor o tipo de ` nombre_identificador ` mediante ` ( `. |
| 64 | ` animal.nombre_identificador ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 65 | ` ), ` | Delimita la estructura de la instrucción de la línea 60. |
| 66 | ` "raza_id": int(animal.raza_id), ` | Especifica el valor o tipo de ` raza_id ` mediante ` int(animal.raza_id) `. |
| 67 | ` "sexo": animal.sexo, ` | Especifica el valor o tipo de ` sexo ` mediante ` animal.sexo `. |
| 68 | ` "precio": animal.precio, ` | Especifica el valor o tipo de ` precio ` mediante ` animal.precio `. |
| 69 | ` "fecha_nacimiento": ( ` | Especifica el valor o tipo de ` fecha_nacimiento ` mediante ` ( `. |
| 70 | ` animal.fecha_nacimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 71 | ` ), ` | Delimita la estructura de la instrucción de la línea 60. |
| 72 | ` } ` | Delimita la estructura de la instrucción de la línea 60. |
| 73 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 74 | ` ] ` | Delimita la estructura de la instrucción de la línea 60. |
| 76 | ` registrados = registrar_ganado_masivo( ` | Asigna el resultado de ` registrar_ganado_masivo ` a ` registrados `. |
| 77 | ` lote_id=identificador, ` | Asigna o pasa ` identificador ` al nombre ` lote_id `. |
| 78 | ` animales=datos_animales, ` | Asigna o pasa ` datos_animales ` al nombre ` animales `. |
| 79 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 80 | ` publicado=publicado, ` | Asigna o pasa ` publicado ` al nombre ` publicado `. |
| 81 | ` ) ` | Delimita la estructura de la instrucción de la línea 76. |
| 83 | ` return ResultadoRegistroMasivo( ` | Devuelve el resultado de ` ResultadoRegistroMasivo ` al llamador. |
| 84 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 85 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 86 | ` f"Se registraron {len(registrados)} " ` | Invoca ` len ` con los argumentos indicados. |
| 87 | ` "animales correctamente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 88 | ` ), ` | Delimita la estructura de la instrucción de la línea 83. |
| 89 | ` total_animales=len(registrados), ` | Asigna o pasa ` len(registrados) ` al nombre ` total_animales `. |
| 90 | ` codigos=[ ` | Asigna o pasa ` [ ` al nombre ` codigos `. |
| 91 | ` animal.codigo ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 92 | ` for animal in registrados ` | Recorre los elementos según ` animal in registrados `. |
| 93 | ` ], ` | Delimita la estructura de la instrucción de la línea 83. |
| 94 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 96 | ` except (ValidationError, ValueError, TypeError) as error: ` | Atiende ` (ValidationError, ValueError, TypeError) ` y la guarda como ` error `. |
| 97 | ` mensaje = ( ` | Asigna ` '; '.join(error.messages) if isinstance(error, ValidationError) else 'Los datos enviados no son válidos.' ` a ` mensaje `. |
| 98 | ` "; ".join(error.messages) ` | Invoca ` .join ` con los argumentos indicados. |
| 99 | ` if isinstance(error, ValidationError) ` | Decide si ejecuta la rama según ` isinstance(error, ValidationError) `. |
| 100 | ` else "Los datos enviados no son válidos." ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 101 | ` ) ` | Delimita la estructura de la instrucción de la línea 97. |
| 103 | ` return ResultadoRegistroMasivo( ` | Devuelve el resultado de ` ResultadoRegistroMasivo ` al llamador. |
| 104 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 105 | ` mensaje=mensaje, ` | Asigna o pasa ` mensaje ` al nombre ` mensaje `. |
| 106 | ` total_animales=0, ` | Asigna o pasa ` 0 ` al nombre ` total_animales `. |
| 107 | ` codigos=[], ` | Asigna o pasa ` [] ` al nombre ` codigos `. |
| 108 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
