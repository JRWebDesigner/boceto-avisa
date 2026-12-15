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
      .avisa-med-modal{width:min(680px,calc(100vw - 32px))}.avisa-med-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.avisa-med-modal label{display:block;margin-bottom:6px;font-weight:700;font-size:13px;color:#1A1B1F}.avisa-med-modal input,.avisa-med-modal textarea{width:100%;box-sizing:border-box;border:1px solid #C4C6D0;border-radius:8px;background:#fff;padding:10px 12px;font:400 14px/20px 'Instrument Sans',sans-serif;color:#1A1B1F}.avisa-med-modal textarea{min-height:72px;resize:vertical}.avisa-med-schedule{display:flex;flex-direction:column;gap:8px}.avisa-med-time-row{display:grid;grid-template-columns:1fr 40px;gap:8px}.avisa-med-time-row input{font-family:monospace}.avisa-med-remove,.avisa-med-add{height:40px;border-radius:8px;border:1px dashed #002B5C;background:#fff;color:#002B5C;font-weight:700}.avisa-med-remove{border-style:solid;border-color:#C4C6D0;color:#444}.avisa-med-check{display:flex!important;align-items:center;gap:8px;font-weight:600!important}.avisa-med-check input{width:auto}.avisa-med-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:16px;border-top:1px solid #E1E2E8;padding-top:16px}.avisa-med-actions button{height:42px;border-radius:8px;padding:0 16px;border:1px solid #C4C6D0;font-weight:700}.avisa-med-actions .primary{background:#002B5C;border-color:#002B5C;color:#fff}.avisa-med-actions .close{background:#fff;color:#444}@media(max-width:640px){.avisa-med-grid{grid-template-columns:1fr}.avisa-med-modal{padding:16px}}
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

  function baseHref(){
    const p=location.pathname;
    if(p.includes('/app/') || p.endsWith('/app')) return '..';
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

  function openMedicationModal(){
    const backdrop=document.createElement('div'); backdrop.className='avisa-backdrop';
    const box=document.createElement('div'); box.className='avisa-modal avisa-med-modal';
    box.innerHTML=`
      <h2>Nueva medicación</h2>
      <div class="avisa-med-grid">
        <div><label for="med-name">Medicamento y concentración</label><input id="med-name" value="Losartán Potásico 50 mg"></div>
        <div><label for="med-dose">Dosis</label><input id="med-dose" value="1 tableta"></div>
      </div>
      <div class="avisa-med-grid" style="margin-top:12px">
        <div><label for="med-duration">Duración</label><input id="med-duration" value="30 días"></div>
        <div>
          <label>Horarios de toma</label>
          <div class="avisa-med-schedule" id="med-schedule">
            <div class="avisa-med-time-row"><input type="time" value="08:00"><button type="button" class="avisa-med-remove" aria-label="Eliminar horario">×</button></div>
            <div class="avisa-med-time-row"><input type="time" value="20:00"><button type="button" class="avisa-med-remove" aria-label="Eliminar horario">×</button></div>
          </div>
          <button type="button" class="avisa-med-add" id="med-add-time" style="width:100%;margin-top:8px">+ Añadir otro horario de toma</button>
        </div>
      </div>
      <div style="margin-top:12px"><label for="med-finality">Finalidad para el paciente</label><textarea id="med-finality">Ayuda a mantener la presión arterial durante el día.</textarea></div>
      <label class="avisa-med-check" style="margin-top:12px"><input type="checkbox" checked> Activar recordatorios automáticos en la app móvil</label>
      <div class="avisa-med-actions"><button type="button" class="close" data-med-close>Cancelar</button><button type="button" class="primary" data-med-save>Emitir y sincronizar receta</button></div>`;
    document.body.append(backdrop,box);

    function close(){backdrop.remove();box.remove();}
    backdrop.addEventListener('click',close);
    box.querySelector('[data-med-close]').addEventListener('click',close);
    box.querySelector('[data-med-save]').addEventListener('click',()=>{close();toast('Nueva medicación emitida y sincronizada');});
    box.querySelector('#med-add-time').addEventListener('click',()=>{
      const row=document.createElement('div'); row.className='avisa-med-time-row';
      row.innerHTML='<input type="time" value="12:00"><button type="button" class="avisa-med-remove" aria-label="Eliminar horario">×</button>';
      box.querySelector('#med-schedule').appendChild(row);
    });
    box.addEventListener('click',ev=>{const remove=ev.target.closest('.avisa-med-remove'); if(remove) remove.closest('.avisa-med-time-row').remove();});
  }

  function openNotificationsModal(){
    const isPatient=location.pathname.includes('/app/') || document.body.textContent.includes('Próxima consulta');
    const backdrop=document.createElement('div'); backdrop.className='avisa-backdrop';
    const box=document.createElement('div'); box.className='avisa-modal';
    const items=isPatient ? [
      ['auto_awesome','Recomendación IA','Por tu PA de 152/96 mmHg y mareo matutino, reposa 10 minutos e hidrátate antes de tu cita.'],
      ['medical_services','Dr. Alejandro Mendoza','Revisé tu electrocardiograma de control; ritmo sinusal regular.'],
      ['notifications_active','Aviso de cita','Tu consulta presencial está confirmada en el Consultorio 4.']
    ] : [
      ['person_add','Nuevo paciente registrado','María Vargas completó su registro y está lista para revisión.'],
      ['science','Laboratorio recibido','Se cargó el perfil lipídico de María Vargas.'],
      ['schedule','Cita próxima','Héctor Morales tiene una cita programada en 30 minutos.']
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

  function openRescheduleModal(){
    const backdrop=document.createElement('div'); backdrop.className='avisa-backdrop';
    const box=document.createElement('div'); box.className='avisa-modal';
    box.innerHTML=`<h2>Reprogramar cita</h2>
      <p><strong>Paciente:</strong> Lucía Fernández</p>
      <div class="avisa-med-grid">
        <div><label for="reschedule-date">Nueva fecha</label><input id="reschedule-date" type="date" value="2026-11-25"></div>
        <div><label for="reschedule-time">Nueva hora</label><input id="reschedule-time" type="time" value="11:30"></div>
      </div>
      <div style="margin-top:12px"><label for="reschedule-reason">Motivo</label><textarea id="reschedule-reason" style="width:100%;min-height:72px;border:1px solid #C4C6D0;border-radius:8px;padding:10px 12px">Ajuste de agenda médica</textarea></div>
      <div class="avisa-med-actions"><button type="button" class="close" data-reschedule-close>Cancelar</button><button type="button" class="primary" data-reschedule-save>Confirmar reprogramación</button></div>`;
    document.body.append(backdrop,box);
    const close=()=>{backdrop.remove();box.remove();};
    backdrop.addEventListener('click',close);
    box.querySelector('[data-reschedule-close]').addEventListener('click',close);
    box.querySelector('[data-reschedule-save]').addEventListener('click',()=>{
      const date=box.querySelector('#reschedule-date').value;
      const time=box.querySelector('#reschedule-time').value;
      const dateElement=document.querySelector('[aria-label="Detalle de cita y horarios"] article p.font-mono');
      if(dateElement && date && time){
        const formatted=new Date(date+'T00:00').toLocaleDateString('es-MX',{weekday:'short',day:'2-digit',month:'short'});
        dateElement.textContent=`${formatted} · ${time}`;
      }
      close();toast('Cita reprogramada correctamente');
    });
  }

  function openAvailabilityModal(){
    const backdrop=document.createElement('div'); backdrop.className='avisa-backdrop';
    const box=document.createElement('div'); box.className='avisa-modal';
    box.innerHTML=`<h2>Configurar disponibilidad</h2>
      <div class="avisa-med-grid">
        <div><label for="morning-start">Turno matutino · Inicio</label><input id="morning-start" type="time" value="09:00"></div>
        <div><label for="morning-end">Turno matutino · Fin</label><input id="morning-end" type="time" value="13:30"></div>
      </div>
      <div class="avisa-med-grid" style="margin-top:12px">
        <div><label for="evening-start">Turno vespertino · Inicio</label><input id="evening-start" type="time" value="16:00"></div>
        <div><label for="evening-end">Turno vespertino · Fin</label><input id="evening-end" type="time" value="19:00"></div>
      </div>
      <label class="avisa-med-check" style="margin-top:12px"><input type="checkbox" checked> Permitir consultas virtuales</label>
      <div class="avisa-med-actions"><button type="button" class="close" data-availability-close>Cancelar</button><button type="button" class="primary" data-availability-save>Guardar disponibilidad</button></div>`;
    document.body.append(backdrop,box);
    const close=()=>{backdrop.remove();box.remove();};
    backdrop.addEventListener('click',close);
    box.querySelector('[data-availability-close]').addEventListener('click',close);
    box.querySelector('[data-availability-save]').addEventListener('click',()=>{
      const article=[...document.querySelectorAll('article')].find(el=>el.textContent.includes('Turno matutino'));
      if(article){
        const dds=article.querySelectorAll('dd');
        dds[0].textContent=`${box.querySelector('#morning-start').value} – ${box.querySelector('#morning-end').value}`;
        dds[1].textContent=`${box.querySelector('#evening-start').value} – ${box.querySelector('#evening-end').value}`;
      }
      close();toast('Horarios de atención actualizados');
    });
  }

  function escapeHtml(value){
    return String(value||'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }

  function openUploadedDocument(button){
    let row=button.closest('tr');
    if(!row){
      for(let node=button.parentElement;node && node!==document.body;node=node.parentElement){
        if(node.querySelector('.font-title, .text-title-md') && node.textContent.includes('Subido desde app')){row=node;break;}
      }
    }
    if(!row) return;
    const cells=row.querySelectorAll('td');
    const patient=cells.length ? (cells[0].innerText||'').trim().replace(/\s+/g,' · ') : 'María Vargas · Exp. AV-4105';
    const titleNode=cells.length ? cells[1]?.querySelector('span') : row.querySelector('.font-title, .text-title-md');
    const title=(titleNode?.textContent||'Documento clínico del paciente').trim();
    const metadata=[...row.querySelectorAll('span')].map(el=>el.textContent.trim()).find(text=>/Subido desde app|nov|oct|dic|ene|feb|mar|abr|may|jun|jul|ago|sep/i.test(text))||'Subido desde la aplicación del paciente';
    const key='avisa-doc-review:'+`${patient}:${title}`.toLowerCase();
    let saved={};
    try{saved=JSON.parse(localStorage.getItem(key)||localStorage.getItem('avisa-doc-review:'+title.toLowerCase())||'{}');}catch(_){saved={};}
    const fileType=/pdf/i.test(title+' '+metadata)?'PDF':'Imagen';
    const backdrop=document.createElement('div'); backdrop.className='avisa-backdrop';
    const box=document.createElement('div'); box.className='avisa-modal';
    box.style.width='min(760px,calc(100vw - 32px))';
    box.innerHTML=`<h2>${escapeHtml(title)}</h2>
      <p style="color:#5F6368">${escapeHtml(patient)} · ${escapeHtml(metadata)}</p>
      <div style="min-height:260px;display:grid;place-items:center;background:#F4F6F8;border:1px solid #D9DDE5;border-radius:10px;padding:24px;text-align:center">
        <div><span class="material-symbols-outlined" style="font-size:64px;color:#315B89">${fileType==='PDF'?'picture_as_pdf':'image'}</span><p style="font-weight:700;margin:8px 0 4px">Documento subido por el paciente · ${fileType}</p><p style="margin:0;color:#626B78;font-size:13px">${saved.reviewed?'Este documento ya fue revisado.':'Revisa el archivo y agrega una observación antes de marcarlo como revisado.'} La vista del archivo original se conectará al almacenamiento del backend.</p></div>
      </div>
      <label for="doc-review-note" style="display:block;font-weight:700;font-size:13px;margin:14px 0 6px">Nota de revisión</label>
      <textarea id="doc-review-note" rows="3" style="width:100%;box-sizing:border-box;border:1px solid #C4C6D0;border-radius:8px;padding:10px 12px">${escapeHtml(saved.note||'')}</textarea>
      <div class="avisa-modal-actions" style="margin-top:14px"><button type="button" data-doc-close>Cerrar</button><button type="button" class="primary" data-doc-review>${saved.reviewed?'Actualizar revisión':'Marcar como revisado'}</button></div>`;
    document.body.append(backdrop,box);
    const close=()=>{backdrop.remove();box.remove();};
    backdrop.addEventListener('click',close);
    box.querySelector('[data-doc-close]').addEventListener('click',close);
    box.querySelector('[data-doc-review]').addEventListener('click',()=>{
      localStorage.setItem(key,JSON.stringify({reviewed:true,note:box.querySelector('#doc-review-note').value,patient,title,updatedAt:new Date().toISOString()}));
      const status=cells.length ? cells[2] : null;
      if(status){
        let badge=status.querySelector('[role="status"]');
        if(!badge){badge=document.createElement('span');badge.setAttribute('role','status');badge.className='inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container';status.appendChild(badge);}
        badge.textContent='Revisado';
      } else {
        let badge=row.querySelector('[data-doc-reviewed]');
        if(!badge){badge=document.createElement('span');badge.dataset.docReviewed='true';badge.style.cssText='display:inline-block;margin-left:8px;color:#176B36;font-size:12px;font-weight:700';titleNode?.parentElement?.appendChild(badge);}
        badge.textContent='Revisado por el médico';
      }
      close();toast('Documento revisado y nota guardada');
    });
  }

  function restoreDocumentReviews(){
    document.querySelectorAll('button').forEach(button=>{
      const label=(button.textContent||'').trim();
      if(!/^(Ver|Abrir|Activo)$/i.test(label)) return;
      let row=button.closest('tr');
      if(!row){
        for(let node=button.parentElement;node && node!==document.body;node=node.parentElement){
          if(node.querySelector('.font-title, .text-title-md') && node.textContent.includes('Subido desde app')){row=node;break;}
        }
      }
      if(!row) return;
      const cells=row.querySelectorAll('td');
      const titleNode=cells.length?cells[1]?.querySelector('span'):row.querySelector('.font-title, .text-title-md');
      const title=(titleNode?.textContent||'').trim();
      if(!title) return;
      const patient=cells.length?(cells[0].innerText||'').trim().replace(/\s+/g,' · '):'María Vargas · Exp. AV-4105';
      let saved;
      try{saved=JSON.parse(localStorage.getItem('avisa-doc-review:'+`${patient}:${title}`.toLowerCase())||localStorage.getItem('avisa-doc-review:'+title.toLowerCase())||'{}');}catch(_){saved={};}
      if(!saved.reviewed) return;
      if(cells.length){
        const status=cells[2];
        if(status){
          let badge=status.querySelector('[role="status"]');
          if(!badge){badge=document.createElement('span');badge.setAttribute('role','status');badge.className='inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container';status.appendChild(badge);}
          badge.textContent='Revisado';
        }
      }else{
        let badge=row.querySelector('[data-doc-reviewed]');
        if(!badge){badge=document.createElement('span');badge.dataset.docReviewed='true';badge.style.cssText='display:inline-block;margin-left:8px;color:#176B36;font-size:12px;font-weight:700';titleNode.parentElement?.appendChild(badge);}
        badge.textContent='Revisado por el médico';
      }
    });
  }

  addStyle();

  document.addEventListener('click',ev=>{
    const a=ev.target.closest('a');
    if(a){
      ev.preventDefault();
      const href=a.getAttribute('href');
      const text=(a.textContent||'').trim();
      if(/Nueva medicaci[oó]n|Prescribir medicamento/i.test(text)){
        openMedicationModal();
        return;
      }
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

    if(/Reprogramar/i.test(text)){
      ev.preventDefault();
      openRescheduleModal();
      return;
    }

    if(/Configurar disponibilidad/i.test(text)){
      ev.preventDefault();
      openAvailabilityModal();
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
      } else if(/^(Ver|Abrir|Activo)$/i.test(text) && (b.closest('tr') || b.parentElement?.parentElement?.textContent.includes('Subido desde app'))){
        ev.preventDefault();
        openUploadedDocument(b);
        return;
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

  const agendaSummary=document.querySelector('section[aria-label="Indicadores de agenda"]');
  if(agendaSummary){
    agendaSummary.className='grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch';
    agendaSummary.innerHTML=`
      <article class="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm"><header class="flex items-center justify-between gap-gutter-sm"><h2 class="font-label text-label-md text-light-on-surface-variant">Consultas programadas</h2><span class="material-symbols-outlined text-title-md text-light-primary">event_available</span></header><div class="flex items-center justify-between gap-gutter-sm"><span class="font-display text-display-lg text-light-on-surface tabular-nums">14</span><span class="font-body text-body-sm text-success">Total programadas</span></div></article>
      <article class="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm"><header class="flex items-center justify-between gap-gutter-sm"><h2 class="font-label text-label-md text-light-on-surface-variant">Consultas presenciales</h2><span class="material-symbols-outlined text-title-md text-success">location_on</span></header><div class="flex items-center justify-between gap-gutter-sm"><span class="font-display text-display-lg text-light-on-surface tabular-nums">10</span><span class="font-body text-body-sm text-light-on-surface-variant">En consultorio</span></div></article>
      <article class="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm"><header class="flex items-center justify-between gap-gutter-sm"><h2 class="font-label text-label-md text-light-on-surface-variant">Consultas virtuales</h2><span class="material-symbols-outlined text-title-md text-light-secondary">videocam</span></header><div class="flex items-center justify-between gap-gutter-sm"><span class="font-display text-display-lg text-light-on-surface tabular-nums">4</span><span class="font-body text-body-sm text-light-on-surface-variant">Videollamada</span></div></article>`;
  }

  restoreDocumentReviews();
})();
