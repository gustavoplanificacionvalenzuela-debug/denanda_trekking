# Dashboard multidestino de demanda de trekking

Prototipo estático centrado exclusivamente en el producto trekking y preparado para comparar circuitos de diferentes destinos. Incluye datos ficticios y no contiene información personal.

## Uso

Abrir `index.html` en un navegador. La interfaz funciona sin servidor y recalcula indicadores al cambiar filtros o producto.

## Modelo de conexión

La clave analítica es `id_encuesta`, acompañada por `region_turistica`, `destino`, `circuito`, `tipo_recorrido`, `fecha` y las dimensiones del visitante y del viaje. El filtro territorial utiliza las siete regiones provinciales: Alto Neuquén, Vaca Muerta, Del Pehuén, De la Comarca, Confluencia, Del Limay y Lagos del Sur.

La planilla `Modelo_Demanda_Multidestino_Demo.xlsx` contiene la base ficticia, una tabla resumen estilo tabla dinámica y el diccionario de variables.
