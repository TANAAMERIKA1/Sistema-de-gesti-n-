(() => {
  if (window.__asistenteFCyTCargado) return;
  window.__asistenteFCyTCargado = true;

  const URL_API = 'https://script.google.com/macros/s/AKfycbxSkAa_xfEO6ttk7bgLnoXeIWAC-eshQ2VjJpx1a5uWv5bFTa6KyRrPncgTVLnV_3IszA/exec';

  // ID de sesión para el límite anti-abuso en Apps Script
  let sessionId = '';
  try {
    sessionId = sessionStorage.getItem('fcyt_chat_session') || '';
    if (!sessionId) {
      sessionId = 's_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      sessionStorage.setItem('fcyt_chat_session', sessionId);
    }
  } catch {
    sessionId = 's_' + Math.random().toString(36).slice(2, 10);
  }

  // Estilos encapsulados del widget
  const style = document.createElement('style');
  style.textContent = `
    #fcyt-chat-btn {
      position: fixed;
      right: 20px;
      bottom: 20px;
      z-index: 9998;
      background: linear-gradient(135deg, #00235e 0%, #003893 100%);
      color: #FFFFFF;
      border: 2px solid #F5B800;
      border-radius: 999px;
      padding: 12px 18px;
      font: 600 0.92rem/1 'Segoe UI', system-ui, -apple-system, sans-serif;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 35, 94, 0.28);
      transition: transform 0.18s ease, box-shadow 0.18s ease;
    }
    #fcyt-chat-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 28px rgba(0, 35, 94, 0.36);
    }
    #fcyt-chat-panel {
      position: fixed;
      right: 20px;
      bottom: 78px;
      z-index: 9999;
      width: 350px;
      max-width: calc(100vw - 28px);
      height: 490px;
      max-height: calc(100vh - 108px);
      background: #FFFFFF;
      border: 1px solid #CBD5E1;
      border-radius: 14px;
      box-shadow: 0 14px 38px rgba(0, 35, 94, 0.24);
      display: none;
      flex-direction: column;
      overflow: hidden;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    }
    #fcyt-chat-panel.abierto {
      display: flex;
    }
    .fcyt-chat-header {
      background: linear-gradient(90deg, #00235e 0%, #003893 100%);
      border-bottom: 3px solid #F5B800;
      color: #FFFFFF;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .fcyt-chat-title {
      font-size: 0.95rem;
      font-weight: 700;
      line-height: 1.2;
    }
    .fcyt-chat-sub {
      font-size: 0.72rem;
      color: rgba(255, 255, 255, 0.85);
      margin-top: 2px;
    }
    .fcyt-chat-close {
      background: transparent;
      border: none;
      color: #FFFFFF;
      font-size: 1.35rem;
      line-height: 1;
      cursor: pointer;
      padding: 2px 6px;
      border-radius: 6px;
    }
    .fcyt-chat-close:hover {
      background: rgba(255, 255, 255, 0.14);
    }
    .fcyt-chat-notice {
      background: #FFFBEB;
      color: #78350F;
      font-size: 0.73rem;
      padding: 6px 12px;
      border-bottom: 1px solid #FDE68A;
      text-align: center;
    }
    .fcyt-chat-msgs {
      flex: 1;
      padding: 12px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: #F8FAFC;
    }
    .fcyt-msg {
      max-width: 88%;
      padding: 9px 12px;
      border-radius: 12px;
      font-size: 0.86rem;
      line-height: 1.45;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .fcyt-msg-bot {
      align-self: flex-start;
      background: #FFFFFF;
      color: #1E293B;
      border: 1px solid #E2E8F0;
      border-bottom-left-radius: 4px;
    }
    .fcyt-msg-user {
      align-self: flex-end;
      background: #003893;
      color: #FFFFFF;
      border-bottom-right-radius: 4px;
    }
    .fcyt-quick-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 8px 12px;
      background: #FFFFFF;
      border-top: 1px solid #E2E8F0;
    }
    .fcyt-quick-btn {
      background: #EBF1FA;
      color: #00235e;
      border: 1px solid #CBD5E1;
      border-radius: 999px;
      padding: 5px 10px;
      font-size: 0.75rem;
      font-weight: 600;
      cursor: pointer;
    }
    .fcyt-quick-btn:hover {
      background: #DBEAFE;
    }
    .fcyt-chat-form {
      display: flex;
      gap: 8px;
      padding: 10px 12px;
      background: #FFFFFF;
      border-top: 1px solid #E2E8F0;
    }
    .fcyt-chat-input {
      flex: 1;
      padding: 9px 11px;
      border: 1px solid #CBD5E1;
      border-radius: 8px;
      font-size: 0.86rem;
      outline: none;
    }
    .fcyt-chat-input:focus {
      border-color: #003893;
      box-shadow: 0 0 0 2px rgba(0, 56, 147, 0.12);
    }
    .fcyt-chat-send {
      background: #003893;
      color: #FFFFFF;
      border: none;
      border-radius: 8px;
      padding: 0 14px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
    }
    .fcyt-chat-send:hover:not(:disabled) {
      background: #F5B800;
      color: #00235e;
    }
    .fcyt-chat-send:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .fcyt-chat-footer {
      font-size: 0.72rem;
      color: #475569;
      text-align: center;
      padding: 5px 10px 8px 10px;
      background: #FFFFFF;
    }
    .fcyt-chat-footer a {
      color: #003893;
      font-weight: 600;
      text-decoration: none;
    }
    @media (max-width: 480px) {
      #fcyt-chat-btn {
        right: 14px;
        bottom: 14px;
        padding: 11px 15px;
      }
      #fcyt-chat-panel {
        right: 14px;
        bottom: 70px;
      }
    }
  `;
  document.head.appendChild(style);

  // Botón flotante
  const btn = document.createElement('button');
  btn.id = 'fcyt-chat-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Abrir asistente virtual FCyT');
  btn.setAttribute('aria-expanded', 'false');
  btn.textContent = '💬 Asistente FCyT';

  // Panel de chat
  const panel = document.createElement('div');
  panel.id = 'fcyt-chat-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Asistente virtual FCyT');

  panel.innerHTML = `
    <div class="fcyt-chat-header">
      <div>
        <div class="fcyt-chat-title">Asistente FCyT · UVAQ</div>
        <div class="fcyt-chat-sub">Folios, procesos y directorio</div>
      </div>
      <button type="button" class="fcyt-chat-close" aria-label="Cerrar asistente">&times;</button>
    </div>
    <div class="fcyt-chat-notice">No compartas contraseñas ni datos personales sensibles.</div>
    <div class="fcyt-chat-msgs" id="fcyt-chat-msgs"></div>
    <div class="fcyt-quick-actions" id="fcyt-quick-actions">
      <button type="button" class="fcyt-quick-btn" data-q="¿Cómo consulto el estado de mi folio?">Consultar folio</button>
      <button type="button" class="fcyt-quick-btn" data-q="¿Dónde encuentro el correo del director de sistemas?">Directorio</button>
      <button type="button" class="fcyt-quick-btn" data-q="¿Qué puedo hacer en el Foro de Iniciativas?">Foro de Iniciativas</button>
    </div>
    <form class="fcyt-chat-form" id="fcyt-chat-form">
      <input type="text" class="fcyt-chat-input" id="fcyt-chat-input" maxlength="500" placeholder="Escribe tu duda o tu folio FCYT-2026-..." aria-label="Escribe tu pregunta">
      <button type="submit" class="fcyt-chat-send" id="fcyt-chat-send">Enviar</button>
    </form>
    <div class="fcyt-chat-footer">
      ¿No resolvió tu duda? <a href="buzon.html">Ir al Buzón FCyT</a>
    </div>
  `;

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  const msgs = panel.querySelector('#fcyt-chat-msgs');
  const form = panel.querySelector('#fcyt-chat-form');
  const input = panel.querySelector('#fcyt-chat-input');
  const sendBtn = panel.querySelector('#fcyt-chat-send');
  const closeBtn = panel.querySelector('.fcyt-chat-close');

  function agregarMensaje(texto, tipo) {
    const div = document.createElement('div');
    div.className = 'fcyt-msg ' + (tipo === 'user' ? 'fcyt-msg-user' : 'fcyt-msg-bot');
    div.textContent = texto;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    return div;
  }

  agregarMensaje(
    '¡Hola! Puedo ayudarte a consultar el estatus público de un folio (ej. FCYT-2026-1234), resumir procesos o ubicarte contactos del directorio.',
    'bot'
  );

  function toggleChat(forzar) {
    const abrir = typeof forzar === 'boolean' ? forzar : !panel.classList.contains('abierto');
    panel.classList.toggle('abierto', abrir);
    btn.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    if (abrir) input.focus();
  }

  btn.addEventListener('click', () => toggleChat());
  closeBtn.addEventListener('click', () => toggleChat(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('abierto')) {
      toggleChat(false);
    }
  });

  async function enviarPregunta(texto) {
    const pregunta = texto.trim();
    if (!pregunta) return;

    agregarMensaje(pregunta, 'user');
    input.value = '';
    sendBtn.disabled = true;
    const pensando = agregarMensaje('Consultando...', 'bot');

    try {
      const res = await fetch(URL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'chat_ia',
          mensaje: pregunta,
          sessionId: sessionId
        })
      });

      const data = await res.json();
      pensando.textContent = data.respuesta || 'No pude obtener una respuesta en este momento.';
    } catch {
      pensando.textContent = 'No se pudo conectar con el asistente. Intenta de nuevo en unos segundos.';
    } finally {
      sendBtn.disabled = false;
      msgs.scrollTop = msgs.scrollHeight;
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    enviarPregunta(input.value);
  });

  panel.querySelectorAll('.fcyt-quick-btn').forEach((qBtn) => {
    qBtn.addEventListener('click', () => {
      enviarPregunta(qBtn.dataset.q || '');
    });
  });
})();