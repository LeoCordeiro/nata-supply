// Envio dos formularios pelo WhatsApp. Os dados de contato ficam em site.js.
const WHATSAPP = (window.SITE && window.SITE.whatsapp) || '';
const PREFIXO = { cotacao: '[COTACAO]', parceiro: '[PARCEIRO]' };

document.querySelectorAll('form[data-form]').forEach((form) => {
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (!form.reportValidity()) return;

    const tipo = form.dataset.form;
    const linhas = [PREFIXO[tipo] || '[CONTATO]', ''];
    form.querySelectorAll('input, select, textarea').forEach((campo) => {
      const rotulo = form.querySelector(`label[for="${campo.id}"]`);
      const nome = rotulo ? rotulo.textContent.trim() : campo.name;
      if (campo.value.trim()) linhas.push(`${nome}: ${campo.value.trim()}`);
    });

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join('\n'))}`;
    window.open(url, '_blank', 'noopener');

    const aviso = form.querySelector('[data-ok]');
    if (aviso) aviso.style.display = 'flex';
  });
});
