/* ============================================================
   CONTATO.JS — comportamentos específicos da página de contato
   ============================================================ */

// ─── FILE DROP (MÚLTIPLOS ARQUIVOS) ───────────────────────────
(function initFileDrop() {
  const drop  = document.getElementById('fileDrop');
  const input = document.getElementById('arquivo');
  if (!drop || !input) return;

  drop.addEventListener('click', (e) => {
    if (!e.target.classList.contains('file-drop-label')) input.click();
  });

  input.addEventListener('change', () => {
    if (input.files.length > 0) showFiles(input.files);
  });

  drop.addEventListener('dragover', (e) => {
    e.preventDefault();
    drop.style.borderColor = 'var(--gold)';
    drop.style.background  = 'var(--gold-dim)';
  });

  drop.addEventListener('dragleave', () => {
    drop.style.borderColor = '';
    drop.style.background  = '';
  });

  drop.addEventListener('drop', (e) => {
    e.preventDefault();
    drop.style.borderColor = '';
    drop.style.background  = '';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      try {
        const dt = new DataTransfer();
        // Adiciona todos os arquivos soltos no objeto de transferência
        for (let i = 0; i < files.length; i++) {
          dt.items.add(files[i]);
        }
        input.files = dt.files;
        showFiles(files);
      } catch (error) {
        const p = drop.querySelector('p');
        if (p) {
          p.innerHTML = `<span style="color:var(--red)">Função de arrastar não suportada. <label for="arquivo" class="file-drop-label">Clique para selecionar</label>.</span>`;
        }
      }
    }
  });

  // Função atualizada para lidar com contagem no plural/singular
  function showFiles(files) {
    const p = drop.querySelector('p');
    if (p) {
      if (files.length === 1) {
        p.innerHTML = `<strong style="color:var(--gold)">${files[0].name}</strong> selecionado`;
      } else {
        p.innerHTML = `<strong style="color:var(--gold)">${files.length} arquivos</strong> selecionados`;
      }
    }
    drop.style.borderColor = 'var(--gold-line)';
  }
})();

// ─── MODAL DE ALERTA ──────────────────────────────────────────
const modal            = document.getElementById('customModal');
const modalCloseBtn    = document.getElementById('modalCloseBtn');
const modalTitle       = document.getElementById('modalTitle');
const modalDesc        = document.getElementById('modalDesc');
const modalIconSuccess = document.getElementById('modalIconSuccess');
const modalIconError   = document.getElementById('modalIconError');

function showModal(title, desc, isError = false) {
  if (!modal || !modalTitle || !modalDesc || !modalCloseBtn) return;

  modalTitle.innerText = title;
  modalDesc.innerText  = desc;

  if (isError) {
    if (modalIconSuccess) modalIconSuccess.style.display = 'none';
    if (modalIconError)   modalIconError.style.display   = 'block';
    modalCloseBtn.style.background = '#e05252';
  } else {
    if (modalIconSuccess) modalIconSuccess.style.display = 'block';
    if (modalIconError)   modalIconError.style.display   = 'none';
    modalCloseBtn.style.background = '';
  }

  modal.classList.add('active');
}

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', () => {
    if (modal) modal.classList.remove('active');
    modalCloseBtn.style.background = '';
  });
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      if (modalCloseBtn) modalCloseBtn.style.background = '';
    }
  });
}

// ─── MÁSCARA DE TELEFONE ──────────────────────────────────────
const telefone = document.getElementById('telefone');

if (telefone) {
  telefone.addEventListener('input', (e) => {
    let valor = e.target.value.replace(/\D/g, '');

    if (valor.length === 0) {
      e.target.value = '';
      return;
    }

    if (valor.length > 11) valor = valor.slice(0, 11);

    if (valor.length > 10) {
      valor = valor.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (valor.length > 6) {
      valor = valor.replace(/^(\d{2})(\d{4})(\d{1,4})/, '($1) $2-$3');
    } else if (valor.length > 2) {
      valor = valor.replace(/^(\d{2})(\d{1,4})/, '($1) $2');
    } else {
      valor = valor.replace(/^(\d{1,2})/, '($1');
    }

    e.target.value = valor;
  });
}

// ─── EFEITO VISUAL DURANTE O ENVIO NATIVO ─────────────────────
const form = document.getElementById('contatoForm');
const btn  = document.getElementById('submitBtn');

if (form && btn) {
  form.addEventListener('submit', () => {
    // Altera o botão apenas visualmente. Não usamos preventDefault() 
    // para permitir que o navegador faça o envio raiz que não falha.
    btn.textContent = 'Enviando Projeto...';
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.8';
  });
}

// ─── INTERCEPTAÇÃO DO REDIRECIONAMENTO E MODAL ────────────────
window.addEventListener('DOMContentLoaded', () => {
  // Verifica se a URL tem a "tag" de sucesso que configuramos no HTML
  const urlParams = new URLSearchParams(window.location.search);
  
  if (urlParams.get('sucesso') === 'true') {
    // 1. Exibe o modal de sucesso animado
    showModal(
      'Solicitação Enviada!',
      'Recebemos seus dados e os arquivos do projeto. Entraremos em contato em breve.'
    );

    // 2. Limpa a URL na barra do navegador (tira o ?sucesso=true) 
    // sem dar refresh na página, mantendo a experiência premium.
    const novaUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
    window.history.replaceState({ path: novaUrl }, '', novaUrl);
  }
});