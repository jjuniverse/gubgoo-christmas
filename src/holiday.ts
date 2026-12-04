import {useEffect,useRef,useState} from 'react';
// Public-domain Jingle Bells melody (James Lord Pierpont, 1857), synthesized locally.
const melody:[number,number][]=[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],[64,1],[62,1],[62,1],[64,1],[62,2],[67,2],[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],[67,1],[67,1],[65,1],[62,1],[60,4]];
export function useCarol(){
 const [playing,setPlaying]=useState(false),[error,setError]=useState('');
 const [volume,setVolumeState]=useState(()=>{try{const v=localStorage.getItem('christmas-volume');if(v!==null&&Number.isFinite(Number(v)))return Math.max(0,Math.min(100,Number(v)));}catch{}return 65;});const volumeRef=useRef(volume);const masterRef=useRef<GainNode|null>(null);function setVolume(v:number){v=Math.max(0,Math.min(100,v));volumeRef.current=v;setVolumeState(v);try{localStorage.setItem('christmas-volume',String(v));}catch{}const c=context.current,m=masterRef.current;if(c&&m)m.gain.setTargetAtTime(v/100*.5,c.currentTime,.04);}
 const context=useRef<AudioContext|null>(null), timer=useRef<ReturnType<typeof setInterval>|null>(null), running=useRef(false);
 function stop(){running.current=false;if(timer.current!==null)clearInterval(timer.current);timer.current=null;const c=context.current;context.current=null;masterRef.current=null;if(c)void c.close().catch(()=>{});setPlaying(false);}
 async function toggle(){
  if(running.current){stop();return;}
  setError('');running.current=true;
  try{const c=new AudioContext();context.current=c;await c.resume();if(!running.current||context.current!==c)return;const master=c.createGain();masterRef.current=master;master.gain.value=volumeRef.current/100*.5;master.connect(c.destination);
   let index=0,next=c.currentTime+.12;const beat=.34;
   const schedule=()=>{while(next<c.currentTime+.25){const [note,length]=melody[index];const duration=beat*length;const freq=440*Math.pow(2,(note-69)/12);
    for(const [multiple,volume] of [[1,.23],[2,.06],[3,.025]]){const osc=c.createOscillator(),gain=c.createGain();osc.type='sine';osc.frequency.value=freq*multiple;gain.gain.setValueAtTime(.001,next);gain.gain.exponentialRampToValueAtTime(volume,next+.015);gain.gain.exponentialRampToValueAtTime(.001,next+Math.min(duration*.92,.85));osc.connect(gain);gain.connect(master);osc.start(next);osc.stop(next+Math.min(duration*.92,.85)+.02);}
    next+=duration;index=(index+1)%melody.length;if(index===0)next+=beat*2;}};
   schedule();timer.current=setInterval(schedule,90);setPlaying(true);
  }catch{stop();setError('이 브라우저에서는 캐럴을 재생할 수 없어요.');}
 }
 useEffect(()=>()=>{running.current=false;if(timer.current!==null)clearInterval(timer.current);const c=context.current;if(c)void c.close().catch(()=>{});},[]);
 return {playing,toggle,error,volume,setVolume};
}
export function christmasCountdown(now=Date.now()){
 const target=Date.parse('2026-12-25T00:00:00+09:00'), remaining=Math.max(0,target-now);
 if(!remaining)return 'Merry Christmas! 🎄';
 const seconds=Math.floor(remaining/1000),days=Math.floor(seconds/86400),hours=Math.floor(seconds%86400/3600),minutes=Math.floor(seconds%3600/60),secs=seconds%60;
 return 'D-'+days+' · '+[hours,minutes,secs].map(n=>String(n).padStart(2,'0')).join(':');
}
