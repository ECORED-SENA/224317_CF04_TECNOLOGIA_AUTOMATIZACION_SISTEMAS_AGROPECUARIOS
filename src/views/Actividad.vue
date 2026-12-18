<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Costos de operación en sistemas agropecuarios automatizados',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar su comprensión de la clasificación, determinación, documentación y análisis de costos de operación en sistemas agropecuarios automatizados.',
      barajarPreguntas: false,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto: '¿Cuál es la finalidad económica de una empresa agropecuaria?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Generar utilidades para sostenerse y crecer.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Eliminar todas las obligaciones tributarias.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Evitar la asignación de recursos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sustituir la planificación productiva.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto:
            '¿Qué tipo de producción corresponde a la elaboración de quesos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Agrícola.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Pecuaria.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Agroindustrial.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Servicios asociados.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            '¿Cómo se acumulan los costos de un ciclo de pollo de engorde?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Por lote.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Por año calendario exclusivamente.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Por cliente financiero.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Por tipo de factura.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto: '¿Qué recurso genera costos de depreciación y mantenimiento?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Semillas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Fertilizantes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Alimento animal.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sensores y controladores.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto: '¿Qué representa el objeto de costo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La tasa tributaria anual.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El elemento cuyo costo se desea conocer.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'El total de ingresos bancarios.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La forma jurídica de la empresa.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto:
            '¿Cuál de los siguientes corresponde a un elemento del costo de producción?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Publicidad institucional.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Dividendos distribuidos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Mano de obra.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Crédito recibido.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto: '¿Qué costo cambia según el volumen de producción?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Variable.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Fijo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Hundido.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Histórico invariable.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Qué sistema de costeo se utiliza cuando cada lote se identifica por separado?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Costeo por procesos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Costeo por órdenes.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Costeo exclusivamente financiero.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Costeo por calendario.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto: '¿Qué representan los ingresos por ventas agropecuarias?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El desgaste de los equipos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El consumo de fertilizantes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La depreciación acumulada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Los recursos obtenidos al comercializar productos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto: '¿Cuál es un ejemplo de gasto administrativo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Semilla aplicada al cultivo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Alimento consumido por aves.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Salario del personal administrativo.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Fertilizante aplicado al lote.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto:
            '¿Para qué sirve el inventario en un sistema agropecuario automatizado?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Identificar bienes para producción, mantenimiento o venta.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Sustituir los registros de costos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Eliminar la depreciación de equipos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Fijar automáticamente precios de mercado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto: '¿Cuál es un costo directo de un lote de tomate?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Publicidad general.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Fertilizante aplicado a ese lote.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Arriendo de oficinas administrativas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Intereses de otra actividad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            '¿Qué debe incluir la estructura de costos de un sistema automatizado?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo el precio de los sensores.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Únicamente los ingresos de venta.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Solo los salarios administrativos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Insumos biológicos y componentes tecnológicos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto: '¿Qué describe la depreciación de un equipo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El aumento permanente de su precio.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El ingreso por vender cosechas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La distribución de su valor durante su vida útil.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La compra de insumos de un ciclo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto: '¿Qué caracteriza al método de depreciación de línea recta?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Asigna el mismo valor cada año.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Depende exclusivamente de las ventas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Elimina el valor del activo inmediatamente.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Aumenta siempre según la producción.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto:
            '¿Qué práctica favorece la confiabilidad de la información de costos?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Registrar cifras sin soportes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Conservar facturas y registros verificables.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Mezclar costos de lotes distintos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Omitir el consumo de energía.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            '¿Para qué se utiliza una hoja de cálculo en la documentación de costos?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Reemplazar los comprobantes originales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Eliminar la revisión de datos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Organizar y calcular información registrada.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Evitar la clasificación de recursos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto: '¿Cuál es el propósito del análisis de costos?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Identificar desviaciones y sustentar decisiones.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Garantizar utilidades sin evaluar ingresos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Excluir los costos tecnológicos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Suprimir los registros de producción.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            '¿Qué información debe incorporarse al costear un listado de materiales?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo los nombres comerciales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Únicamente el proveedor principal.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Solo las fechas de adquisición.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Cantidades y valores de los componentes.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Qué costos deben estimarse durante la operación de un sistema automatizado?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo la inversión inicial.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Mantenimiento, reposición y operación.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Solo el valor de la cosecha.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Únicamente los gastos de comercialización.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
