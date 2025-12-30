<template>
  <nav class="navbar navbar-expand-lg navbar-sevee navbar-light sticky-top">
    <div class="container-fluid">
      
      <a class="navbar-brand d-flex align-items-center" href="#">
        <span class="fw-bold text-primary">SEVEE</span>
      </a>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
        <ul class="navbar-nav">
          <li class="nav-item">
            <a class="nav-link nav-link-custom active" aria-current="page" href="#">Inicio</a>
          </li>
          <li class="nav-item">
            <a class="nav-link nav-link-custom" href="#">Votantes Nacionales</a>
          </li>
          <li class="nav-item">
            <a class="nav-link nav-link-custom" href="#">Votantes Extranjeros</a>
          </li>
          <li class="nav-item">
            <a class="nav-link nav-link-custom" href="#">Acerca De</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'NavBar'
}
</script>

<style scoped>
.navbar-brand span {
  font-size: 1.5rem;
  letter-spacing: 1px;
}
</style>