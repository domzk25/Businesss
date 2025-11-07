<script>
  // Load saved products on page load
  window.onload = function () {
    loadProducts();
  };

  function saveProducts() {
    const products = [];
    const entries = document.querySelectorAll('.product-entry');
    entries.forEach(entry => {
      const image = entry.querySelector('img').src;
      const name = entry.querySelector('input[type="text"]:nth-of-type(1)').value;
      const price = entry.querySelector('input[type="text"]:nth-of-type(2)').value;
      products.push({ image, name, price });
    });
    localStorage.setItem('savedProducts', JSON.stringify(products));
    alert('Products saved!');
  }

  function loadProducts() {
    const saved = localStorage.getItem('savedProducts');
    if (saved) {
      const products = JSON.parse(saved);
      products.forEach(prod => {
        productCount++;
        const container = document.createElement('div');
        container.className = 'product-entry';
        container.innerHTML = `
          <input type="file" accept="image/*" onchange="previewImage(event, 'preview${productCount}')">
          <img id="preview${productCount}" src="${prod.image}" alt="Product Image">
          <input type="text" placeholder="Item Name" value="${prod.name}">
          <input type="text" placeholder="Item Price" value="${prod.price}">
          <button class="delete-btn" onclick="this.parentElement.remove()">Delete</button>
        `;
        document.getElementById('productList').appendChild(container);
      });
    }
  }
</script>
