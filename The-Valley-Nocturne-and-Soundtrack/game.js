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
  "images/oaks/deeping-tree.webp",
  "images/echoes/railway-approach.webp",
  "images/echoes/mangaroa-crossing.webp",
  "images/echoes/smaller-bridge.webp",
  "images/echoes/snow.webp",
  "images/shadow/shadowhaven.webp",
  "images/shadow/oaks-summer.webp",
  "images/shadow/grotto-piles.webp",
  "images/shadow/river-intake.webp",
  "images/nocturne/dusk.webp",
  "images/nocturne/roof.webp",
  "images/nocturne/moonhaven.webp",
  "images/nocturne/glowworms.webp"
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
$('cap').innerHTML='<h2>'+name+'</h2><p>'+line+'</p>';spots.innerHTML='';barnLinks(i,links);oaksLinks(i,links);railLinks(i,links);shadowLinks(i,links);nocturneLinks(i,links);if(s.done.length===5&&i!==11)links.push([50,14,11]);
for(let [x,y,t] of links){let b=document.createElement('button'),move=typeof t==='number',label=move?scene[t][0]:titles[t];b.className='spot '+(move?'':'inspect');b.style.cssText='left:'+x+'%;top:'+y+'%';b.innerHTML=(move?'↑':'◇')+'<span>'+label+'</span>';b.ariaLabel=label;b.onclick=()=>move?go(t):act(t);spots.append(b)}
$('back').disabled=!s.trail.length;$('count').textContent=s.done.length===5?'The way home is open':s.done.length+' of 5 discoveries';$('sky').innerHTML=Array.from({length:[10,42].includes(i)?58:i>=39?0:15},()=>'<i class=fire style="left:'+Math.random()*100+'%;top:'+Math.random()*([10,42].includes(i)?38:70)+'%;animation-delay:-'+Math.random()*9+'s;'+([10,42].includes(i)?'background:#68ffff;box-shadow:0 0 9px cyan':'')+'"></i>').join('');ambience();syncCue(i);if(i===11)ghostWhistle();if(i===39||i===40)ploverCalls();if(i===32||i===33)railSound()}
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
mill:['The earlier tunnel','The first thing to go through this hill was water. The little tunnel brought water from the Mangaroa to drive the wheel of Cruickshank’s sawmill. The survey drawings show its relationship to the later railway. In the 2010s David located the Mangaroa opening beneath scrub; its direct line leads to the Brick Cave beneath the rail tunnel.'],
lady:['The south opening','A fold of stone supplies one shoulder. Light from the far end supplies the other. We move our heads and she goes. We move them back. There she is again. In the book she stays the Grey Lady.']
};
function book(){openPage('S.C. & J.A. • Field book','<h2>Foresters of the Vale</h2><p>Click an arrow to walk. A gold diamond lets you look closer. “Show names” labels the paths. Use the map to go back to places you’ve seen.</p>'+btn('Hints for the Barn','barnGuide()')+btn('Night expedition','travel(39)')+btn('Original star chart',"nocturneAct('starChart')")+btn('Nocturne',"nocturneAct('nocturnePoem')")+btn('Original journals',"nocturneAct('nightJournal')")+(s.nightComplete?'<p><i>Night expedition — five stars and sky markers identified.</i></p>':'')+btn('The two marks','runeBook()')+btn('The old railway tracing','railSurvey()')+btn('The water beneath the railway','waterTunnelPuzzle()')+(s.waterConfirmed?'<p><i>Two tunnels, one hill — David’s later finding.</i></p>':'')+btn('The two Foresters',"shadowAct('boysImage')")+btn('1993 unfinished map',"shadowAct('unfinishedMap')")+(s.railEcho?'<p><i>The railway in operation — reconstructed from the mapped line and photographs.</i></p>':'')+(s.markDiscovery?'<p><i>1982 — A mark of our own. Both initials recognised.</i></p>':'')+btn('Place names','scan(17)')+btn('Brick Cave','scan(18)')+btn('Watercolour','scan(19)')+'<hr>'+Object.keys(finds).map((k,i)=>s.done.includes(k)?'<h3>'+finds[k][0]+'</h3><p>'+finds[k][1]+'</p>':'<p><i>'+['Where do the Grotto piles point? Try the Bridge Stones beyond the Ripples.','Where would water run in winter? Follow Silent Valley to Esgaroth.','What kept the ditch so level? Take the side track from Upper Hutt to the Brick Cave.','What did the Foresters see at twilight? Stand inside the Brick Cave.','What remained when the hay went out? Take the Barn Road from Silent Valley.'][i]+'</i></p>').join('')+(s.done.length===5?btn('Walk home','travel(11)'):'')+'<hr><small>About this walk</small><p>John recalls the influence of the 1978 animated Watership Down, early episodes of the 1981 Brideshead Revisited, and Tolkien: pastoral landscapes, friendship, private rituals, invented geography and playful names. The Valley is the Foresters’ own world and sometimes an affectionate parody of those influences. The narration is imagined from John’s recollections. The Nocturne expedition, roof view and Moonhaven scenes are artistic reconstructions; the star-spotting activity follows John’s original chart, and the bird calls are synthesised. Several excursions are folded into one. The paintings, puzzles and optical effect are interpretations. The working railway views are imagined paintings based on photographs; the small railway bridge location and exact historical camera positions are not confirmed. The contour map tracing is approximate. The direct water-tunnel route is treated as established on John’s account of David’s later discovery; the artistic view of the intake and the schematic section are not a surveyed location or construction drawing. Shadowhaven is reached by an imagined connection; its original photograph and painting are preserved separately. The Oaks and Deeping Tree excursions are based on the photographs from 1986; the connections between viewpoints are imagined, and the precise map position of Deeping Tree has not been confirmed. The original notebook pages and Steven’s revised map are reproduced here. Map dots are approximate. John and Steven made passages and a recess behind the hay bales over several years. The blue twine, the three visits, the layout of the stack and the words spoken here are imagined.</p><p>Historical notes · <a target=_blank href="https://natlib.govt.nz/records/22609322">National Library</a> · <a target=_blank href="https://paperspast.natlib.govt.nz/newspapers/UHWR19370618.2.12">Upper Hutt Weekly Review, 1937</a></p>')}
function win(k){if(!s.done.includes(k)){s.done.push(k);save();go(s.at,false);chime()}openPage('Field book • '+s.done.length+' / 5','<small>'+scene[s.at][0]+'</small><h2>'+finds[k][0]+'</h2><p>'+finds[k][1]+'</p>'+(s.done.length===5?btn('Walk home in the dusk','go(11)'):btn('Read the field book','book()'))+btn('Look again','act(\''+k+'\',true)'))}
let route=[],target=[],which='';
function act(k,replay=false){
if(["plovers","starPuzzle","starChart","nocturnePoem","moonArchive","nightGlow","nightJournal"].includes(k))return nocturneAct(k);
if(['shadowPair','shadowQuiet','oakPainting','oakPhoto','pileArchive','routeSketch','unfinishedMap','boysImage','ghostWhistle','laterIntake','davidFinding','waterTunnel','brickEvidence'].includes(k))return shadowAct(k);
if(['portalEvidence','trestleEvidence','surveyRail','portalArchive','trestleArchive','snowArchive','steamEcho','winterSilence'].includes(k))return railAct(k);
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
playing=!playing;ac.resume();master.gain.setTargetAtTime(playing?.62:0,ac.currentTime,.07);$('snd').textContent=playing?'Sound on':'Sound off';cueSoundToggle();if(playing){music();if(s.at===11)ghostWhistle();if(s.at===39||s.at===40)ploverCalls()}}
function tone(m,delay,len,v,type='sine',out=score,end=m){if(!ac||!out)return;let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;o.type=type;let f=n=>440*2**((n-69)/12);o.frequency.value=f(m);o.frequency.exponentialRampToValueAtTime(f(end),t+len);g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.48,len*.15));g.gain.exponentialRampToValueAtTime(.00001,t+len);o.connect(g);g.connect(out);o.start(t);o.stop(t+len+.1)}
function chime(){[62,69,76,78].forEach((m,j)=>tone(m,.45*j,4,.09))}
function ambience(){if(!ac||!filter)return;let i=s.at,wet=[4,7,8,9,10,12,37,38].includes(i);filter.frequency.setTargetAtTime(wet?2400:i===1?270:[20,21,26].includes(i)?190:i===23?1420:800,ac.currentTime,.6);wind.gain.setTargetAtTime(wet?.105:i===23?.098:.064,ac.currentTime,.6);}
function music(){if(!playing)return;musicGain();if(s.at===39||s.at===42||s.at===40&&Date.now()-roofEntered<18000)return;
if(s.at>=39){let f=beat++%24;if(f%6===0){tone(45+(f>=12?5:0),0,8,.045,'triangle');tone(62,1,6,.025);tone(69,2,5,.016)}return}
if(s.at>=15){
 let f=beat++%32,inside=[17,18,19,20,21,24,25,26].includes(s.at),winter=[23,24,34].includes(s.at);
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
function options(){openPage('Options','<h2>The walk</h2><p>Progress is saved in this browser when local storage is available.</p>'+btn('Start again','restart()')+btn('Full screen','full()')+'<hr>'+cueSettings())}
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

// Echoes of the railway — additional optional research, without altering the original discoveries.
scene.push(
 ['The railway approach • an imagined past','Rails shine in the morning light. A man raises his arm. The little arch that we knew is no longer abandoned.',[30,58,0],[65,50,'portalArchive'],[76,32,32]],
 ['The Mangaroa crossing • an imagined past','The timber deck takes the weight of the engine. The sound seems to come from the river itself.',[24,60,4],[53,36,'steamEcho'],[76,51,'trestleArchive'],[24,28,31],[78,28,33]],
 ['A smaller bridge • an imagined past','Two engines, a short span and a shingle bed. The photograph might be Cooley’s Stream. It may not be.',[22,60,13],[72,52,'bridgePhoto'],[49,35,'steamEcho'],[24,27,32]],
 ['Snow on the ranges','The high country is white. The valley floor remains green. From here the passing of the seasons seems more apparent than the passing of the years.',[24,60,30],[72,53,'snowArchive'],[52,26,'winterSilence']]
);
pos.push(null,null,null,null);
Object.assign(titles,{portalEvidence:'Inspect the old railway photograph',trestleEvidence:'Inspect a photograph of the trestle',surveyRail:'Overlay the railway tracing',portalArchive:'The original photograph',trestleArchive:'The original photograph',snowArchive:'Snow in the Valley',steamEcho:'Listen to the engines',winterSilence:'Stay a little longer',railReturn:'The line in operation'});
function railLinks(i,L){
 if(i===0)L.push([53,31,'portalEvidence']);
 if(i===2)L.push([27,34,'portalEvidence']);
 if(i===4)L.push([45,29,'trestleEvidence']);
 if(i===3)L.push([68,68,'surveyRail']);
 if(i===13)L.push([48,73,'surveyRail']);
 if(i===30)L.push([72,29,34]);
 if(s.railEcho){
  if(i===0||i===2)L.push([71,39,31]);
  if(i===4)L.push([59,66,32]);
  if(i===13)L.push([62,28,33]);
 }
}
const railPic=(n,alt)=>'<img src="historical/railway/'+n+'.webp" alt="'+alt+'" style="object-fit:contain;max-height:65vh;margin:12px auto">';
function railAct(k){
 if(k==='portalEvidence')return railwayPhoto('portal');
 if(k==='trestleEvidence')return railwayPhoto('trestle');
 if(k==='surveyRail')return railSurvey();
 if(k==='portalArchive')return openPage('Cruickshank’s Tunnel • early 1900s',railPic('portal','Arch, railway track and man standing on the approach')+'<p>Original photograph supplied by John. The working rails, the arch and the approach make the relationship of tunnel to railway unmistakable. The side from which this photograph was taken is not established here.</p>');
 if(k==='trestleArchive')return openPage('The train out of the tunnel',railPic('trestle','Steam locomotive and wagons on a high timber trestle')+'<p>Original photograph supplied by John. The old bridge carries the rails over the river rather than down into it.</p>');
 if(k==='snowArchive')return openPage('Snow in the Valley',railPic('snow','Green valley floor and white mountain ridges')+'<p>A photograph supplied by John. The winter viewpoint in the game is an imagined excursion, not an identified camera location.</p>');
 if(k==='steamEcho'){railSound();return openPage('Listen','<p>Steam, the slow beat of wheels, then the sound dispersing into the hills.</p><p><i>An original sound reconstruction, not an archival recording.</i></p>'+btn('Listen again','railSound()'))}
 if(k==='winterSilence'){return openPage('Winter','<p>Nothing to solve here. Nothing to count. Only the hills, which look quite different today.</p>'+btn('Look out again','panel.close()'))}
}
const railEvidence={
 portal:{title:'The arch in the early photograph',prompt:'Put a mark in your notebook where the rails disappear into the hill. Click the dark arch in the photograph.',x:38.3,y:34.5,rx:4.8,ry:5.6,alt:'Early photograph of the railway approach and tunnel portal.',note:'The railway penetrated the hill on the level of the rails and at the position of the masonry arch.'},
 trestle:{title:'The timber bridge',prompt:'Find the supports that carried the railway high above the river. Click the row of timber legs below the track.',x:40,y:76,rx:25,ry:13,alt:'Steam train crossing a long timber trestle.',note:'The bridge supports placed the track above the river; the railway line could continue across the valley.'}
};
function railwayPhoto(k){
 let d=railEvidence[k];s.railObservations=s.railObservations||{};
 openPage(d.title,'<p>'+d.prompt+'</p><div style="position:relative"><img id="evidenceImage" src="historical/railway/'+k+'.webp" alt="'+d.alt+'" style="width:100%;cursor:crosshair;display:block" onclick="railPhotoClick(event,\''+k+'\')">'+(s.railObservations[k]?'<span style="position:absolute;left:'+d.x+'%;top:'+d.y+'%;transform:translate(-50%,-50%);border:3px solid #ffd987;border-radius:100%;width:32px;height:32px;pointer-events:none"></span>':'')+'</div><p id="railFeedback" aria-live="polite">'+(s.railObservations[k]?d.note:'')+'</p>'+btn('Keyboard / alternative inspection','railPhotoOptions(\''+k+'\')')+btn('Open the contour drawing','railSurvey()'),true)
}
function railPhotoOptions(k){
 const opts=k==='portal'?['The masonry arch','The telegraph pole','The hillside above the portal']:['The locomotive boiler','The long row of timber supports','The riverbank beyond'];
 openPage('Make an observation','<p>'+railEvidence[k].prompt+'</p>'+railPic(k,railEvidence[k].alt)+opts.map((t,i)=>btn(t,'railChoose(\''+k+'\','+i+')')).join('')+'<p id="railFeedback" aria-live="polite"></p>')
}
function railChoose(k,i){if(i===(k==='portal'?0:1))railRecord(k);else $('railFeedback').textContent='Look again for the physical feature that locates or supports the railway.'}
function railPhotoClick(e,k){
 let b=e.currentTarget.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*100,y=(e.clientY-b.top)/b.height*100,d=railEvidence[k];
 if(Math.abs(x-d.x)<d.rx&&Math.abs(y-d.y)<d.ry)railRecord(k);else $('railFeedback').textContent='That is interesting, but it does not locate the feature described. Look again.';
}
function railRecord(k){s.railObservations=s.railObservations||{};s.railObservations[k]=true;save();railwayPhoto(k)}
const oldRailPath='M 0 370 Q 40 373 80 418 Q 119 463 153 460 Q 204 457 214 427 Q 220 405 225 377 Q 230 345 265 346 Q 305 348 324 350 Q 351 351 383 330 Q 416 309 460 319 L 550 330 L 800 365 Q 849 378 884 344 L 998 286';
// Coordinates are an approximate tracing of the supplied contour map, not engineering survey data.
let railOverlay={x:-35,y:32,a:6};
function railSurvey(){
 let obs=s.railObservations||{};
 if(s.railEcho)return railReveal();
 if(!obs.portal||!obs.trestle)return openPage('The contour drawing','<p>The map is a record of lines. Before tracing one, find where the track enters the hill and what carries it across the river.</p><p>'+ (obs.portal?'✓ Arch recorded':'Arch not yet recorded')+'<br>'+(obs.trestle?'✓ Bridge supports recorded':'Bridge supports not yet recorded')+'</p>'+btn('Look at the tunnel approach','go(0)')+btn('Walk to the Grotto','go(4)'));
 railOverlay={x:-35,y:32,a:6};
 openPage('Lay the tracing over the contour drawing','<p>The two physical observations give us a line that crosses the hill and then the river. Move and rotate the copper-coloured tracing until it follows the old black railway line, not the grey modern line or the dotted tramway hypothesis.</p><svg viewBox="0 0 998 753" style="width:100%;max-height:59vh;background:#eee4d0"><image href="historical/railway/contours.webp" width="998" height="753"/><g id="railTrace"><path d="'+oldRailPath+'" fill="none" stroke="#eecb80" stroke-width="14" opacity=".85"/><path d="'+oldRailPath+'" fill="none" stroke="#a66026" stroke-width="3" stroke-dasharray="9 5"/><circle cx="460" cy="318" r="12" fill="none" stroke="#8b4c18" stroke-width="3"/><circle cx="588" cy="335" r="12" fill="none" stroke="#8b4c18" stroke-width="3"/></g></svg><div style="display:grid;grid-template-columns:auto minmax(130px,1fr);gap:7px 14px;align-items:center"><label for="railX">Slide sideways</label><input id="railX" type="range" min="-65" max="65" value="-35" step="1" oninput="railMove(\'x\',this.value)"><label for="railY">Slide up/down</label><input id="railY" type="range" min="-60" max="60" value="32" step="1" oninput="railMove(\'y\',this.value)"><label for="railA">Rotate tracing</label><input id="railA" type="range" min="-12" max="12" step=".5" value="6" oninput="railMove(\'a\',this.value)"></div>'+btn('Commit the tracing','railCheck()')+'<p id="railFeedback" aria-live="polite"></p><details><summary>If you are stuck</summary><p>Bring the circle at the west mouth onto the left end of the heavy tunnel symbol. Bring the other circle onto the crossing of the river just beyond the dam. The curving route on the Upper Hutt side should overlap too.</p></details>',true);
 railMove('x',railOverlay.x)
}
function railMove(key,v){railOverlay[key]=Number(v);$('railTrace').setAttribute('transform','translate('+railOverlay.x+' '+railOverlay.y+') rotate('+railOverlay.a+' 460 318)');$('railFeedback').textContent=''}
function railCheck(){
 if(!s.railObservations?.portal||!s.railObservations?.trestle)return railSurvey();
 if(Math.abs(railOverlay.x)<=7&&Math.abs(railOverlay.y)<=7&&Math.abs(railOverlay.a)<=1){s.railEcho=true;save();go(s.at,false);chime();return railReveal()}
 $('railFeedback').textContent='The line is not quite registered. Look at the tunnel, the crossing of the river and the curved approach together.'
}
function railReveal(){
 openPage('Field book • The line that was there','<h2>The railway in operation</h2><p>Now the dark arch, the piles and the line beside the Oaks belong to the same historical landscape. Steven’s contour drawing labels the old incline route 1876–1955. The grey line represents the route from 1955 onwards.</p><p>The drawing records hypotheses for the tramway, water tunnel and proposed capstan. John’s account of David’s later riverbank discovery establishes the direct water-tunnel route for this game. The earlier tramway route and capstan remain open questions.</p>'+railPic('contours','Contour map with old and new railway alignments and proposed tramway')+'<p>In these imagined views the railway is briefly restored. The separate source photographs remain available.</p>'+btn('The railway approach','go(31)')+btn('The Mangaroa crossing','go(32)')+btn('The possible smaller bridge','go(33)'))
}
function railSound(){
 if(!ac||!playing)return;
 for(let j=0;j<19;j++){let fade=Math.sin(Math.PI*(j+1)/20),t=.12+j*.3; tone(38,t,.2,.045*fade,'triangle',master,27);tone(58,t+.06,.19,.019*fade,'triangle',master,43)}
 tone(77,.25,2.8,.033,'sine',master,74);tone(84,.25,2.6,.012,'sine',master,81)
}

// Shadowhaven and the Water Beneath the Railway — a personal archive and a later investigation.
scene.push(
 ['Shadowhaven','A roof of woven branches. Stones in the leaf litter. The sunlight beyond seems more luminous from inside the shade.',[22,58,36],[48,49,'shadowPair'],[74,33,'shadowQuiet']],
 ['The Oaks in summer','The old tree casts a shadow across the grass. One great branch reaches almost horizontally over the clearing.',[25,58,28],[64,43,35],[44,65,'oakPainting'],[80,35,'oakPhoto']],
 ['The Grotto • at the water’s edge','The ends of the old piles scarcely clear the water. It is much smaller and quieter at this level than it looks from the opposite bank.',[22,58,4],[48,49,'pileArchive'],[76,43,'routeSketch']],
 ['The hidden opening • later investigation','Years later, the scrub on the riverbank yielded an answer. The small opening was part of a history that preceded the railway.',[22,58,2],[52,52,'davidFinding'],[76,37,'waterTunnel']]
);
pos.push(null,[914,1140],[1022,1171],null);
Object.assign(titles,{shadowPair:'Compare the photograph and painting',shadowQuiet:'Sit among the stones',oakPainting:'John’s journal and Steven’s painting',oakPhoto:'The Oaks in 1985',pileArchive:'The old bridge remains',routeSketch:'Steven’s illustrated walk',davidFinding:'David’s discovery',waterTunnel:'The water beneath the railway',brickEvidence:'Examine the surveyor’s drawing',laterIntake:'The later discovery',unfinishedMap:'The unfinished 1993 map',boysImage:'The two Foresters',ghostWhistle:'Listen to the distant whistle'});
function shadowLinks(i,L){
 if(i===28)L.push([49,65,36]);
 if(i===4)L.push([36,68,37]);
 if(i===2)L.push([82,32,'laterIntake']);
 if(i===9)L.push([55,24,'brickEvidence']);
 if(i===8)L.push([70,26,'waterTunnel']);
 if(i===14)L.push([48,28,'unfinishedMap']);
 if(i===11)L.push([66,37,'ghostWhistle']);
}
function archiveImage(n,alt){return '<img loading="lazy" src="historical/shadow/'+n+'.webp" alt="'+alt+'" style="display:block;width:100%;height:auto;max-height:67vh;object-fit:contain;margin:10px auto">'}
function shadowAct(k){
 if(k==='shadowPair')return openPage('Shadowhaven • a place and its painting','<h2>Shadowhaven</h2><p>The photograph John took in 1985 was the source of Steven’s watercolour. The sheltering arch of branches, the light beyond and the stones are visible in both.</p><div style="display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))"><div><small>Photograph • 1985</small>'+archiveImage('shadowhaven','Original Shadowhaven photo')+'</div><div><small>Steven’s original watercolour</small>'+archiveImage('shadow-painting','Steven’s watercolour of Shadowhaven')+'</div></div>'+btn('Return to the shelter','panel.close()'),true);
 if(k==='shadowQuiet')return openPage('Shadowhaven','<p>Here the two boys had made a place for themselves in the landscape. We can simply sit a while and look into the light.</p>'+btn('Sit quietly','panel.close()'));
 if(k==='oakPainting')return openPage('The Oaks • 26 August 1984','<p>Steven’s watercolour and John’s journal entry belong together: the long springy branch, his play, the afternoon sun and the other boy sitting beneath the tree.</p>'+archiveImage('oak-painting','Watercolour of John and Steven under the oak, with original journal extract')+'<small>Watercolour supplied by John, captioned from his 1984 journal.</small>');
 if(k==='oakPhoto')return openPage('The Oaks • 1985',archiveImage('oaks','Original photograph of the oaks, 1985')+'<p>It is the spread of the branches and the pattern of shade that we remember, as much as the trees themselves.</p>');
 if(k==='pileArchive')return openPage('Remains of the railway',archiveImage('bridge-piles','Original photograph of stumps in water')+archiveImage('bridge-remains','Original photograph of surviving bridge timbers')+'<p>These are the traces supplied by John. They are not a reconstruction of the intact bridge; they help explain why the ruins mattered to the two explorers.</p>'+btn('Look at the railway in operation','railSurvey()'));
 if(k==='routeSketch')return openPage('An illustrated walk through the Valley',archiveImage('route-sketch','Watercolour route sketch labelled Grotto, Sevenoaks, Oakmeadows and Steam Line')+'<p>The sketch records the relationship between the riverbank, the Grotto, Riverwatch, Oakmeadows and the old Steam Line.</p>'+btn('Go towards the Oaks','go(28)')+btn('Unfold the 1988 map','atlas()'),true);
 if(k==='unfinishedMap')return openPage('Whitemans Valley • unfinished map, February 1993',archiveImage('map-1993','Unfinished 1993 watercolour map of Whitemans Valley')+'<p>Here are the individual paddocks again: Greenhollow, Greenbarrows, Pine Cathedral, Mirkwood, Barn Close and Burn Close. A different stage of the mapping project.</p>'+btn('Return to the 1988 map','atlas()'),true);
 if(k==='boysImage')return openPage('John and Steven','<p>An AI reimagining supplied by John of the two explorers approaching the railway tunnel, not an archival photograph.</p>'+archiveImage('boys','AI illustration of two boys entering the tunnel'));
 if(k==='ghostWhistle'){ghostWhistle(0.2);return openPage('The way home','<p>A long, faint whistle, almost lost in the wind. It seems to travel from beyond the hill. Then there is only the evening again.</p><small>An imagined echo, not a recording of an actual train.</small>'+btn('Listen again','ghostWhistle(.2)'))}
 if(k==='laterIntake')return openPage('A later chapter • the 2010s','<p>David, an older correspondent of Steven’s, found the Mangaroa opening under scrub on the riverbank. This later discovery joins the boys’ earlier exploration to the investigation continued in adulthood.</p>'+btn('Look at the imagined riverbank','go(38)'));
 if(k==='davidFinding'){s.waterEvidence=s.waterEvidence||{};s.waterEvidence.intake=true;save();return openPage('David’s discovery • 2010s','<p>According to John, David found the Mangaroa end of the original water tunnel concealed beneath scrub. It lay on the direct line to the Brick Cave, passing beneath the later railway tunnel.</p><p>We use that direct alignment as established in the game. The drawing below records the earlier stage of investigation, not a new precise survey.</p>'+archiveImage('david-map','March 2017 diagram with GPS observations and probable route')+btn('Study the two tunnels','waterTunnelPuzzle()'),true)}
 if(k==='brickEvidence'){s.waterEvidence=s.waterEvidence||{};s.waterEvidence.brick=true;save();return openPage('The earlier tunnel • survey evidence',archiveImage('water-plan','Survey drawing showing railway and water race tunnels')+archiveImage('water-section','Railway and water race engineering drawing')+'<p>Two separate passages occupy the same hillside. The smaller water tunnel predates the railway. The drawings record their relationship; look for the other end on the Mangaroa bank in the later investigation.</p>'+btn('Study the two tunnels','waterTunnelPuzzle()'),true)}
 if(k==='waterTunnel')return waterTunnelPuzzle()
}
let waterLayer={alignment:1,depth:0};
function waterTunnelPuzzle(){
 let e=s.waterEvidence||{};
 if(s.waterConfirmed)return waterTunnelReveal();
 if(!e.intake||!e.brick)return openPage('The water beneath the railway','<p>Two ends of the same structure. Find the evidence for each before reconstructing it.</p><p>'+(e.brick?'✓ Brick Cave and survey drawings':'Brick Cave and survey drawings not yet examined')+'<br>'+(e.intake?'✓ David’s riverbank discovery':'David’s riverbank discovery not yet examined')+'</p>'+btn('Brick Cave','go(9)')+btn('Later riverbank investigation','go(38)'));
 waterLayer={alignment:1,depth:0};
 openPage('The two tunnels','<p>Fit the earlier water tunnel between the two known openings. In plan it crosses the railway alignment; in section the two passages must pass at different levels. The diagram is schematic, not a survey.</p><h3>Plan • looking down</h3><svg viewBox="0 0 600 230" style="max-height:26vh;background:#eae2ce"><path d="M500 0 Q470 50 510 100 Q542 160 500 230" fill="none" stroke="#7ebad1" stroke-width="36"/><path d="M50 40 L555 150" stroke="#44433e" stroke-width="13" fill="none"/><path d="M50 40 L555 150" stroke="#ded9c4" stroke-width="3" stroke-dasharray="9 6" fill="none"/><path id="waterPlan" stroke="#167b9d" stroke-width="6" fill="none" stroke-dasharray="8 4"/><circle cx="105" cy="165" r="9" stroke="#284853" stroke-width="2" fill="#fff4cf"/><circle cx="500" cy="60" r="9" stroke="#284853" stroke-width="2" fill="#fff4cf"/><text x="105" y="192" text-anchor="middle" style="font-size:16px">Brick Cave</text><text x="485" y="40" text-anchor="end" style="font-size:16px">Mangaroa opening</text><text x="255" y="60" style="font-size:16px">Railway</text></svg><div style="display:flex;flex-wrap:wrap;gap:4px">'+btn('Straight alignment','waterSet(\'alignment\',0)')+btn('Follow the railway','waterSet(\'alignment\',1)')+btn('Bend away from the opening','waterSet(\'alignment\',2)')+'</div><h3>Section • at the crossing</h3><svg viewBox="0 0 600 180" style="max-height:19vh;background:#eae2ce"><path d="M0 35 L120 20 265 8 380 14 600 35 V180 H0Z" fill="#c8b799"/><path d="M260 86 V62 A40 40 0 0 1 340 62 V86Z" fill="#504c43" stroke="#76654c" stroke-width="5"/><path d="M266 85 H334" stroke="#b8ac90" stroke-width="4"/><g id="waterSection"><path d="M270 0 H330" stroke="#225d7c" stroke-width="12" stroke-linecap="round"/><path d="M270 0 H330" stroke="#85c4d3" stroke-width="3" stroke-dasharray="6 4"/></g><text x="355" y="70" style="font-size:16px">Rail tunnel</text><text x="355" y="138" style="font-size:16px">Lower level</text></svg><div style="display:flex;flex-wrap:wrap;gap:4px">'+btn('At railway level','waterSet(\'depth\',0)')+btn('Beneath the railway','waterSet(\'depth\',1)')+btn('Above the railway','waterSet(\'depth\',2)')+'</div>'+btn('Test the connection','waterTest()')+'<p id="waterStatus" aria-live="polite"></p>',true);
 waterSet('alignment',1)
}
function waterSet(k,v){waterLayer[k]=v;
 $('waterPlan').setAttribute('d',['M105 165 L500 60','M105 165 L160 64 L520 145','M105 165 Q260 216 500 200'][waterLayer.alignment]);
 $('waterSection').setAttribute('transform','translate(0 '+[70,132,22][waterLayer.depth]+')');
 $('waterStatus').textContent=''
}
function waterTest(){
 if(waterLayer.alignment!==0){$('waterStatus').textContent='The line must join both known mouths directly.';return}
 if(waterLayer.depth!==1){$('waterStatus').textContent='The survey drawings and the later observation place the earlier tunnel beneath the rail tunnel.';return}
 s.waterConfirmed=true;save();chime();waterTunnelReveal();
}
function waterTunnelReveal(){
 openPage('Field book • Two tunnels, one hill','<h2>Water came first</h2><p>David’s later finding corroborates the direct route from the Mangaroa opening to the Brick Cave beneath the railway tunnel. The water race brought water towards Cruickshank’s second mill.</p><svg viewBox="0 0 600 180" style="max-height:26vh;background:#e9e0ca"><path d="M25 110 L570 75" stroke="#a28a68" stroke-width="26" fill="none"/><path d="M570 75 L25 110" stroke="#478fac" stroke-width="12" fill="none"/><path d="M570 75 L25 110" stroke="#ddf0d7" stroke-width="4" fill="none" stroke-dasharray="12 15"><animate attributeName="stroke-dashoffset" from="0" to="-54" dur="1.8s" repeatCount="indefinite"/></path><path d="M300 60 V43 A24 24 0 0 1 348 43 V60Z" fill="#535248"/><text x="324" y="19" text-anchor="middle" style="font-size:16px">Later railway crosses above</text><text x="570" y="49" text-anchor="end" style="font-size:16px">Mangaroa</text><text x="25" y="151" style="font-size:16px">Brick Cave → mill race</text></svg><small>Illustrative section, not to scale</small><h3>Steven’s February 2016 reconstruction</h3>'+archiveImage('mill-map','Map of James Cruickshank’s second timber mill')+'<p>The original legend records the water-tunnel route as a speculation at that stage. In the game it is treated as established on John’s account of David’s discovery; the tramway routes and capstan position are still hypotheses.</p>'+btn('See the mill photograph','historicMill()')+btn('Return to the Brick Flow','go(8)'),true)
}
function historicMill(){openPage('James Cruickshank’s second mill • circa 1870',archiveImage('mill-photo','Archival photograph of the second sawmill, homestead and tramway')+'<p>Water power connected this site to the river on the other side of the hill. The archive description identifies the mill, homestead and tramway; the exact tramway alignment remains a later investigation.</p><small>Source details are retained in the photograph’s original archive panel.</small>')}
function ghostWhistle(delay=1.4){
 if(!ac||!playing)return;
 // A soft, breathy three-note steam chord, with increasingly distant reflections.
 for(let j=0;j<3;j++){let t=delay+j*.87,v=[.038,.014,.005][j];tone(68,t,3.3,v,'triangle',master,66.5);tone(73.1,t+.07,3.45,v*.62,'sine',master,71.8);tone(79.2,t+.12,2.9,v*.27,'sine',master,77.7)}
}

// Nocturne — an optional night expedition, separate from the five daylight discoveries.
scene.push(
 ['The Barn at dusk','The swallows have gone quiet. Across the paddocks the spur-winged plovers call as the light goes. We came here on night expeditions too.',[22,62,15],[46,27,40],[76,56,41],[78,29,'plovers']],
 ['On the Barn roof','We used to sit on the roof and watch the stars come out. The valley below slowly disappears into blue and grey.',[23,62,39],[52,28,'starPuzzle'],[78,35,'starChart'],[70,63,'nocturnePoem']],
 ['Moonhaven','A little sheltered corner of a field south of the Barn. The hedges close overhead. It was discovered on a night of full moon.',[22,55,39],[52,42,'moonArchive'],[76,60,'nocturnePoem']],
 ['The Tunnel by night','The roof of the tunnel has become another sky. Small blue-green lights in the dark. Beyond the hill lies the way home.',[22,60,1],[76,60,11],[52,29,'nightGlow']]
);
pos.push(null,null,null,null);
Object.assign(titles,{plovers:'Listen to the plovers',starPuzzle:'Find the stars',starChart:'John’s original star chart',nocturnePoem:'Read Nocturne',moonArchive:'The havens in the anthology',nightGlow:'A second sky',nightJournal:'The original journals'});
function nocturneLinks(i,L){
 if(i===15)L.push([82,67,39]);
 if(i===16)L.push([83,28,39]);
 if(i===39)L.push([48,70,42]);
 if(i===1)L.push([48,25,42]);
 if(i===11)L.push([79,27,42]);
}
function nightImage(n,alt){return '<a target="_blank" href="historical/nocturne/'+n+'.webp"><img loading="lazy" src="historical/nocturne/'+n+'.webp" alt="'+alt+'" style="display:block;width:100%;height:auto;max-height:72vh;object-fit:contain;margin:10px auto"></a>'}
function nocturneAct(k){
 if(k==='plovers'){ploverCalls(.1);return openPage('The cries at dusk','<p>From the Barn, as dusk fell, the calls of spur-winged plovers carried over the valley.</p><p><small>An original synthesised impression rather than a recording of the birds. Turn on Sound if it is muted.</small></p>'+btn('Hear the calls again','ploverCalls(.1)'))}
 if(k==='starChart')return openPage('Elementary star spotting • J.A.','<p>The original hand-drawn chart. The red dots are stars and the blue mark identifies the south celestial pole. Click the scan to read it at full size.</p>'+nightImage('star-chart','John’s hand-drawn Elementary Star Spotting chart')+btn('Identify the stars','nightPuzzle()'),true)
 if(k==='starPuzzle')return nightPuzzle()
 if(k==='nocturnePoem')return openPage('Nocturne • S. Chapman • 12 July 1983','<p>Inspired by the night expeditions. Read Steven’s original handwritten poem in the Whitemans Valley anthology, beginning on page 22 and concluding at the top of page 23.</p>'+nightImage('nocturne-1','Anthology p. 22: opening of Nocturne')+nightImage('nocturne-2','Anthology p. 23: conclusion of Nocturne, above Arcadia')+btn('Explore the original journals',"nocturneAct('nightJournal')"),true)
 if(k==='moonArchive')return openPage('The Whitemans Valley Anthology • The Havens','<p>Moonhaven is described in the final part of this page. The original anthology records the meaning of a haven and the places the Foresters made their own.</p>'+nightImage('havens','Anthology p. 11, The Havens'),true)
 if(k==='nightGlow')return openPage('A second sky','<p>Glow-worms in the railway tunnel and the underground drain are recorded in the anthology. The little lights recall the stars we had been watching.</p>'+btn('Read Steven’s Nocturne',"nocturneAct('nocturnePoem')")+btn('The way home','go(11)'))
 if(k==='nightJournal')return openPage('John’s original journals','<p>Five notebook scans supplied by John, preserved in the order of the source files. Select any image for a larger view.</p>'+[...'abcde'].map(c=>'<h3>JAWV1982'+c.toUpperCase()+'</h3>'+nightImage('journal-'+c,'Original notebook scan '+c.toUpperCase())).join(''),true)
}
const nightTargets=[['Crux (the Southern Cross)',1140,210],['Canopus',803,930],['Sirius',977,1510],['Orion',653,1740],['The south celestial pole',741,307]];
function nightPuzzle(msg=''){
 let solved=s.nightStars||[],next=nightTargets.findIndex((_,i)=>!solved.includes(i));
 let points=[[600,272],[650,330],[808,265],[741,307],[1077,218],[1142,138],[1210,156],[1183,232],[1130,229],[400,672],[803,930],[977,1510],[539,1642],[692,1616],[608,1744],[633,1734],[662,1727],[610,1864],[762,1861],[1253,1762],[335,2020]];
 // Retain the layout of John’s chart, not a calculated view for a particular date.
 let dot=points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="9" fill="#f4eac9"/>').join('');
 let cross='<path d="M1142 138L1183 232 M1077 218L1210 156 M539 1642L692 1616L762 1861L610 1864Z M608 1744L662 1727" fill="none" stroke="#7e929e" stroke-width="4"/><path d="M721 307H761 M741 284V330" stroke="#90cbe5" stroke-width="5"/>';
 let pins=nightTargets.map(([name,x,y],i)=>'<g tabindex="0" role="button" aria-label="Marker '+(i+1)+'" onclick="nightPick('+i+')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();nightPick('+i+')}" style="cursor:pointer"><circle cx="'+x+'" cy="'+y+'" r="53" stroke="'+(solved.includes(i)?'#90c59b':'#e6c57b')+'" stroke-width="6" fill="#16263c" fill-opacity=".55"/><text x="'+x+'" y="'+(y+14)+'" font-size="38" fill="#fff" text-anchor="middle">'+(i+1)+'</text></g>').join('');
 openPage('Elementary star spotting','<p>'+(next===-1?'You have found all five. The night sky has become a familiar landscape of its own.':'Find <strong>'+nightTargets[next][0]+'</strong> on this simplified copy of John’s original chart.')+'</p><p aria-live="polite">'+msg+' '+solved.length+' / 5 identified.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;align-items:start"><div><svg viewBox="0 0 1601 2048" style="width:100%;max-height:65vh;background:#17283d"><g>'+dot+cross+pins+'</g></svg><div>'+nightTargets.map((x,i)=>btn('Marker '+(i+1),'nightPick('+i+')')).join('')+'</div></div><div><small>John’s original chart • use as a reference</small>'+nightImage('star-chart','Original star chart with handwritten labels')+'</div></div><small>The diagram follows the notebook rather than predicting the position of the stars for a specific night.</small><br>'+btn('Return to the roof','go(40)'),true)
}
function nightPick(i){
 let solved=s.nightStars||[],next=nightTargets.findIndex((_,j)=>!solved.includes(j));if(next===-1)return;
 if(i!==next)return nightPuzzle('Not that marker. Compare the two charts again.');
 s.nightStars=[...solved,i];s.nightComplete=s.nightStars.length===nightTargets.length;save();
 if(s.nightComplete)chime();
 nightPuzzle('Found '+nightTargets[i][0]+'.');
}
function ploverCalls(delay=.75){
 if(!ac||!playing)return;
 // Synthesised impression of sharp, repeated calls carried across the paddocks.
 for(let j=0;j<2;j++)for(let k=0;k<3;k++){let t=delay+j*2.9+k*.27,v=(j?.024:.042)*(1-k*.13);tone(83,t,.19,v,'triangle',master,94);tone(95,t+.025,.14,v*.22,'sine',master,88);tone(80,t+.12,.14,v*.4,'triangle',master,77)}
}

// Optional private recordings, selected by the player. No recordings are served by the game.
const cueCatalog=[
 {id:'forth',title:'Venturing Forth',pattern:/venturing\s+forth|^02(?:\D|$)/i,where:'Setting out towards the hill'},
 {id:'mist',title:'Into the Mist',pattern:/into\s+the\s+mist|^03(?:\D|$)/i,where:'Tunnel and uncertain paths'},
 {id:'river',title:'Crossing the River and Onwards',pattern:/crossing\s+the\s+river|^04(?:\D|$)/i,where:'River and arrival in the valley'},
 {id:'violet',title:"Violet’s Gone",pattern:/violet|^08(?:\D|$)/i,where:'Shadowhaven and traces of the past'},
 {id:'end',title:'The End Titles',pattern:/end\s+titles|^16(?:\D|$)/i,where:'The way home'}
];
const cueFiles=new Map();
let currentCue=null,cueMode='original',cuePlayed=false,cueEpoch=0,fadeTimer=null,roofEntered=0;
function cueForScene(i){
 if([0,3,15].includes(i))return 'forth';
 if([1,8,9,10].includes(i))return 'mist';
 if([2,4,5,6,7,12,13,29,37].includes(i))return 'river';
 if([30,34,35,36,38].includes(i))return 'violet';
 if(i===11)return 'end';
 return null;
}
function musicGain(){
 if(!ac||!score)return;
 let quiet=s.at===39||s.at===42||(s.at===40&&Date.now()-roofEntered<18000);
 let external=cueMode==='cues'&&currentCue&&cueFiles.has(currentCue)&&!cuePlayed;
 let level=(quiet||cueMode==='quiet'||external)?0:1;
 score.gain.setTargetAtTime(level,ac.currentTime,.65);
}
function stopCue(){
 cueEpoch++;if(fadeTimer!==null){clearInterval(fadeTimer);fadeTimer=null}
 custom.pause();custom.removeAttribute('src');custom.load();custom.volume=.42;
}
function fadeInCue(){
 if(fadeTimer!==null)clearInterval(fadeTimer);
 custom.volume=0;
 fadeTimer=setInterval(()=>{custom.volume=Math.min(.42,custom.volume+.035);if(custom.volume>=.42){clearInterval(fadeTimer);fadeTimer=null}},90);
}
function startCue(){
 if(!playing||cueMode!=='cues'||!currentCue||cuePlayed||!cueFiles.has(currentCue)){musicGain();return}
 const token=++cueEpoch,src=cueFiles.get(currentCue);
 if(custom.getAttribute('src')!==src){custom.src=src;custom.currentTime=0;custom.volume=0}
 custom.play().then(()=>{if(token===cueEpoch&&playing)fadeInCue()}).catch(()=>{if(token!==cueEpoch)return;cuePlayed=true;musicGain();showCueStatus('Recording could not play; using the original score.')});
 musicGain();
}
function syncCue(i){
 const next=cueMode==='cues'?cueForScene(i):null;
 if(i===40)roofEntered=Date.now();
 if(next===currentCue){musicGain();return}
 currentCue=next;cuePlayed=false;
 // Fade out the departing cue, then start the next only if still in this region.
 const token=++cueEpoch;
 if(fadeTimer!==null){clearInterval(fadeTimer);fadeTimer=null}
 if(custom.getAttribute('src')&&!custom.paused){
  musicGain();
  fadeTimer=setInterval(()=>{if(token!==cueEpoch)return;custom.volume=Math.max(0,custom.volume-.06);if(custom.volume===0){stopCue();startCue()}},80);
 } else {stopCue();startCue()}
}
function cueSoundToggle(){
 if(!playing){cueEpoch++;if(fadeTimer!==null){clearInterval(fadeTimer);fadeTimer=null}custom.pause();return}
 startCue();musicGain();
}
custom.loop=false;
custom.addEventListener?.('ended',()=>{cuePlayed=true;musicGain()});
function showCueStatus(message=''){
 const el=$('trackname');if(el)el.textContent=message||cueCatalog.filter(c=>cueFiles.has(c.id)).length+' of 5 recordings selected. '+(cueMode==='cues'?'Scene cues enabled.':cueMode==='quiet'?'Ambient sounds only.':'Original score selected.');
}
function chooseCueFiles(files){
 let count=0;
 for(const file of Array.from(files||[])){
  const match=cueCatalog.find(c=>c.pattern.test(file.name));
  if(!match)continue;
  if(cueFiles.has(match.id))URL.revokeObjectURL(cueFiles.get(match.id));
  cueFiles.set(match.id,URL.createObjectURL(file));count++;
 }
 if(count){setCueMode('cues');options()}
 else showCueStatus('No recognised cue filenames. Select the five Angela Morley files, retaining their titles.');
}
function setCueMode(mode){
 stopCue();cueMode=mode;currentCue=mode==='cues'?cueForScene(s.at):null;cuePlayed=false;
 if(playing)startCue();musicGain();showCueStatus();
}
function clearCueFiles(){
 setCueMode('original');for(const url of cueFiles.values())URL.revokeObjectURL(url);cueFiles.clear();options();
}
function cueSettings(){
 return '<h3>Music and atmosphere</h3><p>The original score remains available. To hear the optional scene-specific recordings, select your own copies of the five pieces at once. Nothing is uploaded or stored by this game; select them again after reloading.</p><input type="file" multiple accept="audio/*,.mp3" aria-label="Select local cue recordings" onchange="chooseCueFiles(this.files)"><p id="trackname">'+cueCatalog.filter(c=>cueFiles.has(c.id)).length+' of 5 recordings selected. '+(cueMode==='cues'?'Scene cues enabled.':cueMode==='quiet'?'Ambient sounds only.':'Original score selected.')+'</p><div>'+btn('Original score',"setCueMode('original')")+btn('Scene cues',"setCueMode('cues')")+btn('Ambient only',"setCueMode('quiet')")+btn('Clear local recordings','clearCueFiles()')+'</div><ul>'+cueCatalog.map(c=>'<li>'+(cueFiles.has(c.id)?'✓ ':'')+c.title+' — '+c.where+'</li>').join('')+'</ul><p><small>Music plays once on entering its group of scenes. Between cues, the game returns to the original score. At dusk and in the tunnel by night there is no music; on the Barn roof the original music enters after a pause. The Sound button controls everything.</small></p>';
}
