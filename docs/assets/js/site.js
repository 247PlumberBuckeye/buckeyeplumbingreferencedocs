(function(){
function init(){var d=document,$=function(i){return d.getElementById(i)};
var ls=$('ls');if(ls){var Z=['dmain','dheater','dkitchen','dbath','dwasher','dyard'];
var P={
toilet:{t:'The stop behind the toilet',z:['dbath'],s:['Turn the small stop valve on the wall or floor beside the toilet clockwise until it stops.','Flush once to empty the tank and check that no more water comes in.','Dry the floor and look at the supply line for a crack or a loose nut.'],f:'If the stop will not turn or the water keeps coming, close the main.'},
sink:{t:'The two stops under the sink',z:['dkitchen','dbath'],s:['Turn the hot and cold stop valves under the sink clockwise.','Open the faucet briefly to confirm the flow stops.','Place a bucket under the trap and check the stops and lines for the source.'],f:'If a stop is stuck or leaks at the handle, close the main and do not force it.'},
washer:{t:'The two valves behind the washing machine',z:['dwasher'],s:['Close the hot and cold valves behind the machine, usually small levers or round handles.','Check that the hoses are not still dripping.','Mop up and look at each hose for bulges or cracks before using the machine again.'],f:'If you cannot reach the valves, close the main.'},
heater:{t:'The cold supply valve on the water heater',z:['dheater'],s:['Close the cold supply valve on the pipe above the tank.','Switch an electric heater off at its breaker if the panel is dry and easy to reach, or turn a gas heater control to off.','Leave the relief valve alone. Water near the tank can be scalding hot.'],f:'If the tank itself is leaking and you cannot reach the valve, close the main.'},
kitchen:{t:'The stop under the kitchen sink or behind the refrigerator',z:['dkitchen'],s:['For a dishwasher, close the small stop under the kitchen sink.','For a refrigerator or ice maker, close the small valve behind it or in the cabinet beside it.','Pull the appliance forward only if the floor is dry and it is safe.'],f:'If you cannot find the valve, close the main.'},
yard:{t:'The irrigation shutoff or the stop for that hose bib',z:['dyard'],s:['Close the irrigation shutoff, often a lever on the house wall or a valve in the garage.','For a hose bib, close its stop if it has one, then disconnect any hose.','Check the meter after 15 minutes. If it still moves, water is going somewhere else.'],f:'If you cannot find the shutoff, close the main.'},
unknown:{t:'The main shutoff',z:['dmain'],s:['Close the main shutoff. A round handle turns clockwise, and a lever sits across the pipe when closed.','Open a faucet at the lowest point in the house to confirm the flow stops.','Find the source once the water is off, and call a plumber.'],f:'If you cannot find the main, call your water provider or a plumber and keep the area clear.'}};
var rs=d.querySelectorAll('input[name=sv]');
var show=function(){var k=ls.value,o=$('wt');Z.forEach(function(i){$(i).setAttribute('class','')});
if(!k){o.innerHTML='<b>Choose a place above.</b> The valve to close first appears here, with the steps that follow.';return}
var p=P[k],fast=false;rs.forEach(function(r){if(r.checked&&r.value==='fast')fast=true});
p.z.forEach(function(i){$(i).setAttribute('class','p')});if(k!=='unknown')$('dmain').setAttribute('class','a');
var pre=fast?'<li>Water spraying or flooding? Speed matters more than which valve. If the valve below is not within a few steps, go straight to the main.</li>':'';
o.innerHTML='<b>Close this first: '+p.t+'</b><ol>'+pre+p.s.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol><p class="fb">'+p.f+' The pink dots on the plan are the likely spots and the yellow dot is the main. The plan is general and does not show your home.</p>'};
ls.addEventListener('change',show);rs.forEach(function(r){r.addEventListener('change',show)});
$('clr').onclick=function(){ls.value='';rs[0].checked=true;show()};show()}
var k1=$('k1');if(k1){var F=['k1','k2','k3'];
var n0=function(x){return Math.round(x).toLocaleString('en-US')};
var calc=function(){var v=F.map(function(i){return $(i).value===''?NaN:Number($(i).value)}),o=['a1','a2','a3','a4'];
var bad=function(m){$('big').textContent='Check the numbers';o.forEach(function(i){$(i).textContent='-'});$('vd').textContent=m};
if(v.some(isNaN)||v[0]<0.5||v[0]>30||v[1]<1||v[1]>240||v[2]<0||v[2]>30){bad('Enter a flow from 0.5 to 30 gallons per minute, minutes from 1 to 240 and a price from 0 to 30 dollars per 1,000 gallons.');return}
var g=v[0]*v[1],tubs=g/40,cost=g/1000*v[2],saved=Math.max(0,g-v[0]*2);
$('a1').textContent=n0(g);$('a2').textContent=tubs.toFixed(1);$('a3').textContent='$'+cost.toFixed(2);$('a4').textContent=n0(saved);
if(g<50){$('big').textContent='Small spill';$('vd').textContent='About '+n0(g)+' gallons in this example. Dry it quickly, and the water bill is the smaller concern.'}
else if(g<500){$('big').textContent='Wet floors likely';$('vd').textContent='About '+n0(g)+' gallons in this example. That is enough to wet floors, so dry the area and check the walls and cabinets.'}
else{$('big').textContent='Large loss';$('vd').textContent='About '+n0(g)+' gallons in this example. A loss this size can soak flooring and drywall, so ask a plumber and your insurer what to do next.'}};
F.forEach(function(i){$(i).addEventListener('input',calc)});
d.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var v=b.dataset.p.split(',');F.forEach(function(id,j){$(id).value=v[j]});d.querySelectorAll('[data-p]').forEach(function(x){x.classList.remove('on')});b.classList.add('on');calc()}});calc()}
var cf=$('cf');if(cf){var m=$('msg'),ct=$('cnt');m.addEventListener('input',function(){ct.textContent=m.value.length+' / 800'});
var tp='Question about a page';d.querySelectorAll('.chips.tp button').forEach(function(b){b.onclick=function(){d.querySelectorAll('.chips.tp button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');tp=b.textContent}});
cf.addEventListener('submit',function(ev){ev.preventDefault();var ok=true,nm=$('nm').value.trim(),em=$('em').value.trim(),ms=m.value.trim();
var s=function(i,t){$(i).textContent=t;if(t)ok=false};
s('e1',nm.length<2?'Please enter your name.':'');s('e2',/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em)?'':'Please enter a valid email address.');s('e3',ms.length<10?'Please write at least 10 characters.':'');
if(ok){$('who').textContent=nm;$('tpc').textContent=tp;$('sent').classList.add('show');cf.reset();ct.textContent='0 / 800'}})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
