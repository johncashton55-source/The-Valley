const pics=[
  "images/tunnel/entrance.webp",
  "images/tunnel/inside.webp",
  "images/tunnel/far-mouth.webp",
  "images/landscape/wuthering-heights.webp",
  "images/railway/grotto.webp",
  "images/river/broken-bridge.webp",
  "images/river/silent-valley.webp",
  "images/river/esgaroth.webp",
  "images/mill/brick-flow.webp",
  "images/mill/brick-cave.webp",
  "images/mill/grey-lady.webp",
  "images/railway/home.webp",
  "images/river/ripples.webp",
  "images/railway/bridge-stones.webp",
  "images/landscape/pine-cathedral.webp",
  "images/barn/old-barn.webp",
  "maps/whitemans-valley.webp",
  "manuscripts/place-names.webp",
  "manuscripts/brick-cave.webp",
  "manuscripts/watercolour.webp",
  "images/barn/road.webp",
  "images/barn/gate.webp",
  "images/barn/eaves.webp",
  "images/barn/rafters.webp",
  "images/barn/stack.webp",
  "images/barn/turning.webp",
  "images/barn/recess.webp",
  "images/barn/daylight.webp",
  "images/barn/winter-approach.webp",
  "images/barn/empty.webp",
  "images/barn/january.webp",
  "images/barn/blue-loop.webp",
  "historical/barn-photo.webp",
  "historical/silent-valley-photo.webp",
  "images/oaks/old-gate.webp",
  "images/oaks/avenue.webp",
  "images/oaks/oakmeadows.webp",
  "images/oaks/deeping-tree.webp"
], mapImg=pics[16],$=id=>document.getElementById(id),panel=$('panel'),spots=$('spots'),body=$('body');
let s={at:0,seen:[],done:[],trail:[]},active=false;
try{s=JSON.parse(localStorage.valleyBarnYears)||s}catch{}
if(s.seen.length)$('start').textContent='Continue at '+'your last stop'+' →';
function save(){try{localStorage.valleyBarnYears=JSON.stringify(s)}catch{}}
const scene=[
['Cruickshank’s Tunnel','Upper Hutt side. Gorse caught at our socks all the way up. Here the ground goes quite level, straight into the hill.',[52,53,1],[24,57,8],[72,64,'intro']],
['Under the hill','We stop walking. The last of our steps goes on ahead without us. There’s a pinhole of green in the dark.',[56,56,2],[25,60,0],[74,56,'runes']],
['The far mouth','The light comes back green. Beyond the cutting we can hear the River.',[51,48,4],[77,32,3],[25,60,'paint'],[78,61,1]],
['Wuthering Heights','From up here the paddocks run together. We called the whole sweep of it Whitemans Valley. The ground just below us is Mangaroa.',[30,54,4],[69,48,2],[48,28,'map']],
['The Grotto','Black posts in deep water. Stand behind one and another disappears. On the opposite bank the grass rises in a straight line.',[31,55,'piles'],[68,44,12],[23,28,2],[79,64,3]],
['Broken Bridge','An old fence meets the watercourse. Upstream we lose it among the hawthorns. Downstream it bends back towards the stones.',[49,43,6],[23,57,13],[77,60,'names']],
['Silent Valley','There’s no sound of running water. We find last winter’s grass caught high in a fork of hawthorn.',[63,47,7],[27,37,15],[42,64,5],[75,63,'dry']],
['Esgaroth','A pool above a lip of earth. Below it, another lip, with reeds in between. Steven has put several dams here on the map.',[51,52,'water'],[21,56,6],[75,34,15]],
['The Brick Flow','Off the Gorseway, a ditch keeps to the side of the hill. The ground falls away. The ditch scarcely falls at all.',[49,46,9],[23,57,0],[76,58,'ditch']],
['The Brick Cave','You could almost step over the stream. Why send it through a hill? There’s just enough light left to see inside.',[68,59,10],[23,60,8],[43,46,'mill']],
['The Grey Lady','At twilight, looking south from the north end, the pale opening takes on a shape. Above us the glow-worms have come out.',[51,48,'lady'],[24,59,9],[75,62,'page']],
['The way home','For a moment the old line has a sound of its own. We wait until the last carriage would have passed.',[50,46,'finish'],[24,60,0],[75,58,2]],
['The Ripples','Shoes in one hand, toes curled against the current. Across the shallows lie Oakbury and the Seven Oaks.',[50,42,13],[21,60,4],[76,53,14]],
['The Bridge Stones','Under the willow, concrete. Beyond it a little bed of stones, dry enough to sit in. Steven holds one end of the ruler against the map.',[46,52,'rail'],[74,40,5],[24,60,12],[23,30,14]],
['Pine Cathedral','No wind down here. High up, the whole roof moves. Through a gap in the trunks we can see the Barn Road.',[73,45,15],[24,58,12],[51,61,13]],
['The Barn','A swallow turns in the doorway. Beside the Barn on Steven’s map is a note about the months when the hay was in.',[52,50,'hay'],[25,58,6],[77,54,7],[24,30,14]]
];
const titles={intro:'Open the field book',runes:'The initials',paint:'Steven’s painting',map:'Unfold the map',piles:'Sight along the piles',names:'The place names',dry:'The dry bed',water:'Trace the water',ditch:'Follow the ditch',mill:'The mill race',lady:'Wait for twilight',page:'The notebook',rail:'Lay down the ruler',hay:'Read the margin',finish:'Listen'};
const pos=[[1225,1336],[1170,1300],[1125,1270],[1410,1190],[1022,1171],[873,834],[909,739],[1080,450],[1260,1430],[1236,1390],[1220,1370],[1400,1390],[959,1171],[708,1011],[440,370],[788,480]];
function begin(){active=true;$('cover').hidden=true;if(!ac)try{sound()}catch{} go(s.at,false)}
function reverse(){if(s.trail.length)go(s.trail.pop(),false)}
function go(i,push=true){panel.close();if(push&&s.at!=i)s.trail.push(s.at);s.at=i;if(!s.seen.includes(i))s.seen.push(i);save();let [name,line,...links]=scene[i];$('art').style.backgroundImage='url('+pics[i>=27?i+7:i>=15?i+5:i]+')';$('art').animate([{opacity:.25,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],1100);
$('cap').innerHTML='<h2>'+name+'</h2><p>'+line+'</p>';spots.innerHTML='';barnLinks(i,links);oaksLinks(i,links);if(s.done.length===5&&i!==11)links.push([50,14,11]);
for(let [x,y,t] of links){let b=document.createElement('button'),move=typeof t==='number',label=move?scene[t][0]:titles[t];b.className='spot '+(move?'':'inspect');b.style.cssText='left:'+x+'%;top:'+y+'%';b.innerHTML=(move?'↑':'◇')+'<span>'+label+'</span>';b.ariaLabel=label;b.onclick=()=>move?go(t):act(t);spots.append(b)}
$('back').disabled=!s.trail.length;$('count').textContent=s.done.length===5?'The way home is open':s.done.length+' of 5 discoveries';$('sky').innerHTML=Array.from({length:i===10?58:15},()=>'<i class=fire style="left:'+Math.random()*100+'%;top:'+Math.random()*(i===10?38:70)+'%;animation-delay:-'+Math.random()*9+'s;'+(i===10?'background:#68ffff;box-shadow:0 0 9px cyan':'')+'"></i>').join('');ambience()}
$('art').style.backgroundImage='url('+pics[0]+')';$('back').disabled=true;$('count').textContent='A walk in the early 1980s';
function openPage(title,html,wide=false){$('heading').textContent=title;panel.className=wide?'wide':'';body.innerHTML='<div class=paper>'+html+'</div>';if(!panel.open)panel.showModal();panel.scrollTop=0}
const btn=(label,fn)=>'<button onclick="'+fn+'">'+label+'</button>';
function scan(n){openPage('Original notebook • '+['Place names','The Brick Cave','Watercolour'][n-17],'<div class=scroll><img alt="Notebook scan" onclick="this.style.width=this.style.width?\'\':\'1500px\'" src="'+pics[n]+'"></div>Click the page to enlarge it.',true)}
function atlas(){openPage('Whitemans Valley • S.C. • June 1988','<p>Click a gold dot to revisit a place. Red marks where you are. Enlarge and scroll to read Steven’s smallest notes.</p>'+btn('Enlarge','zoom(1.55)')+btn('Reduce','zoom(.645)')+'<div class=scroll id=sc><svg id=sheet viewBox="0 0 1867 1699"><image width="1867" height="1699" href="'+mapImg+'"/>'+s.seen.filter(i=>pos[i]&&(i<16||i===23||i>=27||i===s.at)).sort((a,b)=>(a===s.at)-(b===s.at)).map(i=>'<circle class="pin '+(s.at==i?'marked':'')+'" r="13" cx="'+pos[i][0]+'" cy="'+pos[i][1]+'" onclick="travel('+i+')"><title>'+scene[i][0]+'</title></circle>').join('')+'</svg></div><div>'+s.seen.map(i=>btn(scene[i][0],'travel('+i+')')).join('')+'</div>',true)}
function travel(i){if(!active){active=true;$('cover').hidden=true}go(i)}
function zoom(k){let a=$('sc'),b=$('sheet'),w=b.clientWidth,x=(a.scrollLeft+a.clientWidth/2)/w,y=(a.scrollTop+a.clientHeight/2)/w;b.style.width=Math.max(a.clientWidth,Math.min(4200,w*k))+'px';a.scrollLeft=x*b.clientWidth-a.clientWidth/2;a.scrollTop=y*b.clientWidth-a.clientHeight/2}
const finds={
rail:['One line across two streams','The ruler runs from the tunnel over the Grotto piles, across Oak Meadow and through the Bridge Stones. We had found two bridges on one railway. Trains once went this way towards the Remutaka Incline. In 1955 the new route took the traffic away.'],
water:['A river in summer','We put a finger on the map at Esgaroth and follow it all the way back to the Mangaroa. The dry stones under the second bridge belong to a river after all. Sometimes the bed was dry even in winter.'],
mill:['The earlier tunnel','The first thing to go through this hill was water. The little tunnel brought water from the Mangaroa to drive the wheel of Cruickshank’s sawmill. We guessed at the mill here. It took a visit to the archives to be sure.'],
lady:['The south opening','A fold of stone supplies one shoulder. Light from the far end supplies the other. We move our heads and she goes. We move them back. There she is again. In the book she stays the Grey Lady.']
};
function book(){openPage('S.C. & J.A. • Field book','<h2>Foresters of the Vale</h2><p>Click an arrow to walk. A gold diamond lets you look closer. “Show names” labels the paths. Use the map to go back to places you’ve seen.</p>'+btn('Hints for the Barn','barnGuide()')+btn('The two marks','runeBook()')+(s.markDiscovery?'<p><i>1982 — A mark of our own. Both initials recognised.</i></p>':'')+btn('Place names','scan(17)')+btn('Brick Cave','scan(18)')+btn('Watercolour','scan(19)')+'<hr>'+Object.keys(finds).map((k,i)=>s.done.includes(k)?'<h3>'+finds[k][0]+'</h3><p>'+finds[k][1]+'</p>':'<p><i>'+['Where do the Grotto piles point? Try the Bridge Stones beyond the Ripples.','Where would water run in winter? Follow Silent Valley to Esgaroth.','What kept the ditch so level? Take the side track from Upper Hutt to the Brick Cave.','What did the Foresters see at twilight? Stand inside the Brick Cave.','What remained when the hay went out? Take the Barn Road from Silent Valley.'][i]+'</i></p>').join('')+(s.done.length===5?btn('Walk home','travel(11)'):'')+'<hr><small>About this walk</small><p>The narration is imagined from John’s recollections. Several excursions are folded into one. The paintings, puzzles and optical effect are interpretations. The Oaks and Deeping Tree excursions are based on the photographs from 1986; the connections between viewpoints are imagined, and the precise map position of Deeping Tree has not been confirmed. The original notebook pages and Steven’s revised map are reproduced here. Map dots are approximate. John and Steven made passages and a recess behind the hay bales over several years. The blue twine, the three visits, the layout of the stack and the words spoken here are imagined.</p><p>Historical notes · <a target=_blank href="https://natlib.govt.nz/records/22609322">National Library</a> · <a target=_blank href="https://paperspast.natlib.govt.nz/newspapers/UHWR19370618.2.12">Upper Hutt Weekly Review, 1937</a></p>')}
function win(k){if(!s.done.includes(k)){s.done.push(k);save();go(s.at,false);chime()}openPage('Field book • '+s.done.length+' / 5','<small>'+scene[s.at][0]+'</small><h2>'+finds[k][0]+'</h2><p>'+finds[k][1]+'</p>'+(s.done.length===5?btn('Walk home in the dusk','go(11)'):btn('Read the field book','book()'))+btn('Look again','act(\''+k+'\',true)'))}
let route=[],target=[],which='';
function act(k,replay=false){
if(['oldgate','oaksline','meadowview','deepingview','ourmarks','runesSC','runesJA','runeBook','bridgePhoto','poolPhoto','climiePhoto'].includes(k))return oaksNote(k);
if(['photo','listen','gap','knot','winter','measure','jan','plan','thread','hawthorn'].includes(k))return pageBarn(k);
if(k==='bales')return boardBarn();
if(!replay&&s.done.includes(k))return win(k);
if(k==='runes')return openPage('The initials','<p>The old notebook describes two sets of carved initials in the smaller mill tunnel, the Brick Cave. Examine both marks there and compare them with the drawings in the margin.</p>'+btn('Read the notebook','scan(18)')+btn('Walk to the Brick Cave','go(9)'));if(k==='map')return atlas();if(k==='intro')return book();if(k==='page')return scan(18);if(k==='paint')return scan(19);if(k==='names')return scan(17);
if(k==='finish'){chime();return openPage('The Valley • Coda','<h2>Our trail</h2><p>On the way back we came across a track we hadn’t noticed before. It was only a little wider than a sheep track. It went exactly where we wanted to go.</p><p>It took us a while to realise we’d made it ourselves.</p><div style="overflow:hidden"><svg viewBox="1430 1460 355 145"><image href="'+mapImg+'" width="1867" height="1699"/></svg></div><p>Years later, in Steven’s careful hand, there it is. <i>Our trail, made over a previous trail.</i></p><small>For Steven and John • S.C. & J.A.</small><br>'+btn('Unfold the whole map','atlas()')+btn('Return to the tunnel','go(0)'))}
let notes={runes:['1982','S.C. and J.A. Two sets of initials in runes. We had an alphabet to learn, and a whole country to give names to.'],piles:['At water level','Look along the posts towards Oak Meadow. If the bridge carried a train, the track would have to carry on across the paddock. We’ll need to cross at the Ripples and find the other end.'],dry:['A winter mark','The little bed leads back to Broken Bridge. At the other end of the valley, by the shed, there’s a pool called Esgaroth. Try tracing the course from there.'],ditch:['The fall of the land','The river is on the far side of the hill. Here the water comes out of a small opening and runs down a cut channel. What would turn if we sent it over a wheel?'],hay:['The Barn','“Filled with hay between January and September.” We could have drawn the Barn from memory. To put that sentence beside it we had to keep coming back.']};
if(notes[k])return openPage('A closer look','<h2>'+notes[k][0]+'</h2><p>'+notes[k][1]+'</p>'+(k==='hay'?'<svg viewBox="706 426 370 174"><image href="'+mapImg+'" width="1867" height="1699"/></svg>':'')+(k==='runes'?btn('See the notebook','scan(18)'):''));
if(k==='lady')return twilight();
if(k==='mill')return race();
which=k;route=[];let rail=k==='rail';
target=rail?[0,1,2,3]:[0,1,2,3,4];
let dots=rail?[[1126,1269],[1017,1173],[708,1011],[421,799],[780,804],[659,1158],[1040,932],[917,738]]:[[1082,455],[931,706],[859,846],[708,1011],[646,1192],[775,570],[912,1008],[1020,1170],[1059,796]];
let box=rail?'325 700 932 653':'545 375 655 883';
openPage('Steven’s map • '+(rail?'The railway':'The Dry River'),'<h2>'+(rail?'Lay down the ruler':'After the winter rain')+'</h2><p>'+(rail?'Start at the tunnel at bottom right. Click four points in order along the old steam line, ending at the avenue of trees beyond the Bridge Stones.':'Start at Esgaroth near the shed. Join five points along the winding bed down to the Mangaroa. Look for the broken bridge and the bend below it.')+'</p>'+btn('Undo','undo()')+btn('Clear','route=[];draw()')+' <strong id=steps></strong><div id=feedback aria-live=polite></div><svg style="max-height:65vh" viewBox="'+box+'"><image href="'+mapImg+'" width="1867" height="1699"/><polyline id=trace fill="none" stroke="'+(rail?'#a5230c':'#0357a6')+'" stroke-width="7" stroke-linejoin="round"/>'+dots.map(([x,y],i)=>'<circle tabindex="0" role="button" aria-label="Point '+(i+1)+'" onkeydown="if(event.key===\'Enter\')this.onclick()" class=pin id=p'+i+' cx="'+x+'" cy="'+y+'" r="18" onclick="pick('+i+')"/>').join('')+'</svg><details><summary>A clue</summary>'+(rail?'Follow the diagonal from bottom right to upper left. Cross the big river first. The second crossing is right beside the words Bridge Stones.':'Follow the dark brown meanders, keeping the Barn Road on your left. The mouth lies at the bottom left under the road.')+'</details>');window.dots=dots;draw()}
function undo(){route.pop();draw()}
function pick(i){if(route.includes(i)||route.length===target.length)return;route.push(i);draw();if(route.length===target.length){if(route.every((v,j)=>v===target[j]))win(which);else $('feedback').textContent=which==='rail'?'The line would leave the embankment. Undo a point or clear the tracing.':'One of these marks lies off the stream. Undo or clear and follow the bends.'}}
function draw(){$('steps').textContent=route.length+' / '+target.length;$('feedback').textContent='';$('trace').setAttribute('points',route.map(i=>window.dots[i].join(',')).join(' '));window.dots.forEach((_,i)=>$('p'+i).classList.toggle('marked',route.includes(i)))}
let bends=[];
function race(){bends=[0,2,1,3,0,1];openPage('The Brick Cave • A sketch in the field book','<h2>Bring the water through</h2><p>Turn the six pieces of the sketch to carry water from the river at the left to the mill wheel at the right. The blue line shows how far it runs.</p><svg viewBox="0 0 460 242" id=raceboard></svg><div id=feedback></div><details><summary>Look closer</summary>The stream comes in at the upper left. It drops to the lower row, rises in the middle, then drops again beside the wheel. Each turn must meet the next.</details>');pipes()}
function pipes(){
let a=[...bends],i=0,entry=3,wet=[],ok=false;
while(i>=0&&i<6&&!wet.includes(i)){let r=a[i],q=(r+1)%4;if(r!==entry&&q!==entry)break;wet.push(i);let exit=r===entry?q:r;if(i===5&&exit===1){ok=true;break}if((exit===3&&i%3===0)||(exit===1&&i%3===2))break;i+=[-3,1,3,-1][exit];entry=(exit+2)%4}
$('raceboard').innerHTML='<path d="M0 70H80 M380 170H450" stroke="#76664a" stroke-width="16"/><path d="M0 70H80" stroke="#287c99" stroke-width="10"/><text x="0" y="46">River</text><circle cx="420" cy="170" r="30" fill="none" stroke="#795131" stroke-width="7"/><path d="M420 140v60M399 149l42 42M399 191l42-42" stroke="#795131" stroke-width="6"/>'+a.map((r,j)=>'<g tabindex="0" role="button" aria-label="Turn tile '+(j+1)+'" style="cursor:pointer" onclick="bends['+j+']=(bends['+j+']+1)%4;pipes()" onkeydown="if(event.key===\'Enter\')this.onclick()" transform="translate('+(130+j%3*100)+' '+(70+Math.floor(j/3)*100)+') rotate('+90*r+')"><rect x="-49" y="-49" width="98" height="98" fill="#e2d4ae" stroke="#af9a6b"/><path d="M0 -50 Q0 0 50 0" fill="none" stroke="'+(wet.includes(j)?'#287c99':'#826e50')+'" stroke-width="14"/></g>').join('');
$('feedback').textContent=wet.length+' of 6 sections flowing';if(ok&&wet.length===6)win('mill')}
function twilight(){openPage('From the north end','<h2>The Grey Lady</h2><p>Look towards the south opening. Move your head until the two outlines coincide, then wait for the right light. The notebook records when she appears.</p><div style="position:relative;overflow:hidden"><img id=view src="'+pics[10]+'"><svg viewBox="0 0 300 200" style="position:absolute;inset:0;height:100%"><defs><filter id=f><feGaussianBlur stdDeviation="1.3"/></filter></defs><g fill="#f0f1eb" opacity=".6" filter="url(#f)"><path id=ghost d="M161 91 Q151 93 156 106 Q151 109 149 120 L144 144 L161 141Z"/><path d="M161 91 Q171 93 166 106 Q171 109 173 120 L178 144 L161 141Z"/></g></svg></div>Viewpoint <input aria-label="Viewpoint" type=range min=-50 max=50 value=-35 id=head oninput="shade()"> <br>Afternoon <input aria-label="Time" type=range min=0 max=100 value=5 id=hour oninput="shade()"> Night<p id=feedback></p>'+btn('Look through','look()')+btn('Read the entry','scan(18)')+'<details><summary>Clue</summary>Centre the first slider and set the second about two thirds of the way towards night.</details>');shade()}
function shade(){$('ghost').setAttribute('transform','translate('+$('head').value+' 0)');$('view').style.filter='brightness('+(1.9-$('hour').value*.017)+')';$('feedback').textContent=($('hour').value<58?'Daylight':$('hour').value>76?'Dark':'Twilight')+' · '+(Math.abs($('head').value)<=4?'One outline':'Two outlines')}
function look(){if($('feedback').textContent==='Twilight · One outline')win('lady');else $('feedback').textContent+=' — try again.'}
let ac,master,wind,filter,score,beat=0,playing=false,custom=new Audio();custom.loop=true;custom.volume=.45;
function sound(){
if(!ac){ac=new AudioContext();master=ac.createGain();master.connect(ac.destination);score=ac.createGain();score.connect(master);wind=ac.createGain();wind.connect(master);filter=ac.createBiquadFilter();filter.connect(wind);let buf=ac.createBuffer(1,ac.sampleRate*6,ac.sampleRate),d=buf.getChannelData(0);for(let j=0;j<d.length;j++)d[j]=Math.random()*2-1;let n=ac.createBufferSource();n.buffer=buf;n.loop=true;n.connect(filter);n.start();setInterval(music,790);ambience()}
playing=!playing;ac.resume();master.gain.setTargetAtTime(playing?.62:0,ac.currentTime,.07);$('snd').textContent=playing?'Sound on':'Sound off';if(custom.src){if(playing)custom.play();else custom.pause()}if(playing)music()}
function tone(m,delay,len,v,type='sine',out=score,end=m){if(!ac||!out)return;let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;o.type=type;let f=n=>440*2**((n-69)/12);o.frequency.value=f(m);o.frequency.exponentialRampToValueAtTime(f(end),t+len);g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.48,len*.15));g.gain.exponentialRampToValueAtTime(.00001,t+len);o.connect(g);g.connect(out);o.start(t);o.stop(t+len+.1)}
function chime(){[62,69,76,78].forEach((m,j)=>tone(m,.45*j,4,.09))}
function ambience(){if(!ac||!filter)return;let i=s.at,wet=[4,7,8,9,10,12].includes(i);filter.frequency.setTargetAtTime(wet?2400:i===1?270:[20,21,26].includes(i)?190:i===23?1420:800,ac.currentTime,.6);wind.gain.setTargetAtTime(wet?.105:i===23?.098:.064,ac.currentTime,.6);if(i===11){tone(69,1,6,.09,'triangle',master,67);tone(76,1,6,.05,'sine',master,74);for(let j=0;j<30;j++)tone(42,j*.24, .2,.09*(1-j/32),'triangle',master,29)}}
function music(){if(!playing)return;
if(s.at>=15){
 let f=beat++%32,inside=[17,18,19,20,21,24,25,26].includes(s.at),winter=[23,24].includes(s.at);
 let n=[50,57,64,66,69,64,61,57][Math.floor(f/4)]-(winter?5:0);
 if(f%4===0){tone(n,0,6,.066,'triangle');tone(n+7,.21,5,.036);tone(n+12,.48,4,.03)}
 if([2,7,9,15,22,24,29].includes(f))tone([76,74,69,71,66,69,64][[2,7,9,15,22,24,29].indexOf(f)]-(winter?5:0),0,4,.078);
 if(!winter&&f%11===3){tone(92,0,.22,inside?.009:.031,'sine',master,101);tone(101,.21,.32,inside?.008:.029,'sine',master,91)}
 if(inside&&f%8===0)tone(46,.1,.8,.038,'triangle',master,39);
 return}let j=beat++%48,dark=[1,9,10].includes(s.at),base=[50,45,47,43,50,40,43,45][Math.floor(j/6)];
if(j%6===0){tone(base,0,8,.105,'triangle');tone(base+7,.3,7,.068);tone(base+14,.62,5,.052)}
let m=({0:69,2:74,3:76,5:78,7:76,9:73,12:71,14:69,15:66,19:67,21:69,23:74,24:78,26:81,28:76,31:74,33:71,37:69,39:67,42:64,44:62})[j];if(m&&!dark){tone(m,0,3.9,.11);tone(m+12,.01,2,.015);tone(m,.55,4,.02)}
if(dark&&j%4===1){tone(88,0,.34,.05,'sine',master,75);tone(88,.32,.5,.023,'sine',master,75)}
if(!dark&&j%13===6){tone(93,0,.24,.038,'sine',master,101);tone(99,.27,.31,.03,'sine',master,90)}}
function options(){openPage('Options','<h2>The walk</h2><p>Progress is saved in this browser when local storage is available.</p>'+btn('Start again','restart()')+btn('Full screen','full()')+'<hr><h3>Music</h3><p>The original score plays with wind, birds and running water. You can select a recording of your own for this session. It stays on this device.</p><input type=file accept="audio/*" onchange="track(this.files[0])"><br>'+btn('Restore original music','track()')+'<p id=trackname></p>')}
function track(file){custom.pause();if(custom.src)URL.revokeObjectURL(custom.src);custom.removeAttribute('src');if(!playing)sound();score.gain.value=file?0:1;if(file){custom.src=URL.createObjectURL(file);custom.play().catch(()=>{$('trackname').textContent='Could not play this recording.'})}$('trackname').textContent=file?file.name:'Original score'}
function full(){panel.close();if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()}
function restart(){if(confirm('Clear the saved walk and begin again?')){s={at:0,seen:[],done:[],trail:[]};begin()}}
panel.onclick=e=>{if(e.target===panel)panel.close()};
const barnScenes=[
['The Barn Road','Above the grass, two swallows. They go the whole length of the paddock, double back and go over it again.',[53,46,16],[20,63,6],[78,59,7],[23,31,14]],
['At the gate','From here we can see right through to the hills on either side. The middle of the Barn is quite black.',[53,46,17],[22,64,15],[74,31,'hay']],
['Under the eaves','After a minute in the shade you can make out the separate bales. In one place a whole course seems to be hanging in the air.',[49,60,19],[68,26,18],[20,61,16],[24,34,'photo']],
['In the rafters','A small dry sound. One of the swallows has caught the iron with the tip of a wing.',[45,60,17],[68,40,'listen']],
['The face of the stack','We used to lie down here with a cheek against the stubble. It made quite a difference to what you could see.',[23,58,17],[52,48,'gap']],
['The first turning','Loose ends of straw catch in the neck of my shirt. From somewhere round to the left comes a little draught.',[28,45,21],[75,61,19]],
['The recess','There was room for the two of us if one sat with his knees up. Through the iron at our backs came three separate points of light.',[27,58,20],[70,47,'knot'],[48,30,22]],
['A patch of daylight','The whole of the paddock fits into a space no bigger than the end of a bale. Every so often a swallow cuts it in two.',[24,59,21],[74,57,16]],
['A winter visit','We came by Silent Valley. The hawthorns had lost their leaves. We could see the Barn from a place where we’d never seen it before.',[53,40,24],[23,60,6],[74,63,'hawthorn']],
['The empty Barn','I walked straight across the floor to where we used to sit. It took about four seconds.',[23,59,23],[53,46,'measure']],
['Another January','New hay, right out to the posts. We both went straight to the old entrance. There was a bale across it.',[51,54,'bales'],[23,63,15],[75,30,'plan']],
['The bit of blue','Steven put a finger through the loop. It was still just where we’d left it.',[48,47,'thread'],[24,61,25],[76,61,22]]
];
scene.splice(15,1,...barnScenes);
for(let i=16;i<=26;i++)pos[i]=i===23?[901,738]:[788,480];
Object.assign(titles,{photo:'The old photograph',listen:'Keep still',gap:'Look underneath',knot:'The post',winter:'Come back in winter',measure:'Count the bays',plan:'The winter sketch',bales:'Draw the new stack',thread:'The loop',hawthorn:'The winter photograph',jan:'Return in January'});
finds.bales=['The place we made','The hay went out, a few bales at a time, and with it went our passages and the little room. For several years we came back and made them again.'];
finds.water[1]='We follow the bed back from Esgaroth to the Mangaroa. Sometimes there was water in it. On the winter visit in the photograph it was quite dry.';
function barnLinks(i,L){
 if(i===19&&s.gap)L.push([68,32,20]);
 if(i===22&&s.loop)L.push([49,46,'winter']);
 if(i===24&&s.measured)L.push([73,30,'jan']);
 if(i===25&&s.opened)L.push([69,40,26]);
 if(i===15&&s.loop)L.push([48,24,23]);
 if(i===15&&s.measured)L.push([71,35,25]);
}
function pageBarn(k){
 const note=(t,p,more='')=>openPage('The Barn', '<h2>'+t+'</h2><p>'+p+'</p>'+more);
 if(k==='photo'||k==='hawthorn')return note(k==='photo'?'The Barn':'Silent Valley',k==='photo'?'Look just below the long shelf of hay. We rearranged those bales over several summers.':'We found the Dry River dry even in winter. Look how little sky there is between the branches.','<img src="'+pics[k==='photo'?32:33]+'">');
 if(k==='listen'){for(let j=0;j<3;j++)tone(94+j,j*.26,.35,.055,'sine',master,87+j);return note('Overhead','There’s the twittering again. It carries quite clearly through the hay. Later on, lying in the dark, we could tell which end of the Barn we were under.')}
 if(k==='gap'){s.gap=true;save();return note('Down at ground level','A stem of grass is moving. The air is coming out of the stack. Farther in, where the light gives out, the floor is rubbed smooth.',btn('Look along the passage','go(20)'))}
 if(k==='knot'){s.loop=true;save();return note('A piece of baling twine','We tied a bit of blue twine to the upright. We wanted to know whether we’d come to the same place next year.','<p>From the gap in the hay we could still see the field.</p>'+btn('Look out','go(22)'))}
 if(k==='winter')return go(23);
 if(k==='jan')return go(25);
 if(k==='measure'){s.measured=true;save();return note('From the open side','We paced the width and divided it into five equal strips in the notebook. The blue loop came halfway across, against the back wall.',sketch()+btn('Come back when the hay is in','go(25)'))}
 if(k==='plan')return note('The winter sketch','The loop was at the back, halfway across. We drew the Barn from above, with the paddock at the foot of the page.',sketch());
 if(k==='bales')return boardBarn();
 if(k==='thread')return win('bales')
}
function sketch(){return '<svg viewBox="0 0 340 112"><path d="M20 84V22H320V84 M80 22V84M140 22V84M200 22V84M260 22V84" fill="none" stroke="#786339" stroke-dasharray="5 2"/><ellipse cx="170" cy="22" rx="7" ry="14" fill="none" stroke="#236d93" stroke-width="3"/><text x="170" y="102" text-anchor="middle" style="font:italic 15px Georgia;stroke:none">paddock</text></svg>'}
const initial=()=>[[0,2,0],[1,2,1],[3,2,1],[4,3,0],[2,4,1],[1,5,1]];
function boardBarn(){
 if(!s.tiles)s.tiles=initial();
 openPage('Another January • The field book','<h2>A way back in</h2><p>Slide the bales on the sketch until you can draw a straight line from the paddock to the blue loop. Click the end you want to move towards. Each click shifts a bale one square lengthways.</p><div id=stack></div><p id=report aria-live=polite></p>'+btn('Start the sketch again','s.tiles=initial();save();boardBarn()')+'<details><summary>A hint</summary>Make space at the left edge first. Then work across the upper row towards the right.</details><details><summary>All nine moves</summary>From the starting sketch, move the left upright down. Move both bales in the third row left, starting with the left one. Slide the right upright up three times. Slide the right bale in the third row back to the right. Move the fifth row right and the bottom row left.</details>');
 renderBarn()
}
function cells([x,y,h]){return [[x,y],[x+h,y+1-h]]}
function clearRun(){return !s.tiles.some(b=>cells(b).some(([x])=>x===2))}
function shiftBale(i,d){
 let [x,y,h]=s.tiles[i],b=[x+h*d,y+(1-h)*d,h];
 if(cells(b).some(([a,z])=>a<0||a>4||z<0||z>5||s.tiles.some((v,j)=>i!==j&&cells(v).some(([e,f])=>e===a&&f===z)))){$('report').textContent='That end is blocked.';return}
 s.tiles[i]=b;save();tone(48+i,0,.23,.042,'triangle');renderBarn()
}
function renderBarn(){
 let clear=clearRun(),m='<div style="max-width:340px;margin:auto;text-align:center;color:#28648b">◯ &nbsp; Blue loop<div style="position:relative;aspect-ratio:5/6;background:#e7dabc;border:2px solid #88724e">';
 for(let i=0;i<30;i++)m+='<div style="position:absolute;border:1px solid #bca98966;width:20%;height:16.6667%;left:'+20*(i%5)+'%;top:'+100/6*Math.floor(i/5)+'%;background:'+(i%5===2?'#9abdc8':'none')+'"></div>';
 s.tiles.forEach(([x,y,h],i)=>{m+='<div style="position:absolute;display:flex;flex-direction:'+(h?'row':'column')+';left:'+20*x+'%;top:'+100/6*y+'%;width:'+20*(1+h)+'%;height:'+100/6*(2-h)+'%;background:repeating-linear-gradient(15deg,#d9ad5f,#e6c07d 5px,#efcf91 7px);border:2px solid #826037;border-radius:9px">'+[-1,1].map(d=>'<button style="flex:1;margin:0;border:none;padding:0;font-size:24px;color:#493519" aria-label="Bale '+(i+1)+' '+(h?(d<0?'left':'right'):(d<0?'up':'down'))+'" onclick="shiftBale('+i+','+d+')">'+(h?(d<0?'←':'→'):(d<0?'↑':'↓'))+'</button>').join('')+'</div>'});
 $('stack').innerHTML=m+'</div>↑ Paddock</div>';if(clear){s.opened=true;save()}
 $('report').innerHTML=clear?btn('Follow the line to the back','go(26)'):''
}
function barnGuide(){openPage('The Barn • Hints','<h2>Three visits</h2>'+[
['The first summer','From Silent Valley take The Barn Road. At the gate go under the eaves. Look at the face of the stack, then underneath. Follow the passage to the recess. Examine the post and look out.'],
['Winter','At A patch of daylight choose Come back in winter. Walk to the empty Barn and count the bays. Return in January.'],
['The next summer','Draw the new stack. Clear the centre strip. There are hints below the sketch. Follow the line, then examine the loop to record your discovery.']
].map(([t,p])=>'<details><summary>'+t+'</summary><p>'+p+'</p></details>').join('')+'<p>The Barn Road lets you revisit later seasons once you’ve found them.</p>')}

