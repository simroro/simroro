const API='https://simroro-giveaway.dohana.chatgpt.site';
const kind=document.body.dataset.kind;
const $=id=>document.getElementById(id);
const form=$('entry'),button=$('submit'),status=$('status'),feedback=$('feedback');
function message(text,type='error'){feedback.textContent=text;feedback.className='feedback '+type;feedback.hidden=false}
function setStatus(open){status.className='status '+(open?'open':'closed');status.querySelector('span:last-child').textContent=open?'응모 접수 중':'응모 접수 마감';button.disabled=!open;}
async function check(){try{const r=await fetch(API+'/api/status',{cache:'no-store'});if(!r.ok)throw Error();const x=await r.json();if(typeof x[kind]!=='boolean')throw Error();setStatus(x[kind])}catch{status.className='status closed';status.querySelector('span:last-child').textContent='접수 상태를 확인하지 못했어요';button.disabled=true;message('접수 서버에 연결되지 않았어요. 잠시 후 새로고침해 주세요.')}}
form.addEventListener('submit',async e=>{
 e.preventDefault();if(button.disabled)return;feedback.hidden=true;const data=new FormData(form);
 let handle=String(data.get('handle')||'').trim().replace(/^@/,'').toLowerCase();
 if(!/^[a-z0-9._]{1,30}$/.test(handle)||handle.endsWith('.')||handle.includes('..')){message('인스타그램 아이디만 입력해 주세요. 영문·숫자·밑줄·마침표를 사용할 수 있어요.');$('handle').focus();return}
 const payload={kind,handle,prize:data.get('prize'),code:data.get('code'),wish:data.get('wish'),consent:data.get('consent')==='on',member:data.get('member')==='on',honeypot:data.get('website')||''};
 button.disabled=true;button.textContent='접수 중…';
 try{
  const r=await fetch(API+'/api/enter',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
  const x=await r.json();if(!r.ok||!x.ok)throw Error(x.error||'접수에 실패했어요.');
  form.classList.add('hidden');$('success').classList.remove('hidden');$('success').scrollIntoView({behavior:'smooth',block:'center'});form.reset();
 }catch(err){message(err.message||'잠시 후 다시 시도해 주세요.');button.disabled=false;button.textContent='응모하기';}
});
check();
