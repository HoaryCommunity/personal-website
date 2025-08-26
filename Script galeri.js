// Efek klik pada gambar
document.querySelectorAll('.grid-item').forEach(item => {
  item.addEventListener('click', () => {
    alert('Kamu mengklik ' + item.querySelector('h3').innerText);
  });
});
