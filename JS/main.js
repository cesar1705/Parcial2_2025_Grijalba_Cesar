// Activar estado 'active' en la navegación
(function(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar .nav-link').forEach(a=>{
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });
})();

// Validación del formulario de contacto (Bootstrap)
(function(){
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (!form.checkValidity()){
      e.stopPropagation();
      form.classList.add('was-validated');
      return;
    }
    // Simulación de envío
    document.getElementById('formAlert').classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
  });
})();
