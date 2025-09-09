async function sendMessage(){
const input=document.getElementById('chatInput'); const msg=input.value.trim();
if(!msg) return; appendChat('You', msg); input.value='';
const response=await fetch("https://openrouter.ai/api/v1/chat/completions",{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+OPENROUTER_API_KEY},body:JSON.stringify({model:'gpt-4o-mini',messages:[{role:'user', content: msg}]})});
const data=await response.json(); const reply=data.choices[0].message.content; appendChat('AI', reply);
}
function appendChat(sender,msg){const chatbox=document.getElementById('chatbox'); chatbox.innerHTML+=`<div class="chat-msg"><strong>${sender}:</strong> ${msg}</div>`; chatbox.scrollTop=chatbox.scrollHeight;}
