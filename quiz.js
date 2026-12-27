(()=>{const box=$('#quiz');let a={},i=0;
const qs=()=>[['sex','Who is this for?',[['m','A man'],['f','A woman']]],['age','Age?',[['kid','Under 18'],['young','18 to 34'],['old','35 or older']]],['time','How long have you been trying for a baby?',[['no','Not trying yet'],['short','Under 6 months'],['mid','6 to 12 months'],['long','Over 12 months']]],
['goal','What matters most right now?',a.sex=='m'?[['semen','A semen test showed a problem'],['blood','Blood flow or erections'],['prep','General preparation']]:[['pcos','PCOS or irregular periods'],['dhea','My fertility doctor advised DHEA'],['prep','General preparation']]],
['risk','Does any of this apply?',[...(a.sex=='f'?[['preg','Pregnant or breastfeeding']]:[]),['heart','Heart disease, nitrates, or blood pressure / erection medicine'],['carn','Warfarin, thyroid medicine or seizures'],['horm','Hormone-sensitive cancer or liver disease'],['none','None of these']]]];
function ask(){const[k,q,o]=qs()[i];box.innerHTML=`<small>Question ${i+1} of 5</small><h2>${q}</h2>${o.map(([v,t])=>`<button class="opt" data-a="${k}:${v}">${t}</button>`).join('')}${i?'<button class="ghost" id="back">Back</button>':''}`}
function result(){let k=a.sex=='m'?(a.goal=='blood'?'argi':'ferti'):(a.goal=='dhea'?'bio':'carni'),stop='';
if(a.age=='kid')stop='These products are for adults. Please speak to a doctor.';
else if(a.risk=='preg')stop='Do not start these products while pregnant or breastfeeding. Speak to your doctor.';
else if(a.risk=='horm')stop='With this history, ask your doctor before taking any of these products.';
else if((k=='argi'&&a.risk=='heart')||((k=='carni'||k=='ferti')&&a.risk=='carn'))stop='The closest match, '+P[k].n+', is not suitable to start without medical advice because of your answer about health or medicines.';
const see=a.time=='long'||(a.age=='old'&&a.time=='mid');
box.innerHTML=(see?'<p class="alert"><b>See a fertility specialist now.</b> You have been trying long enough for testing to be advised. A supplement should not delay it.</p>':'')+
(stop?`<h2>Talk to a doctor first</h2><p>${stop}</p><a class="cta" href="${WA}?text=${encodeURIComponent('Hello, I have a question about which product is safe for me.')}">Ask us on WhatsApp</a>`:
`<small>Closest match to your answers</small><h2>${P[k].n}</h2><img class="qimg" src="${IMG[k]}" alt="${P[k].n}">${k=='bio'?'<p class="alert">Take only as your doctor prescribes.</p>':''}${a.sex=='f'?'<p>If you are trying to conceive, ask your doctor about folic acid. This product does not replace it.</p>':''}<p class="fine">This is a product guide, not a diagnosis.</p><a class="cta" href="${PAGE[k]}">Read the details</a> <button class="cta" data-bundle="${k}:1">Add to cart</button>`)+'<p><button class="ghost" id="again">Start again</button></p>'}
box.onclick=e=>{const t=e.target;if(t.dataset.a){const[k,v]=t.dataset.a.split(':');a[k]=v;++i<5?ask():result()}if(t.id=='back'){i--;ask()}if(t.id=='again'){a={};i=0;ask()}};ask()})();
