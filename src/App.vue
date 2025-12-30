<template>
  <div id="app" class="d-flex flex-column min-vh-100">
    <NavBar />

    <div class="container mt-4 mb-5">
      <h1 class="titulo-seccion">Resultados Nacionales</h1>
      <HelloWorld />
      
      <div class="barra-informacion mt-5 rounded shadow-sm">
        <div class="container text-center">
          <div class="row align-items-center">
            <div class="col">
              <h3 class="fw-bold">7,928,748</h3>
              <small class="text-uppercase">Sufragantes</small>
            </div>
            <div class="col border-start border-end border-light">
               <h3 class="fw-bold">534,149</h3>
               <small class="text-uppercase">En Blanco</small>
            </div>
            <div class="col">
               <h3 class="fw-bold">496,687</h3>
               <small class="text-uppercase">Nulos</small>
            </div>
          </div>
        </div>
      </div>
    </div>

    <FooterComponent />

  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'
import HelloWorld from './components/HelloWorld.vue'
import FooterComponent from './components/Footer.vue' // Importamos el footer

export default {
  name: 'App',
  components: {
    NavBar,
    HelloWorld,
    FooterComponent 
  }
}
</script>

<style>
/* La clase min-vh-100 en el div principal ayuda a que el footer 
   se quede abajo incluso si hay poco contenido */
</style>