// Cadastro de unidades pausadas, sem consultas Meta ou ações de cobrança.
function init_pausadas() {
  const accounts = ACCOUNTS.filter(acc => acc.status === 'paused');
  document.getElementById('pausadas-count').textContent = `${accounts.length} unidades`;
  document.getElementById('pausadas-body').innerHTML = accounts.map((acc, index) => `
    <tr>
      <td>${index + 1}</td>
      <td><div class="sname">${acc.name}</div></td>
      <td><span class="pill pill-unk">${accountStatusLabel(acc)}</span></td>
      <td>${acc.mgr ? `<a class="slink" href="${acc.mgr}" target="_blank" rel="noopener noreferrer">↗ Gerenciador</a>` : '—'}</td>
    </tr>
  `).join('');
}
