function pool(){
  ask(['ضد الكمبيوتر','مع صديق'],i=>table8(i==1))
}

function table8(two){

const[c,g]=canvas();
c.height=640;

const R=10,X0=40,X1=320,Y0=50,Y1=590;
const T=(a,b)=>en?b:a;

const PK=[
[X0,Y0],[X1,Y0],
[X0-4,320],[X1+4,320],
[X0,Y1],[X1,Y1]
];

const COL=[
'#fff','#f7c600','#1554c0','#d7182a',
'#5b2a86','#f36f21','#0a7d45',
'#7a1420','#111'
];

let balls=[
{n:0,x:180,y:470,vx:0,vy:0}
];

let turn=0;
let group=[null,null];
let state='aim';
let drag=null,aim=null;
let first=null,potted=[];
let fin=false,msg='',wait=0;
let sinking=[];
let power=0,lastPower=0;
let shotFlash=0;

const order=[
1,9,2,10,8,3,11,4,12,5,13,6,14,7,15
];

let k=0;

for(let r=0;r<5;r++){
  for(let i=0;i<=r;i++){
    balls.push({
      n:order[k++],
      x:180+(i-r/2)*(2*R+.6),
      y:200-r*(R*1.75),
      vx:0,vy:0
    });
  }
}

const kind=n=>n==8?'8':n<8?'s':'t';

const left=p=>group[p]
?balls.filter(b=>b.n&&!b.out&&kind(b.n)==group[p]).length
:7;

const legal=(n,p)=>group[p]
?(left(p)?kind(n)==group[p]:n==8)
:n!=8;

const name=p=>two
?T('اللاعب ','Player ')+(p+1)
:p?T('الكمبيوتر','Computer'):T('إنت','You');

const shoot=(dx,dy,pw)=>{
  const q=balls[0];

  q.vx=dx*pw*1.35;
  q.vy=dy*pw*1.35;

  lastPower=pw;
  power=pw;
  shotFlash=700;

  first=null;
  potted=[];
  state='roll';

  beep(200+pw*200,.06,'square');
};

const end=(w,why)=>{
  fin=true;
  msg=why;

  if(two||w==0){
    win();
    say(name(w)+T(' فاز! ',' wins! ')+why);
  }else{
    lose();
    say(T('فاز الكمبيوتر. ','Computer wins. ')+why);
  }
};

const judge=()=>{

  const p=turn;
  const scratch=balls[0].out;

  if(potted.includes(8)){
    return end(
      group[p]&&!left(p)&&!scratch?p:1-p,
      T('الكرة 8','8 ball')
    );
  }

  const foul=scratch||first==null||!legal(first,p);

  if(!group[p]&&!foul){
    const n=potted.find(n=>n&&n!=8);

    if(n){
      group[p]=kind(n);
      group[1-p]=group[p]=='s'?'t':'s';
    }
  }

  const good=!foul&&potted.some(n=>
    n&&kind(n)==group[p]
  );

  if(!good)turn=1-p;

  msg=foul?T('خطأ! ','Foul! '):'';
  state='aim';

  if(scratch){

    Object.assign(balls[0],{
      out:false,x:180,y:470,vx:0,vy:0
    });

    while(balls.some(b=>
      b.n&&!b.out&&
      Math.hypot(b.x-180,b.y-balls[0].y)<21
    )){
      balls[0].y+=12;
    }

    if(two||turn==0){
      state='place';
      msg+=T('حط البيضا بإصبعك','Place the cue ball');
    }
  }

  wait=900;
};

const blocked=(ax,ay,bx,by,skip)=>
balls.some(b=>{
  if(b.out||skip.includes(b))return false;

  const dx=bx-ax,dy=by-ay;
  const den=dx*dx+dy*dy||1;

  const t=Math.max(0,Math.min(1,
  ((b.x-ax)*dx+(b.y-ay)*dy)/den));

  return Math.hypot(
    b.x-ax-dx*t,b.y-ay-dy*t
  )<2*R-1;
});

const ai=()=>{

  const q=balls[0];
  let best=null;

  for(const b of balls){

    if(!b.n||b.out||!legal(b.n,1))continue;

    for(const[px,py]of PK){

      const d=Math.hypot(px-b.x,py-b.y)||1;

      const gx=b.x-(px-b.x)/d*2*R;
      const gy=b.y-(py-b.y)/d*2*R;

      const e=Math.hypot(gx-q.x,gy-q.y)||1;

      const cut=((gx-q.x)*(px-b.x)
      +(gy-q.y)*(py-b.y))/e/d;

      const s=cut*3-(d+e)/400
      -(blocked(q.x,q.y,gx,gy,[q,b])?2:0)
      -(blocked(b.x,b.y,px,py,[q,b])?2:0);

      if(!best||s>best.s){

        best={
          s,
          dx:(gx-q.x)/e,
          dy:(gy-q.y)/e,
          pw:Math.min(1,
          .35+(d+e)/900/Math.max(.35,cut))
        };

      }
    }
  }

  if(!best)return;

  const err=(Math.random()-.5)*[.12,.05,.012][L];
  const a=Math.atan2(best.dy,best.dx)+err;

  shoot(Math.cos(a),Math.sin(a),best.pw);
};

const at=e=>{
  const r=c.getBoundingClientRect();

  return[
    (e.clientX-r.left)*360/r.width,
    (e.clientY-r.top)*640/r.height
  ];
};

const mine=()=>!fin&&(two||turn==0);

const place=p=>{

  const x=Math.max(X0+R,Math.min(X1-R,p[0]));
  const y=Math.max(Y0+R,Math.min(Y1-R,p[1]));

  if(!balls.some(b=>
    b.n&&!b.out&&Math.hypot(b.x-x,b.y-y)<2*R
  )){
    Object.assign(balls[0],{x,y});
  }
};

c.style.touchAction='none';

c.onpointerdown=e=>{

  if(!mine())return;

  c.setPointerCapture(e.pointerId);

  if(state=='place'){
    place(at(e));
    return;
  }

  if(state=='aim'){
    drag=at(e);
    aim=null;
    power=0;
  }
};

c.onpointermove=e=>{

  const p=at(e);

  if(state=='place'&&e.buttons)place(p);
  if(!drag)return;

  const dx=drag[0]-p[0];
  const dy=drag[1]-p[1];
  const d=Math.hypot(dx,dy);

  power=Math.min(1,d/160);

  aim=d>8?{
    dx:dx/d,
    dy:dy/d,
    pw:power
  }:null;
};

c.onpointerup=()=>{

  if(state=='place'){
    state='aim';
    return;
  }

  if(drag&&aim){
    shoot(aim.dx,aim.dy,aim.pw);
  }

  drag=aim=null;
};

c.onpointercancel=()=>{
  drag=aim=null;
  power=0;
};

const pocket=(b,px,py)=>{

  sinking.push({
    n:b.n,
    x:b.x,
    y:b.y,
    sx:b.x,
    sy:b.y,
    px,py,
    t:0,
    duration:320
  });

  b.out=true;
  b.vx=b.vy=0;

  potted.push(b.n);

  beep(120,.25,'sine');
};

const sim=ms=>{

  const moving=balls.filter(b=>!b.out);

  for(const b of moving){

    b.x+=b.vx*ms;
    b.y+=b.vy*ms;

    const s=Math.hypot(b.vx,b.vy);

    if(s){

      const n=Math.max(0,s-.00022*ms)
      *(1-.00035*ms);

      b.vx*=n/s;
      b.vy*=n/s;

      if(n<.008)b.vx=b.vy=0;

      b.roll=(b.roll||0)+s*ms/R;
    }

    const hole=PK.find(([px,py])=>
      Math.hypot(b.x-px,b.y-py)<17
    );

    if(hole){
      pocket(b,hole[0],hole[1]);
      continue;
    }

    if(b.x<X0+R||b.x>X1-R){

      b.x=Math.max(X0+R,Math.min(X1-R,b.x));
      b.vx*=-.82;

      if(s>.1)beep(150,.03);
    }

    if(b.y<Y0+R||b.y>Y1-R){

      b.y=Math.max(Y0+R,Math.min(Y1-R,b.y));
      b.vy*=-.82;

      if(s>.1)beep(150,.03);
    }
  }

  for(let i=0;i<moving.length;i++){
    for(let j=i+1;j<moving.length;j++){

      const a=moving[i],b=moving[j];

      if(a.out||b.out)continue;

      const dx=b.x-a.x;
      const dy=b.y-a.y;
      const d=Math.hypot(dx,dy);

      if(!d||d>=2*R)continue;

      const nx=dx/d,ny=dy/d;
      const o=(2*R-d)/2;

      a.x-=nx*o;
      a.y-=ny*o;
      b.x+=nx*o;
      b.y+=ny*o;

      const v=(a.vx-b.vx)*nx
      +(a.vy-b.vy)*ny;

      if(v<=0)continue;

      if(a.n==0&&first==null)first=b.n;

      const j2=v*.97;

      a.vx-=j2*nx;
      a.vy-=j2*ny;
      b.vx+=j2*nx;
      b.vy+=j2*ny;

      if(v>.05)beep(900+v*500,.025,'triangle');
    }
  }
};

const ball=(b,scale=1,dim=false)=>{

  const r=R*scale;

  if(r<.2)return;

  oval(g,b.x+3*scale,b.y+4*scale,
  r,r*.8,'#0005');

  g.save();

  g.beginPath();
  g.arc(b.x,b.y,r,0,Math.PI*2);
  g.clip();

  g.fillStyle=dim?'#171717':
  b.n>8?'#fff':COL[b.n];

  g.fillRect(b.x-r,b.y-r,2*r,2*r);

  if(b.n>8&&!dim){

    g.fillStyle=COL[b.n-8];

    g.fillRect(
      b.x-r,b.y-r*.55,
      2*r,r*1.1
    );
  }

  const q=g.createRadialGradient(
    b.x-r*.4,b.y-r*.4,1,
    b.x,b.y,r
  );

  q.addColorStop(0,'#ffffff55');
  q.addColorStop(.5,'#ffffff00');
  q.addColorStop(1,'#000a');

  g.fillStyle=q;
  g.fillRect(b.x-r,b.y-r,2*r,2*r);

  g.restore();

  if(b.n&&!dim){

    oval(g,b.x,b.y,5*scale,5*scale,'#fff');

    g.fillStyle='#111';
    g.font=`700 ${7*scale}px sans-serif`;
    g.textAlign='center';
    g.textBaseline='middle';

    g.fillText(b.n,b.x,b.y+.5);
  }

  oval(g,
  b.x-4*scale,b.y-5*scale,
  2*scale,1.5*scale,'#ffffffcc');
};

const scoreboard=()=>{

  g.fillStyle='#17100b';
  g.fillRect(0,0,360,43);

  g.fillStyle='#fff';
  g.font='bold 10px sans-serif';
  g.textAlign='center';
  g.textBaseline='middle';

  const count=balls.filter(b=>b.n&&!b.out).length;

  g.fillText(
    T('الكرات المتبقية: ','Balls remaining: ')+count,
    180,7
  );

  for(let n=1;n<=15;n++){

    const b=balls.find(b=>b.n==n);
    const x=19+(n-1)*23;
    const y=27;

    if(b.out){

      oval(g,x,y,9,9,'#090909');
      oval(g,x-2,y-3,3,2,'#303030');

    }else{

      ball({n,x,y},.85);
    }
  }
};

const drawSinking=dt=>{

  for(const a of sinking){

    a.t+=dt;

    const t=Math.min(1,a.t/a.duration);
    const ease=t*t*(3-2*t);

    a.x=a.sx+(a.px-a.sx)*ease;
    a.y=a.sy+(a.py-a.sy)*ease;

    g.globalAlpha=1-t*.75;

    ball(a,1-t*.96);

    g.globalAlpha=1;
  }

  sinking=sinking.filter(a=>a.t<a.duration);
};

const drawPower=()=>{

  const p=aim?aim.pw:
  state=='roll'||shotFlash>0?lastPower:0;

  const x=5,y=105,h=420,w=10;

  g.fillStyle='#101010bb';
  g.beginPath();
  g.roundRect(x-2,y-3,w+4,h+6,6);
  g.fill();

  const grad=g.createLinearGradient(0,y+h,0,y);

  grad.addColorStop(0,'#32e875');
  grad.addColorStop(.5,'#f5df36');
  grad.addColorStop(1,'#ff2929');

  if(p>0){

    g.fillStyle=grad;
    g.fillRect(x,y+h-h*p,w,h*p);
  }

  g.strokeStyle='#ffffff88';
  g.lineWidth=1;
  g.strokeRect(x,y,w,h);

  for(let i=1;i<10;i++){

    const yy=y+h*i/10;

    g.beginPath();
    g.moveTo(x,yy);
    g.lineTo(x+w,yy);
    g.stroke();
  }

  if(p>0){

    g.fillStyle='#fff';
    g.font='bold 10px sans-serif';
    g.textAlign='left';
    g.fillText(Math.round(p*100)+'%',17,y+h-h*p);
  }
};

help(T(
'اسحب لورا زي العصا الحقيقية وارفع إصبعك. طول السحبة هو القوة',
'Drag back like a real cue and release'
));

loop(dt=>{

  wait-=dt;
  shotFlash=Math.max(0,shotFlash-dt);

  if(state=='roll'){

    const steps=Math.max(1,Math.ceil(dt/2));

    for(let i=0;i<steps;i++){
      sim(dt/steps);
    }

    if(balls.every(b=>
      b.out||!(b.vx||b.vy)
    )){
      judge();
    }

  }else if(
    state=='aim'&&!two&&turn==1&&!fin&&wait<0
  ){
    ai();
  }

  g.fillStyle='#1a0f0a';
  g.fillRect(0,0,360,640);

  const w=g.createLinearGradient(0,0,360,0);

  [
    '#4a2410','#8a4a20','#6b3616',
    '#8a4a20','#4a2410'
  ].forEach((col,i)=>w.addColorStop(i/4,col));

  g.fillStyle=w;
  g.beginPath();
  g.roundRect(12,43,336,575,22);
  g.fill();

  const f=g.createRadialGradient(
    180,300,40,180,320,340
  );

  f.addColorStop(0,'#1ca05a');
  f.addColorStop(1,'#0b5c34');

  g.fillStyle=f;
  g.fillRect(X0-8,Y0-8,X1-X0+16,Y1-Y0+16);

  g.strokeStyle='#ffffff44';
  g.lineWidth=1;
  g.strokeRect(X0,470,X1-X0,0);

  PK.forEach(([x,y])=>{
    oval(g,x,y,18,18,'#c9a227');
    oval(g,x,y,15,15,'#050505');
  });

  for(const y of [118,184,252,388,456,522]){
    for(const x of [26,334]){
      oval(g,x,y,2.5,2.5,'#f5e6c8');
    }
  }

  balls.forEach(b=>{
    if(!b.out)ball(b);
  });

  drawSinking(dt);

  if(aim&&state=='aim'){

    const q=balls[0];

    let t=0,hit=null;

    for(;t<600&&!hit;t+=3){

      const x=q.x+aim.dx*t;
      const y=q.y+aim.dy*t;

      hit=balls.find(b=>
        b.n&&!b.out&&
        Math.hypot(b.x-x,b.y-y)<2*R
      );

      if(
        x<X0+R||x>X1-R||
        y<Y0+R||y>Y1-R
      )break;
    }

    const ex=q.x+aim.dx*t;
    const ey=q.y+aim.dy*t;

    g.strokeStyle='#ffffffaa';
    g.lineWidth=1.5;
    g.setLineDash([6,5]);

    g.beginPath();
    g.moveTo(q.x,q.y);
    g.lineTo(ex,ey);
    g.stroke();

    g.setLineDash([]);

    g.beginPath();
    g.arc(ex,ey,R,0,Math.PI*2);
    g.stroke();

    if(hit){

      const d=Math.hypot(
        hit.x-ex,hit.y-ey
      )||1;

      g.beginPath();
      g.moveTo(hit.x,hit.y);

      g.lineTo(
        hit.x+(hit.x-ex)/d*[60,40,18][L],
        hit.y+(hit.y-ey)/d*[60,40,18][L]
      );

      g.stroke();
    }

    const s=R+5+aim.pw*60;

    for(const[from,to,wd,col]of[
      [s,s+6,4,'#3aa0d8'],
      [s+6,s+16,4.5,'#fff'],
      [s+16,s+150,6,'#d9a066'],
      [s+150,s+230,8,'#3b1d0e']
    ]){

      g.strokeStyle=col;
      g.lineWidth=wd;

      g.beginPath();

      g.moveTo(
        q.x-aim.dx*from,
        q.y-aim.dy*from
      );

      g.lineTo(
        q.x-aim.dx*to,
        q.y-aim.dy*to
      );

      g.stroke();
    }
  }

  drawPower();
  scoreboard();

  g.fillStyle='#fff';
  g.font='700 13px sans-serif';
  g.textAlign='center';

  let label=fin?'':T('الدور: ','Turn: ')+name(turn);

  if(group[turn]){

    label+=' | '+(
      group[turn]=='s'
      ?T('السادة','Solids')
      :T('المخططة','Stripes')
    );
  }

  g.fillText(label,180,616);

  if(msg)g.fillText(msg,180,632);
});

say('');

}

games.push([
  'بلياردو 8',
  '8 ball'
].slice(0,1).concat(
  pool,
  svg(
    '<rect width="40" height="40" rx="8" fill="#0b7a45"/>'+
    '<circle cx="14" cy="24" r="10" fill="#111"/>'+
    '<circle cx="14" cy="24" r="4.5" fill="#fff"/>'+
    '<text x="14" y="26.5" font-size="7" text-anchor="middle">8</text>'+
    '<circle cx="30" cy="30" r="5" fill="#fff"/>'+
    '<path d="M38 2L22 18" stroke="#d9a066" stroke-width="3"/>'
  ),
  '8 Ball Pool'
));
