// Cartoon illustrations for the 19 memories (Puja: red, Bipro: blue)
const R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const P=(d,f,s="none",w=4)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
const T=(x,y,t,s=14,f="#fff")=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-family="Arial">${t}</text>`;
const heart=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-14-6-6-18 0-9C6-18 14-6 0 6Z" fill="#ff6b81"/>`;
const face=(x,y)=>C(x-5,y,1.8,"#2b1c1c")+C(x+5,y,1.8,"#2b1c1c")+P(`M${x-5} ${y+7}q5 5 10 0`,"none","#8a3b3b",2);
const puja=(x,y)=>C(x,y-73,19,"#241414")+R(x-18,y-72,36,30,"#241414",10)+P(`M${x-13} ${y-52}L${x-27} ${y}H${x+27}L${x+13} ${y-52}Z`,"#c22f4f")+P(`M${x-11} ${y-50}L${x+18} ${y-8}`,"none","#f0c36a",4)+C(x,y-68,14,"#efc3a0")+face(x,y-69)+C(x,y-77,2,"#d5142f");
const bipro=(x,y,c="#2f6da8")=>R(x-12,y-24,9,24,"#26222c")+R(x+3,y-24,9,24,"#26222c")+R(x-17,y-55,34,36,c,9)+C(x,y-70,14,"#d9a77f")+P(`M${x-15} ${y-72}q2-18 17-15q14 1 13 16q-12-9-30-1Z`,"#1c1414")+face(x,y-69);
const sky=(a,b,g="#2e3b2c")=>`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`+R(0,0,400,240,"url(#sk)")+R(0,200,400,40,g);
const night=()=>sky("#111a3a","#3d3560")+C(340,40,18,"#f6e7b0")+[40,90,150,210,270,380,120,300].map((x,i)=>C(x,20+(i*23)%70,1.6,"#fff")).join("");
const day=()=>sky("#8fc6e8","#f3dfc0","#6d8f55")+C(345,42,20,"#ffd66b");
const phone=(x,y,t)=>R(x-34,y,68,32,"#fff",10)+T(x,y+21,t,13,"#333");
const train=(y)=>R(20,y,250,62,"#8d3b36",12)+[35,80,125,170,215].map(x=>R(x,y+12,32,24,"#ffe6a3",4)).join("")+[55,110,180,235].map(x=>C(x,y+64,9,"#222")).join("");
const bus=(x,y)=>R(x,y,190,90,"#d99a2b",14)+[12,52,92,132].map(d=>R(x+d,y+14,32,30,"#bfe3f2",4)).join("")+C(x+40,y+92,15,"#222")+C(x+150,y+92,15,"#222");
const boat=()=>night()+R(0,170,400,70,"#1d3557")+P("M20 195h50M300 215h60M160 228h60","none","#8fb6d9",2)+P("M90 180H310L275 212H125Z","#7a4a2a")+puja(170,190)+bipro(232,190)+heart(200,95,1.3);
const pandal=()=>night()+P("M80 200V90Q200 0 320 90V200Z","#b5462f")+P("M120 200V110Q200 50 280 110V200Z","#f0c36a")+C(200,125,24,"#fff1c1")+[90,130,170,210,250,290].map((x,i)=>C(x,80-(i%3)*8,4,"#ffe27a")).join("");
const cake=(x,y)=>R(x-28,y-25,56,25,"#f7c6d0",5)+R(x-20,y-40,40,15,"#fff0d8",4)+R(x-2,y-55,4,15,"#6ab0e0")+C(x,y-60,5,"#ffb52e");
const couple=(a=165,b=235,y=210)=>puja(a,y)+bipro(b,y);
const scenes=[
()=>night()+puja(80,210)+bipro(320,210)+phone(285,70,"Hey 👋")+phone(110,95,"Hi :)"),
()=>pandal()+bipro(70,215)+R(285,40,80,55,"#fff",6)+R(285,40,80,16,"#c33",4)+T(325,82,"Not yet",15,"#444"),
()=>night()+couple(160,240)+heart(200,75,2.6)+T(200,30,"12:00 AM · 21 Feb",16),
()=>night()+R(20,110,50,90,"#4b4f7a")+R(80,140,40,60,"#565a88")+R(300,130,70,70,"#4f6b5a")+puja(335,215)+bipro(65,215)+P("M90 130Q200 40 310 130","none","#ff9db0",3)+heart(200,85)+T(60,235,"Dhaka")+T(340,235,"Kushtia"),
()=>day()+bus(190,105)+puja(95,215)+bipro(160,215)+heart(128,100,1.4)+T(285,100,"Monihar",15,"#333"),
()=>day()+R(30,185,90,10,"#7a4a2a")+C(350,120,38,"#3f7a43")+R(344,150,12,55,"#6b4a2c")+couple()+T(200,35,"Take Off ☕",18,"#333"),
()=>night()+train(120)+puja(315,215)+bipro(255,215)+phone(315,60,"Pakhi! 🚆")+heart(285,120),
()=>boat()+T(200,35,"Night boat ride",16),
()=>day()+couple()+[152,248].map(x=>P(`M${x} 170l-9-22h18Z`,"#c88a45")+C(x,142,11,"#ff9db0")).join("")+heart(200,95),
()=>day()+couple()+R(270,160,45,38,"#8e5bb5",4)+P("M292 160v38M270 172h45","none","#ffe27a",4)+R(55,180,48,26,"#8b8f96",8)+R(50,176,58,7,"#b9bec6",3)+P("M68 168q-8-10 0-20M90 168q-8-10 0-20","none","#fff",3)+heart(200,95),
()=>pandal()+couple()+T(200,30,"Shubho Durga Puja",17),
()=>pandal()+puja(165,215)+bipro(235,215,"#e9d8a6")+heart(200,160),
()=>pandal()+puja(180,215)+bipro(222,215)+C(201,180,7,"#efc3a0")+heart(201,150),
()=>day()+bus(195,105)+puja(290,150)+bipro(90,215)+P("M40 185h25M30 200h35","none","#555",3)+heart(150,100),
()=>night()+couple(140,260)+cake(200,215)+["#ff6b81","#6ab0e0","#ffd66b"].map((c,i)=>C(60+i*140,75+(i%2)*25,16,c)).join("")+T(200,35,"Happy Birthday, Puja!",19),
()=>day()+couple(100,300)+R(175,170,50,32,"#f7d9e8",14)+C(188,175,11,"#efc3a0")+face(188,174)+heart(200,120,1.5)+T(200,40,"Welcome, little sister",17,"#333"),
()=>day()+bus(200,105)+puja(105,215)+bipro(160,215)+C(105,137,4,"#e3122b")+heart(135,95)+T(120,40,"Sindoor",17,"#333"),
()=>night()+couple()+R(280,45,80,65,"#fff",8)+R(280,45,80,18,"#2f7d4a",6)+T(320,95,"25",30,"#333")+heart(200,95),
()=>sky("#f28f6b","#ffd9a0","#6d8f55")+C(200,200,55,"#fff1b0")+R(0,200,400,40,"#6d8f55")+couple(175,225,220)+heart(200,95,1.8)+heart(240,60)+heart(160,55)];
export const picture=i=>`<svg viewBox="0 0 400 240" width="100%" role="img" aria-label="Memory ${i+1} illustration">${scenes[i]()}</svg>`;
