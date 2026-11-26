// Funções temporais e interações progressivas da fase 2.
document.addEventListener('DOMContentLoaded', () => {
  const clock = document.querySelector('[data-clock]');
  function updateClock(){ if(clock) clock.textContent=new Intl.DateTimeFormat('pt-BR',{dateStyle:'full',timeStyle:'short'}).format(new Date()); }
  updateClock(); if(clock) setInterval(updateClock,60000);
  // Carrossel sem reprodução automática: controles manuais acessíveis.
  document.querySelectorAll('.carousel').forEach(el=>{ if(window.bootstrap?.Carousel) new bootstrap.Carousel(el,{interval:false,ride:false,pause:true,keyboard:true,touch:true}); });
  const form=document.querySelector('#booking-form'); if(!form)return;
  const date=form.elements.data,time=form.elements.horario,address=form.elements.endereco,pickup=document.querySelector('#endereco-telebusca'),status=document.querySelector('#form-status'),summary=document.querySelector('#booking-summary');
  const today=new Date(), localToday=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10); date.min=localToday;
  const method=()=>form.querySelector('[name=metodo]:checked')?.value;
  function syncMethod(){const on=method()==='tele-busca';pickup.classList.toggle('d-none',!on);pickup.required=on;pickup.value=on?address.value:'';}
  form.querySelectorAll('[name=metodo]').forEach(el=>el.addEventListener('change',syncMethod));address.addEventListener('input',()=>{if(method()==='tele-busca')pickup.value=address.value;});syncMethod();
  form.addEventListener('submit',event=>{event.preventDefault();status.textContent='';if(!form.reportValidity())return;
    const day=new Date(date.value+'T00:00:00').getDay();if(day===0){date.setCustomValidity('Atendemos de segunda a sábado. Escolha outro dia.');date.reportValidity();date.setCustomValidity('');return;}
    if(time.value<'09:00'||time.value>'18:00'){time.setCustomValidity('Escolha horário entre 09:00 e 18:00.');time.reportValidity();time.setCustomValidity('');return;}
    const dt=new Intl.DateTimeFormat('pt-BR',{dateStyle:'long'}).format(new Date(date.value+'T00:00:00'));
    const service=form.elements.servico.selectedOptions[0].text, transport=method()==='tele-busca'?'Tele-busca (buscar e devolver no endereço)':'Entrega pelo tutor no local';
    summary.textContent=`Solicitação demonstrativa preenchida. Serviço: ${service}. Modalidade: ${transport}. Data: ${dt}, às ${time.value}.`;summary.classList.remove('d-none');summary.focus();status.textContent='Nenhum agendamento real foi enviado ou salvo.';
  });
});