// The Oaks — optional excursion. The Barn state and the original five discoveries are preserved.
const oaksPhoto=(name,alt='')=>'<img style="display:block;margin:12px auto;max-height:64vh;object-fit:contain" src="historical/oaks/'+name+'.webp" alt="'+alt+'">';
scene.push(
 ['The Old Gate','The latch is cold. Beyond it, the oaks stand in a line that seems to have nothing to do with the fence.',[65,48,28],[24,56,12],[49,66,'oldgate']],
 ['The Oaks','For a while we keep to the level ground under the oaks. Looking back, the hill closes over the little opening from which we came.',[49,41,29],[26,64,27],[74,53,'oaksline'],[18,31,13]],
 ['Oakmeadows','The wind has come down off the hills. From here the avenue is no longer a series of trees but a line across the valley.',[71,42,30],[23,60,28],[51,54,'meadowview'],[23,28,13]],
 ['Deeping Tree','The branches frame a whole country. The river silver in the last light; the fields already dark. We stay a little longer.',[23,64,29],[72,55,'deepingview'],[49,37,'ourmarks']]
);
pos.push([967,1132],[914,1140],[906,1184],null);
Object.assign(titles,{oldgate:'The old photograph',oaksline:'Look along the avenue',meadowview:'The open country',deepingview:'The view from Deeping Tree',ourmarks:'The two marks we left',runesSC:'A boxed carving',runesJA:'A second carving',runeBook:'Compare the notebook',bridgePhoto:'An older railway photograph',poolPhoto:'The winter pool',climiePhoto:'The hills beyond the Barn'});
function oaksLinks(i,L){
 if(i===12)L.push([72,33,27]);
 if(i===13)L.push([73,67,'bridgePhoto'],[48,25,28]);
 if(i===9)L.push([34,35,'runesSC'],[75,36,'runesJA']);
 if(i===6)L.push([24,61,'poolPhoto']);
 if(i===15)L.push([34,32,'climiePhoto']);
 if(i===1&&s.runeSC&&s.runeJA)L.push([40,68,'runeBook']);
}
function oaksNote(k){
 if(k==='oldgate')return openPage('The Old Gate','<p>The original gate, photographed in 1986. The wooden braces and the oaks beyond are the basis for this view.</p>'+oaksPhoto('gate','Old gate and oaks, 1986')+'<p>Looking through the gate, the old line and the trees become easier to distinguish from the fences.</p>');
 if(k==='oaksline')return openPage('The Oaks','<p>Look back towards the hill. A railway has to keep its direction through one property and the next. The line of trees is another way of noticing that continuity.</p>'+btn('Look from Oakmeadows','go(29)')+btn('Unfold Steven’s map','atlas()'));
 if(k==='meadowview')return openPage('Oakmeadows • July 1986',oaksPhoto('meadows','Oakmeadows, a photograph from July 1986')+'<p>Some of the finest details in Steven’s map are not buildings at all: a single tree, the outline of a hedge, the edge of a paddock.</p>');
 if(k==='deepingview')return openPage('Deeping Tree • July 1986',oaksPhoto('deeping','View from Deeping Tree, river at right')+'<p>Without the hills there would be no valley. Without its names it would be a different place to us.</p>');
 if(k==='bridgePhoto')return openPage('An older railway photograph',oaksPhoto('bridge','Two steam locomotives crossing a timber bridge')+'<p>Two engines cross a stream. The photograph is provisionally identified as possibly the bridge over Cooley’s Stream in the 1950s. The location still needs confirmation; it is not evidence of an exact alignment on its own.</p>');
 if(k==='poolPhoto')return openPage('Silent Valley • 1986',oaksPhoto('silent','Small dark pool in the bare hawthorns')+'<p>A little water still holds the branches in reflection. The watercourse did not always carry the same amount of water.</p>');
 if(k==='climiePhoto')return openPage('The Barn and Mt Climie • May 1991',oaksPhoto('climie','Barn, cattle and hills beyond')+'<p>The Barn was a very particular building in a much larger landscape.</p>');
 if(k==='runesSC'||k==='runesJA'){
   let sc=k==='runesSC';s[sc?'runeSC':'runeJA']=true;save();
   return openPage('Under the hill • A closer look',oaksPhoto(sc?'sc':'ja','Original photograph of the carved mark, July 1986')+'<p>'+(sc?'Two figures inside a square. Beside them, a date: 82.':'Two strokes and two sloping branches. Someone has done this with more care than a passing scratch.')+'</p>'+btn('Compare with the notebook','runeBook()'));
 }
 if(k==='runeBook'||k==='ourmarks')return runeBook();
}
function runeBook(){
 if(s.markDiscovery)return markReveal();
 if(!s.runeSC||!s.runeJA)return openPage('Two marks','<p>The drawings beside the Brick Cave entry look remarkably like something cut into stone. The two marks need to be examined before comparing them with the book.</p>'+btn('Read the original page','scan(18)')+btn('Go to the Brick Cave','go(9)'));
 s.runeMatches=s.runeMatches||[];
 const sc=!s.runeMatches.includes('sc');
 if(s.runeMatches.length===2){s.markDiscovery=true;save();go(s.at,false);chime();return markReveal()}
 openPage('Two marks • The notebook','<p>Match the shape carved in the stone to one of the two marks drawn in the margin of the original notebook.</p>'+oaksPhoto(sc?'sc':'ja','Carved mark')+'<div style="display:flex;gap:16px;justify-content:center">'+['ja','sc'].map(m=>'<button style="border:1px solid #a99c7e;background:#f0ebdc;padding:12px;width:42%;max-width:170px" onclick="matchRune(\''+m+'\')"><img style="width:100%;height:100px;object-fit:contain" src="historical/oaks/margin-'+m+'.webp" alt="Notebook symbol '+(m==='ja'?'one':'two')+'"></button>').join('')+'</div><p id="runeFeedback" aria-live="polite"></p><small>'+s.runeMatches.length+' of 2 marks matched</small>'+btn('Read the notebook page','scan(18)'));
}
function matchRune(m){
 const expected=s.runeMatches.includes('sc')?'ja':'sc';
 if(m!==expected){$('runeFeedback').textContent='Look at the outline and the direction of the strokes. Try the other mark.';return}
 if(!s.runeMatches.includes(m))s.runeMatches.push(m);
 save();runeBook();
}
function markReveal(){
 openPage('Field book • A mark of our own','<h2>1982</h2><p>The marks are not railway engineers’ marks. They are S.C. and J.A. John and Steven carved them in 1982 with chisels made in fourth-form metalwork. The photographs were taken in July 1986.</p><p>The notebook describes these as the runes of the Foresters, in the Brick Cave. They belong to another history alongside that of the mill and railway: the history of the two boys who walked here.</p><div style="display:flex;gap:10px;align-items:center">'+['sc','ja'].map(x=>'<img style="width:48%;max-height:260px;object-fit:contain" src="historical/oaks/'+x+'.webp" alt="'+x.toUpperCase()+' carving">').join('')+'</div>'+btn('Read the original page','scan(18)')+btn('Return to the landscape','panel.close()'));
}
