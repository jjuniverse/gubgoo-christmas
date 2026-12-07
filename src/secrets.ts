import {useRef,useState} from 'react';
export const secrets=[
 {id:'gift-0',hint:'산타의 선물상자',icon:'🎁',name:'산타의 칼퇴 응원권',detail:'오늘도 정시 퇴근을 응원합니다!'},
 {id:'gift-1',hint:'루돌프의 선물상자',icon:'🥕',name:'루돌프의 행운 당근',detail:'행운이 당근처럼 주렁주렁!'},
 {id:'gift-2',hint:'요정의 선물상자',icon:'💡',name:'요정의 무한 아이디어',detail:'내년에도 반짝이는 아이디어가 가득하기를!'},
 {id:'santa',hint:'산타 본부 놐놐',icon:'🎅',name:'산타의 비밀 업무일지',detail:'오전 9시: 배송 계획 수립\n오전 11시: 루돌프에게 업무 위임\n오후 2시: 요정들에게 진행 상황 확인\n오후 5시: 퇴근\n오늘도 알찬 하루였다.'},
 {id:'reindeer',hint:'수다쟁이 루돌프',icon:'🦌',name:'루돌프의 파업 선언',detail:'북극 루돌프 노동조합 요구사항\n1. 당근 식대 지원 확대\n2. 야간 배송 수당 지급\n3. 산타와 배송 업무 교대\n협의가 이루어지지 않으면 배송이 지연될 수 있습니다!'},
 {id:'snowman',hint:'수다쟁이 눈사람',icon:'⛄',name:'눈사람의 기적',detail:'정시 퇴근의 기쁨을 담아 춤을 춥니다!'},
 {id:'tree',hint:'반짝반짝 트리',icon:'🌟',name:'크리스마스의 기적',detail:'북극에 황금빛 눈이 내립니다. 반짝이는 행운이 함께하기를!'},
 {id:'moon',hint:'달',icon:'🌙',name:'달의 비밀',detail:'당신이 조용히 바라온 소원에도 따뜻한 달빛이 닿기를.'},
 {id:'carol',hint:'멜로디',icon:'🎵',name:'캐럴 마니아',detail:'북극의 공식 캐럴 감상 대원으로 임명합니다!'},
 {id:'alert',hint:'수다쟁이 알럿',icon:'🦦',name:'알럿의 절친',detail:'사실 나도 급구에서 알바 구해서 여기 왔어... 산타 할아버지가 이렇게 바쁠 줄은 몰랐지.'},
 {id:'cookie',hint:'쿠키',icon:'🍪',name:'쿠키 도둑',detail:'시식이라고 하기에는 너무 많은 쿠키를 먹었군요!'}
] as const;
export function useSecrets(){
 const [found,setFound]=useState<string[]>(()=>{try{const a=JSON.parse(localStorage.getItem('christmas-eggs')||'[]');return Array.isArray(a)?[...new Set(a.filter((x:unknown):x is string=>typeof x==='string'&&secrets.some(s=>s.id===x)))]:[];}catch{return [];}});
 const ref=useRef(found);const counts=useRef<Record<string,number>>({});
 function unlock(id:string){const item=secrets.find(x=>x.id===id);if(!item||ref.current.includes(id))return false;const next=[...ref.current,id];ref.current=next;setFound(next);try{localStorage.setItem('christmas-eggs',JSON.stringify(next));}catch{}return true;}
 function count(id:string,limit:number){counts.current[id]=(counts.current[id]||0)+1;return counts.current[id]>=limit&&unlock(id);}
 return {found,unlock,count};
}
