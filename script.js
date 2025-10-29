const form = document.getElementById('formMahasiswa');
const tabel = document.querySelector('#tabelMahasiswa tbody');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nama = document.getElementById('nama').value.trim();
  const nim = document.getElementById('nim').value.trim();
  const semester = document.getElementById('semester').value.trim();
  const prodi = document.getElementById('prodi').value.trim();
  const email = document.getElementById('email').value.trim();

  if (nama && nim && semester && prodi && email) {
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
      <td>${nama}</td>
      <td>${nim}</td>
      <td>${semester}</td>
      <td>${prodi}</td>
      <td>${email}</td>
    `;

    const kosong = tabel.querySelector('.kosong');
    if (kosong) tabel.innerHTML = '';

    tabel.appendChild(newRow);
    form.reset();
  }
});
