(() => {
  const scriptRoot = document.currentScript?.src ? new URL('.', document.currentScript.src).pathname : '/';
  const routeMap = {
    'LoginPacienteMovil.html':'inicio_de_sesi_n_paciente_app_m_vil.html',
    'LoginMedicoWeb.html':'inicio_de_sesi_n_m_dico_web.html',
    'PanelPrincipalMedico.html':'panel_principal_y_citas_del_d_a.html',
    'ListaPacientes.html':'lista_de_pacientes_historial_cl_nico.html',
    'AgendaCitas.html':'calendario_de_agenda_y_citas.html',
    'ListaPacientesRecetas.html':'lista_de_pacientes_recetas_y_tomas.html',
    'PrescripcionControlMedicamentos.html':'prescripci_n_y_control_de_medicamentos.html',
    'DocumentosClinicos.html':'gesti_n_de_documentos_cl_nicos.html',
    'HistorialClinicoPaciente.html':'historial_cl_nico_y_datos_del_paciente.html',
    'HistorialIndicadoresPaciente.html':'historial_de_indicadores_y_mediciones_expediente_paciente.html',
    'EstudiosPaciente.html':'estudios_y_laboratorios_expediente_paciente.html',
    'MedicacionTratamientoPaciente.html':'medicaci_n_y_tratamiento_expediente_paciente.html',
    'NotaEvolucionPaciente.html':'nota_de_evoluci_n_expediente_paciente.html',
    'InicioPaciente.html':'inicio_perfil_y_citas_app_paciente.html',
    'RegistroSaludDocumentos.html':'registro_diario_de_salud_y_documentos_app_paciente.html',
    'RecetarioControlTomas.html':'recetario_digital_y_control_de_tomas_app_paciente.html',
    'AsistenteRecomendacionesIA.html':'asistente_de_ia_y_recomendaciones_app_paciente.html',
    'MiPerfilPaciente.html':'mi_perfil_y_antecedentes_app_paciente.html',
    'AgendarConsulta.html':'agendar_consulta_o_preconsulta_app_paciente.html',
    'PagoPreconsultaQR.html':'pago_de_preconsulta_con_qr_app_paciente.html',
    'RegistroPacienteMovil.html':'registro_de_paciente_app_m_vil.html',
    'CuestionarioPreconsulta.html':'cuestionario_de_preconsulta_app_paciente.html',
    'TransferirPaciente.html':'transferencia_de_pacientes.html',
    'RegistrarPaciente.html':'registrar_paciente_web.html',
    'ModalNotaConsulta.html':'modal_detalle_de_nota_de_consulta.html'
  };

  const hashRoutes = {
    '#panel':'panel_principal_y_citas_del_d_a.html',
    '#pacientes':'lista_de_pacientes_historial_cl_nico.html',
    '#agenda':'calendario_de_agenda_y_citas.html',
    '#recetas':'lista_de_pacientes_recetas_y_tomas.html',
    '#documentos':'gesti_n_de_documentos_cl_nicos.html'
  };

  function addStyle(){
    if(document.getElementById('avisa-global-style')) return;
    const s=document.createElement('style'); s.id='avisa-global-style'; s.textContent=`
      .avisa-toast{position:fixed;right:24px;bottom:24px;z-index:9999;max-width:min(420px,calc(100vw - 48px));background:#002B5C;color:#fff;border-radius:12px;padding:12px 16px;box-shadow:0 12px 32px rgba(0,43,92,.22);font:600 14px/20px 'Instrument Sans',sans-serif;transform:translateY(20px);opacity:0;transition:.18s ease-out}.avisa-toast.show{transform:translateY(0);opacity:1}.avisa-backdrop{position:fixed;inset:0;background:rgba(26,27,31,.38);z-index:9998}.avisa-modal{position:fixed;left:50%;top:50%;transform:translate(-50%, -50%);z-index:9999;width:min(520px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;background:#fff;color:#1A1B1F;border:1px solid #C4C6D0;border-radius:16px;box-shadow:0 18px 48px rgba(0,43,92,.25);padding:24px}.avisa-modal h2{margin:0 0 12px;font:700 22px/28px 'Mulish',sans-serif}.avisa-modal p{margin:0 0 16px;font:400 14px/20px 'Instrument Sans',sans-serif}.avisa-modal-actions{display:flex;justify-content:flex-end;gap:8px}.avisa-modal-actions button{height:40px;border-radius:8px;border:1px solid #C4C6D0;background:#fff;padding:0 16px;font-weight:600}.avisa-modal-actions button.primary{border-color:#002B5C;background:#002B5C;color:#fff}.avisa-filtered{display:none!important}@media(max-width:640px){.avisa-toast{right:16px;bottom:16px;left:16px;max-width:none}}
    `; document.head.appendChild(s);
  }

  function toast(message){
    let el=document.querySelector('.avisa-toast');
    if(!el){ el=document.createElement('div'); el.className='avisa-toast'; document.body.appendChild(el); }
    el.textContent=message; el.classList.add('show');
    clearTimeout(el._timer); el._timer=setTimeout(()=>el.classList.remove('show'),2600);
  }

  function modal(title,html,confirmText,callback){
    const backdrop=document.createElement('div'); backdrop.className='avisa-backdrop';
    const box=document.createElement('div'); box.className='avisa-modal'; box.innerHTML=`<h2>${title}</h2>${html}<div class="avisa-modal-actions"><button type="button" data-avisa-close>Cancelar</button><button type="button" class="primary" data-avisa-confirm>${confirmText||'Confirmar'}</button></div>`;
    document.body.append(backdrop,box);
    backdrop.addEventListener('click',close); box.querySelector('[data-avisa-close]').addEventListener('click',close);
    box.querySelector('[data-avisa-confirm]').addEventListener('click',()=>{close(); if(callback) callback();});
    function close(){backdrop.remove();box.remove();}
  }

  function openNotificationsModal(){
    const backdrop=document.createElement('div'); backdrop.className='avisa-backdrop';
    const box=document.createElement('div'); box.className='avisa-modal';
    const items=[
      ['auto_awesome','Recomendación IA','Por tu PA de 152/96 mmHg y mareo matutino, reposa 10 minutos e hidrátate antes de tu cita.'],
      ['medical_services','Dr. Alejandro Mendoza','Revisé tu electrocardiograma de control; ritmo sinusal regular.'],
      ['notifications_active','Aviso de cita','Tu consulta presencial está confirmada en el Consultorio 4.']
    ];
    box.innerHTML=`<h2>Notificaciones</h2><div style="display:flex;flex-direction:column;gap:8px">${items.map((item,i)=>`<div data-notification-item style="display:flex;gap:10px;padding:12px;border:${i===0?'1px solid #7C8FA5':'1px solid #E1E2E8'};border-radius:10px;background:${i===0?'#EDF4FB':'#FAFAFA'}"><span class="material-symbols-outlined" style="color:#002B5C">${item[0]}</span><div><strong style="display:block;font-size:14px">${item[1]}</strong><p style="margin:4px 0 0;font-size:13px;color:#5F6368">${item[2]}</p></div></div>`).join('')}</div><div class="avisa-modal-actions" style="margin-top:16px"><button type="button" data-notif-close>Cerrar</button><button type="button" class="primary" data-notif-read>Marcar como leídas</button></div>`;
    document.body.append(backdrop,box);
    const close=()=>{backdrop.remove();box.remove();};
    backdrop.addEventListener('click',close);
    box.querySelector('[data-notif-close]').addEventListener('click',close);
    box.querySelector('[data-notif-read]').addEventListener('click',()=>{
      box.querySelectorAll('[data-notification-item]').forEach(el=>{el.style.opacity='.55';});
      document.querySelectorAll('[aria-label*="sin leer"],[aria-label*="pendiente"]').forEach(el=>el.removeAttribute('aria-label'));
      document.querySelectorAll('[data-component-id="badge-numeric"]').forEach(el=>el.remove());
      toast('Notificaciones marcadas como leídas');
    });
  }

  function baseHref(){
    const p=location.pathname;
    if(p.includes('/app/') || p.endsWith('/app')) return '.';
    return '.';
  }

  function normalizedRoute(href){
    const clean=(href||'').replace(/^\.\//,'').replace(/^\.\.\//,'').split('#')[0];
    const name=clean.split('/').pop();
    return routeMap[name] ? routeMap[name] : (clean.startsWith('/') ? null : clean);
  }

  function navigateRelative(href){
    if(!href) return;
    if(href.startsWith('#')){
      const target=hashRoutes[href];
      if(target){ location.href=baseHref()+'/'+target; }
      else if(href==='#recuperar'){
        modal('Recuperar contraseña','Ingresa tu correo desde la versión final para recibir un enlace de acceso.','Entendido',()=>toast('Solicitud de recuperación registrada'));
      }
      else if(href==='#asistente-ia'){
        location.href=baseHref()+'/asistente_de_ia_y_recomendaciones_app_paciente.html';
      }
      else { const el=document.querySelector(href); if(el) el.scrollIntoView({behavior:'smooth'}); }
      return;
    }
    if(href.startsWith('tel:')||href.startsWith('mailto:')||href.startsWith('http')){ location.href=href; return; }
    const route=normalizedRoute(href); if(route) location.href=baseHref()+'/'+route;
  }

  addStyle();

  document.addEventListener('click',ev=>{
    const a=ev.target.closest('a');
    if(a){
      ev.preventDefault();
      const href=a.getAttribute('href');
      navigateRelative(href);
      return;
    }
    const b=ev.target.closest('button');
    if(!b) return;
    const text=(b.textContent||'').trim();
    if(b.disabled) return;

    const notificationLabel=(b.getAttribute('aria-label')||'').toLowerCase();
    if(/notificaciones|recordatorios/.test(notificationLabel) || b.querySelector('.material-symbols-outlined')?.textContent.trim()==='notifications'){
      ev.preventDefault();
      openNotificationsModal();
      return;
    }

    if(/iniciar sesión|entrar|ingresar/i.test(text)){
      ev.preventDefault();
      if(location.pathname.includes('m_dico') || document.body.textContent.includes('Portal médico') || text.includes('Médico')){
        location.href=baseHref()+'/panel_principal_y_citas_del_día.html'.replace('del_día','del_día');
      } else {
        location.href=baseHref()+'/inicio_perfil_y_citas_app_paciente.html';
      }
      return;
    }
    if(/registrar|crear cuenta|crear perfil/i.test(text)){
      ev.preventDefault();
      toast('Datos registrados correctamente');
      return;
    }
    if(/pagar|confirmar pago|completar pago/i.test(text)){
      ev.preventDefault();
      modal('Pago completado','El pago ha sido registrado como exitoso.','Aceptar',()=>{location.href=baseHref()+'/inicio_perfil_y_citas_app_paciente.html';});
      return;
    }
    if(/guardar|confirmar|registrar|actualizar|enviar|agregar|crear|añadir|cerrar|cancelar|descargar|exportar|imprimir|subir|prescribir|ajustar|transferir/i.test(text) || b.matches('[id],[data-ai-recommend],[data-med],[data-component-variant="primary"]')){
      ev.preventDefault();
      if(/eliminar|borrar|cancelar|salir/i.test(text)){
        modal('Confirmar acción','¿Deseas continuar con esta acción?', 'Sí, continuar', ()=>toast('Acción completada correctamente'));
      } else if(/cerrar/i.test(text) && b.closest('.avisa-modal')){
        b.closest('.avisa-modal')?.remove();
      } else if(/salir/i.test(text)){
        modal('Cerrar sesión','¿Deseas salir de tu sesión?', 'Cerrar sesión', ()=>toast('Sesión cerrada'));
      } else if(/descargar|exportar|imprimir/i.test(text)){
        toast('Documento preparado para descarga');
      } else {
        toast(text+' completado correctamente');
      }
    } else {
      // tabs and generic controls
      if(b.getAttribute('role')==='tab'){
        const tabs=[...b.parentElement.querySelectorAll('[role="tab"]')];
        tabs.forEach(t=>{t.setAttribute('aria-selected','false'); t.classList.remove('bg-light-primary','text-light-on-primary'); t.classList.add('bg-light-surface-container-lowest','text-light-on-surface-variant');});
        b.setAttribute('aria-selected','true'); b.classList.add('bg-light-primary','text-light-on-primary'); b.classList.remove('bg-light-surface-container-lowest','text-light-on-surface-variant');
        toast('Vista cambiada');
      } else {
        toast(text ? `${text}: acción realizada` : 'Acción realizada');
      }
    }
  });

  document.addEventListener('submit',ev=>{ev.preventDefault(); toast('Formulario guardado correctamente');},true);

  document.querySelectorAll('input[type="search"]').forEach(input=>{
    input.addEventListener('input',()=>{
      const q=input.value.trim().toLowerCase();
      const candidates=[...document.querySelectorAll('table tbody tr,article,[data-search-item]')];
      candidates.forEach(el=>{ el.classList.toggle('avisa-filtered',!!q&&!el.textContent.toLowerCase().includes(q)); });
    });
  });

  document.querySelectorAll('input[type="tel"],input[type="email"],input[type="number"],input[type="text"]').forEach(i=>i.addEventListener('change',()=>{if(i.value) toast('Campo actualizado');}));
})();
