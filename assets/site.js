const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
function closeMenu(){nav?.classList.remove('is-open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='Menu';}
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu';nav.classList.toggle('is-open',open);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus();}});
document.addEventListener('click',event=>{if(!event.target.closest('.site-header'))closeMenu();});
matchMedia('(min-width:1101px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
const form=document.querySelector('#inquiry-form');
const topic=new URLSearchParams(location.search).get('topic');
if(form&&topic&&[...form.elements.topic.options].some(option=>option.value===topic))form.elements.topic.value=topic;
form?.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const body=['Hello PVJR,','',String(data.get('message')).trim(),'','Name: '+String(data.get('name')).trim(),'Company: '+(String(data.get('company')).trim()||'Not provided'),'Reply email: '+String(data.get('email')).trim()].join('\n');
  const url='mailto:info@pvjr.com?subject='+encodeURIComponent('Website inquiry — '+data.get('topic'))+'&body='+encodeURIComponent(body);
  const link=document.querySelector('#email-draft-link');
  link.href=url;link.hidden=false;
  const status=document.querySelector('#form-status');
  status.textContent='Your email draft is ready. Use the link below to open it in your email app, review it, and send.';
  link.focus();
});


// Photo links remain direct image links when JavaScript or dialog support is absent.
const photoLinks=[...document.querySelectorAll('[data-photo]')];
const photoDialog=document.querySelector('#photo-dialog');
const photoImage=document.querySelector('#photo-full');
const photoCaption=document.querySelector('#photo-caption');
const photoCount=document.querySelector('#photo-count');
let selectedPhoto=0;
let photoTrigger=null;
function showPhoto(index){
  selectedPhoto=(index+photoLinks.length)%photoLinks.length;
  const link=photoLinks[selectedPhoto];
  photoImage.src=link.href;
  photoImage.alt=link.querySelector('img')?.alt||'PVJR photograph';
  photoCaption.textContent=link.dataset.caption||photoImage.alt;
  photoCount.textContent='Photo '+(selectedPhoto+1)+' of '+photoLinks.length;
}
if(photoDialog&&typeof photoDialog.showModal==='function'&&photoLinks.length){
  const multiple=photoLinks.length>1;
  document.querySelector('#photo-prev').hidden=!multiple;
  document.querySelector('#photo-next').hidden=!multiple;
  photoLinks.forEach((link,index)=>link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    photoTrigger=link;
    showPhoto(index);
    photoDialog.showModal();
  }));
  document.querySelector('#photo-close').addEventListener('click',()=>photoDialog.close());
  document.querySelector('#photo-prev').addEventListener('click',()=>showPhoto(selectedPhoto-1));
  document.querySelector('#photo-next').addEventListener('click',()=>showPhoto(selectedPhoto+1));
  photoDialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'){event.preventDefault();showPhoto(selectedPhoto-1);}
    if(event.key==='ArrowRight'){event.preventDefault();showPhoto(selectedPhoto+1);}
  });
  photoDialog.addEventListener('click',event=>{
    if(event.target!==photoDialog)return;
    const box=photoDialog.getBoundingClientRect();
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)photoDialog.close();
  });
  photoDialog.addEventListener('close',()=>photoTrigger?.focus());
}
