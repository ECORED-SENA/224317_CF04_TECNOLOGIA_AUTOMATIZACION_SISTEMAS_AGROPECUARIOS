<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      p ¿Cuánto cuesta producir un kilogramo de tomate en un invernadero con riego automatizado? ¿Cuánto debe venderse para cubrir los costos de un ciclo de pollo de engorde? ¿La inversión en sensores y controladores genera beneficios que compensan su costo? Estas preguntas requieren una determinación rigurosa de los costos de operación, sustentada en información confiable y en métodos que permitan comparar, analizar y tomar decisiones fundamentadas.
      .row.justify-content-center.align-items-center.mb-3
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/intro/img1.png', alt=''  style="max-width: 400px").m-auto
        .col-xl.mb-4.mb-lg-0
          .box___style_1(data-aos="fade-left").mb-3
            p.mb-0 Este componente desarrolla los conceptos y principios necesarios para proyectar, calcular, evaluar y ajustar los costos de operación de las actividades productivas agropecuarias. Inicia con la empresa y la producción; continúa con los fundamentos y la clasificación de los costos, los ingresos, los gastos, los inventarios, la estructura de costos de los sistemas automatizados y la depreciación. Posteriormente, aborda la información y la documentación, los métodos de determinación y análisis, el cálculo de costos tecnológicos y la sistematización. Finalmente, desarrolla los indicadores, las novedades, los ajustes y el informe de costos.
          p.mb-0 Estos conocimientos permiten fijar precios con criterios técnicos, identificar desviaciones de los costos, evaluar el efecto de una inversión tecnológica sobre la eficiencia y la sostenibilidad y comunicar resultados a administradores, socios, entidades financieras y compradores. En la producción agropecuaria automatizada, el análisis debe integrar los costos biológicos y tecnológicos para determinar la rentabilidad. Un registro ordenado también facilita sustentar solicitudes de crédito, participar en convocatorias y negociar precios con los compradores.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/intro/img2.png', alt='' style="max-width: 400px").m-auto
      p.mb-0 El texto está diseñado para el estudio autónomo. Los conceptos se acompañan de ejemplos resueltos, tablas de síntesis, preguntas de reflexión y figuras integradoras. Los cálculos pueden reproducirse en una hoja de cálculo gratuita. Al final se incluyen una síntesis conceptual, un glosario y las referencias bibliográficas. Los valores de los ejemplos son ilustrativos y deben actualizarse con precios reales de cada región.
      
</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
