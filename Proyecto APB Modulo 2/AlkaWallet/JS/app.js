// app.js actualizado para el nuevo diseño
$(document).ready(function () {
  // Inicializar tooltips
  $('[data-bs-toggle="tooltip"]').tooltip();

  // Efecto de hover en tarjetas
  $('.card').hover(
    function () {
      $(this).addClass('shadow-lg');
    },
    function () {
      $(this).removeClass('shadow-lg');
    }
  );

  // Animación de entrada
  $('.fade-in').each(function (i) {
    $(this).css('animation-delay', i * 0.1 + 's');
  });

  // Validación de formularios
  $('form').submit(function (e) {
    let isValid = true;
    $(this)
      .find('input[required], select[required], textarea[required]')
      .each(function () {
        if (!$(this).val().trim()) {
          $(this).addClass('is-invalid');
          isValid = false;
        } else {
          $(this).removeClass('is-invalid');
        }
      });

    if (!isValid) {
      e.preventDefault();
      showAlert('Por favor, completa todos los campos requeridos', 'warning');
    }

    return isValid;
  });

  // Función para mostrar alertas
  window.showAlert = function (message, type = 'info') {
    const alertClass =
      {
        success: 'alert-success',
        warning: 'alert-warning',
        error: 'alert-danger',
        info: 'alert-info',
      }[type] || 'alert-info';

    const alertHtml = `
            <div class="alert ${alertClass} alert-dismissible fade show position-fixed top-0 end-0 m-3" 
                 style="z-index: 9999; min-width: 300px;" role="alert">
                <div class="d-flex align-items-center">
                    <i class="fas ${
                      type === 'success'
                        ? 'fa-check-circle'
                        : type === 'warning'
                        ? 'fa-exclamation-triangle'
                        : type === 'error'
                        ? 'fa-times-circle'
                        : 'fa-info-circle'
                    } 
                       me-2"></i>
                    <span>${message}</span>
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;

    $('body').append(alertHtml);

    setTimeout(() => {
      $('.alert').alert('close');
    }, 5000);
  };

  // Formatear números como moneda
  window.formatCurrency = function (amount) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Cargar datos del usuario
  window.loadUserData = function () {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  };

  // Guardar datos del usuario
  window.saveUserData = function (userData) {
    localStorage.setItem('user', JSON.stringify(userData));
  };
});
