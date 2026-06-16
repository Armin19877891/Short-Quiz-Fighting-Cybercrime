
const questions=[
{q:"When was the internet born?",a:["1960s","1970s","1980s","1990s"],c:0},
{q:"The first virus/hack brought down 10 percent of the computers worldwide.",a:["True","False"],c:0},
{q:"Which of the following is NOT a mentioned criminal method?",a:["Phishing","Ransomware","Trojan","Identity theft"],c:2},
{q:"Cybercrime causes billions of dollars in losses every year.",a:["True","False"],c:0},
{q:"If a hacker intentionally creates a worm to steal money from banks, what is their main motivation?",a:["To achieve financial gain","To provide a public service","To gain personal fame","To test system vulnerabilities"],c:0},
{q:"How did criminals react to hackers' ability to break into systems?",a:["Reported hackers","Saw it as a new opportunity","Lost interest","Built anti-hacking tools"],c:1},
{q:"Cybercrime used to be more dangerous than robbing banks physically.",a:["True","False"],c:1},
{q:"What best describes a worm like the Morris worm?",a:["One PC only","Physical device","Helpful program","Self-replicating program"],c:3},
{q:"Is the dark web easily accessible through normal search engines?",a:["Yes","No"],c:1},
{q:"What currency is commonly used on the dark web?",a:["Dollars","Euros","Bitcoin","Credit cards"],c:2},
{q:"Hackers often work in organized groups today.",a:["True","False"],c:0},
{q:"What is AI's role in cybersecurity?",a:["Replace humans","Help analyze threats faster","Hack systems","Slow attacks"],c:1},
{q:"Using the same password for all accounts is safe.",a:["True","False"],c:1},
{q:"What is one way to improve cybersecurity?",a:["Never update","Strong passwords","Click all links","Share passwords"],c:1},
{q:"Can basic cybersecurity habits prevent many attacks?",a:["Yes","No"],c:0}
];

const config={type:Phaser.AUTO,width:window.innerWidth,height:window.innerHeight,scene:{preload,create}};
new Phaser.Game(config);

let menuMusic,countdown,hover,click,idx=0,score=0,timerEvent,timeLeft=90; const kahootColors=['#e53935','#1e88e5','#fdd835','#43a047'];

function preload(){
 this.load.image('menu','assets/menus/gamestartmenubgwithtext.png');
 this.load.image('play','assets/menus/gamestartmenuhoveroverplay.png');
 this.load.image('quit','assets/menus/gamestartmenuhoveroverquit.png');
 this.load.audio('menuMusic','assets/music/mainmenu.mp3');
 this.load.audio('countdown','assets/music/90secondcountdown.mp3');
 this.load.audio('hover','assets/sfx/mousehover.ogg');
 this.load.audio('click','assets/sfx/mouseclick.ogg');
}
function create(){
 menuMusic=this.sound.add('menuMusic',{loop:true});
 countdown=this.sound.add('countdown');
 hover=this.sound.add('hover');
 click=this.sound.add('click');
 menuMusic.play();

 const bg=this.add.image(this.scale.width/2,this.scale.height/2,'menu');
 bg.setDisplaySize(this.scale.width,this.scale.height);

 bg.setInteractive();
 // removed continuous hover sound
 bg.on('pointerdown',()=>{click.play();startQuiz(this);});
}

function startQuiz(scene){
 menuMusic.stop();
 renderQuestion(scene);
}

function renderQuestion(scene){
 scene.children.removeAll();
 if(idx>=questions.length){
   scene.add.text(100,100,`Quiz Finished\nScore: ${score}/${questions.length}`,{fontSize:'48px'});
   return;
 }
 const q=questions[idx];
 timeLeft=90;

 scene.cameras.main.setBackgroundColor('#6a1bb1'); scene.cameras.main.fadeIn(350,0,0,0);

 scene.add.text(40,20,`Question ${idx+1}/15`,{fontSize:'28px',color:'#ffffff'});
 const timerTxt=scene.add.text(scene.scale.width-120,20,'90',{fontSize:'32px',color:'#ffffff'});
 scene.add.text(40,120,q.q,{fontSize:'32px',color:'#ffffff',wordWrap:{width:1200}});

 q.a.forEach((ans,i)=>{
   const t=scene.add.text(80,240+i*90,ans,{backgroundColor:kahootColors[i%4],color:'#ffffff',padding:{x:14,y:14},fontSize:'28px'}).setInteractive();
   t.on('pointerover',()=>hover.play());
   t.on('pointerdown',()=>answer(scene,i));
 });

 if(countdown.isPlaying) countdown.stop();
 countdown.play();

 if(timerEvent) timerEvent.remove();
 timerEvent=scene.time.addEvent({
   delay:1000,loop:true,
   callback:()=>{
    timeLeft--;
    timerTxt.setText(timeLeft);
    if(timeLeft<=0){ scene.children.removeAll(); scene.add.text(100,120,'TIME\'S UP',{fontSize:'64px'}); scene.add.text(100,240,'Correct answer:\n'+q.a[q.c],{fontSize:'36px'}); idx++; timerEvent.remove(); countdown.stop(); scene.time.delayedCall(3000,()=>renderQuestion(scene)); }
   }
 });
}

function answer(scene,choice){
 if(timerEvent) timerEvent.remove();
 countdown.stop();

 const q=questions[idx];
 const correct = choice===q.c;
 if(correct) score++;

 scene.children.removeAll();

 let msg=correct ? "✓ CORRECT" : "✗ INCORRECT";
 let detail=correct ? "Good job!" : `Correct answer:\n${q.a[q.c]}`;

 scene.add.text(100,120,msg,{fontSize:'64px'});
 scene.add.text(100,250,detail,{fontSize:'36px'});

 idx++;
 scene.time.delayedCall(3000,()=>renderQuestion(scene));
}
