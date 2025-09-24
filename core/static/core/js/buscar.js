document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.querySelector('.search-input');
  const searchWrapper = document.querySelector('.search-wrapper');

  const resultsContainer = document.createElement('div');
  resultsContainer.classList.add('search-results');
  searchWrapper.appendChild(resultsContainer);

  let timeout = null;

  searchInput.addEventListener('keyup', function() {
    clearTimeout(timeout);
    const query = this.value;

    if (query.length < 2) {
      resultsContainer.innerHTML = '';
      return;
    }

    timeout = setTimeout(() => {
      fetch(`/buscar/?q=${encodeURIComponent(query)}`)
        .then(response => response.json())
        .then(data => {
          resultsContainer.innerHTML = '';
          
          if (data.productos.length > 0) {
            data.productos.forEach(producto => {
              const item = document.createElement('a');
              // La URL de destino debe ser diferente según el tipo de producto
              item.href = `/productos/${producto.tipo}/${producto.id}`; 
              item.classList.add('result-item');
              
              let infoAdicional = '';
              if (producto.tipo === 'panel') {
                  infoAdicional = `
                      <div>Largo: ${producto.largo}cm</div>
                      <div>Ancho: ${producto.ancho}cm</div>
                  `;
              } else if (producto.tipo === 'kit') {
                  infoAdicional = `
                      <div>${producto.m2} m²</div>
                      <div>${producto.dormitorios} Dorm. / ${producto.banos} Baños</div>
                  `;
              }

              item.innerHTML = `
                <img src="${producto.imagen}" alt="${producto.nombre}" class="result-image" />
                <div class="result-info">
                  <div class="result-name">${producto.nombre}</div>
                  <div class="result-price">$${producto.precio}</div>
                  <div class="result-details">${infoAdicional}</div>
                </div>
              `;
              resultsContainer.appendChild(item);
            });
          } else {
            resultsContainer.innerHTML = '<div class="no-results">No se encontraron productos.</div>';
          }
        })
        .catch(error => {
          console.error('Error:', error);
        });
    }, 300);
  });
});