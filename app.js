const $=s=>document.querySelector(s);
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
let messages=read("nc_messages",[]), notes=read("nc_notes",[]);
function save(){localStorage.setItem("nc_messages",JSON.stringify(messages));localStorage.setItem("nc_notes",JSON.stringify(notes))}
function renderMessages(){const el=$("#messages");el.innerHTML="";messages.forEach(m=>{const d=document.createElement("div");d.className="message "+m.role;d.textContent=m.text;el.append(d)});el.scrollTop=el.scrollHeight}
function renderNotes(){const el=$("#memoryList");el.innerHTML="";notes.forEach((n,i)=>{const li=document.createElement("li");li.textContent=n+" ";const b=document.createElement("button");b.textContent="×";b.className="secondary";b.onclick=()=>{notes.splice(i,1);save();renderNotes()};li.append(b);el.append(li)})}
function reply(text){const mode=$("#mode").value;return `Я получил сообщение и работаю в режиме «${mode}».\n\nСейчас это демонстрационная версия: языковая модель ещё не подключена, поэтому я не могу выполнить полноценный ИИ-анализ. Твоё сообщение сохранено в истории этого браузера.\n\nСледующий этап — подключить безопасный AI-бэкенд.`}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();const v=$("#prompt").value.trim();if(!v)return;messages.push({role:"user",text:v});messages.push({role:"bot",text:reply(v)});$("#prompt").value="";save();renderMessages()});
$("#memoryForm").addEventListener("submit",e=>{e.preventDefault();const v=$("#memoryInput").value.trim();if(!v)return;notes.push(v);$("#memoryInput").value="";save();renderNotes()});
$("#clearMemory").onclick=()=>{if(confirm("Очистить все заметки?")){notes=[];save();renderNotes()}};
$("#reset").onclick=()=>{if(confirm("Удалить историю и заметки на этом устройстве?")){messages=[];notes=[];save();renderMessages();renderNotes()}};
$("#export").onclick=()=>{const blob=new Blob([JSON.stringify({messages,notes,mode:$("#mode").value},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="neuro-core-data.json";a.click();URL.revokeObjectURL(a.href)};
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>{document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("shown",x.id===b.dataset.tab))});
renderMessages();renderNotes();
let installPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#install").hidden=false});
$("#install").onclick=async()=>{if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#install").hidden=true}else alert("Откройте меню браузера и выберите «Добавить на главный экран».")};
if("serviceWorker"in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));