const clock = document.querySelector('#clock')
const target = Date.parse('2026-12-18T20:00:00-03:00')
function tick(){
  const seconds = Math.ceil((target-Date.now())/1000)
  if(seconds<=0){
    clock.innerHTML = seconds > -14400 ? '<b>Chegou a hora! ♡</b>' : '<b>18 de dezembro de 2026 ♡</b>'
    document.querySelector('#hint').hidden=true
    return
  }
  clock.innerHTML = ['dias','horas','min','seg'].map((label,i)=>{
    const value = Math.floor(seconds/[86400,3600,60,1][i]) % [Infinity,24,60,60][i]
    return '<div><span>'+String(value).padStart(2,'0')+'</span>'+label+'</div>'
  }).join('')
  setTimeout(tick,1000)
}
tick()
document.querySelector('#heart').onclick=()=>document.querySelector('dialog').showModal()
document.querySelectorAll('.actions button').forEach(button=>{
  button.onclick=()=>{
    document.querySelector('#answer').innerHTML='<h2>Presença confirmada.</h2><b>Você acaba de tomar uma excelente decisão.</b>'
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return
    for(let i=0;i<100;i++){
      const bit=document.createElement('span')
      bit.className='confetti'
      bit.style.left=Math.random()*100+'%'
      bit.style.background=['#b51531','#fa8d97','#edae40','#94ac82'][i%4]
      document.body.append(bit)
      bit.animate([{transform:'translateY(0)'},{transform:'translate('+ (Math.random()*200-100)+'px,110vh) rotate(720deg)'}],{duration:1800+Math.random()*1700,delay:Math.random()*800}).onfinish=()=>bit.remove()
    }
  }
})

