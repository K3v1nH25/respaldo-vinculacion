<template>
  <footer class="footer-sevee text-white mt-auto">
    <div class="container">
      <div class="row">
        
        <div class="col-md-4 mb-4">
          <h5 class="text-uppercase fw-bold text-info mb-3">SEVEE</h5>
          <p class="small">
            Sistema Ecuatoriano de Visualización de Estadística Electoral [cite: 124]
          </p>
          
          <div class="d-flex gap-3 mb-3 align-items-center">
             <div class="bg-light text-dark p-2 rounded small">Logo UCE</div>
             <div class="bg-light text-dark p-2 rounded small">Logo IAEN</div>
          </div>

          <p class="small text-muted">
            &copy; 2025 Derechos reservados [cite: 128]
          </p>
        </div>

        <div class="col-md-4 mb-4">
          <h6 class="text-uppercase fw-bold text-warning mb-3">Institucional</h6>
          <p class="footer-text">
            <strong>IAEN:</strong> Promueve el vínculo estrecho entre la academia y la sociedad para solucionar problemas sociales. [cite: 137]
          </p>
          <p class="footer-text mt-2">
            <strong>UCE:</strong> Compromiso social a través de programas de investigación-acción y servicios telemáticos para estadísticas transparentes. [cite: 147, 148]
          </p>
        </div>

        <div class="col-md-4 mb-4">
          <h6 class="text-uppercase fw-bold text-warning mb-3">Contactos</h6>
          <ul class="list-unstyled footer-text">
            <li class="mb-2">
              <i class="bi bi-geo-alt-fill me-2"></i> 
              Av. Amazonas N37-271 y Villalengua, Quito [cite: 139]
            </li>
            <li class="mb-2">
              <i class="bi bi-telephone-fill me-2"></i> 
              (593) 2 3829900 [cite: 140]
            </li>
            <li class="mb-2">
              <i class="bi bi-envelope-fill me-2"></i> 
              tramites@iaen.edu.ec [cite: 141]
            </li>
          </ul>

          <h6 class="text-uppercase fw-bold text-warning mt-4 mb-2">Enlaces</h6>
          <ul class="list-inline small">
            <li class="list-inline-item"><a href="#" class="text-white text-decoration-none">Inicio</a></li>
            <li class="list-inline-item">|</li>
            <li class="list-inline-item"><a href="#" class="text-white text-decoration-none">Nacionales</a></li>
            <li class="list-inline-item">|</li>
            <li class="list-inline-item"><a href="#" class="text-white text-decoration-none">Extranjeros</a></li>
          </ul>
        </div>

      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'FooterComponent' // Nombre compuesto para evitar conflictos con etiquetas HTML
}
</script>

<style scoped>
/* Ajustes específicos adicionales al EstilosGenerales.css */
.footer-text {
  font-size: 0.85rem;
  line-height: 1.5;
  color: #d1d1d1;
}
</style>