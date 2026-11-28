'use strict';
(() => {
 const dialog=document.getElementById('scan-preview');
 if(!dialog)return;
 dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
 document.querySelectorAll('.barcode-open').forEach(button=>button.addEventListener('click',()=>{
  const card=button.closest('.barcode-card');
  dialog.querySelector('h2').textContent=card.querySelector('.offer-clean strong').textContent;
  dialog.querySelector('.barcode-code').replaceChildren(card.querySelector('.barcode-code svg').cloneNode(true));
  dialog.showModal();
 }));
})();
