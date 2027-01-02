import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { supabase } from './lib/supabase';
import './github.css';

type Issue={number:number;title:string;body:string;state:string;url:string;updatedAt:string;category:string|null;priority:string|null;goal:boolean};
type Snapshot={issues:Issue[];fetched_at:string};
const category=(issue:Issue)=>{const n=issue.number;return n<=7?'Питание':n<=11?'Тренировки':n<=17?'Уход за лицом':n<=21?'Волосы':n<=25?'Уход за телом':n<=29?'Стиль':n<=31?'Самочувствие':'Макияж'};
const groups=['Все','Питание','Тренировки','Уход за лицом','Волосы','Уход за телом','Стиль','Самочувствие','Макияж'];

export default function GitHubPlan({userId}:{userId:string}){
 const [snapshot,setSnapshot]=useState<Snapshot|null>(null),[error,setError]=useState(''),[loading,setLoading]=useState(true);
 const [filter,setFilter]=useState('Все'),[query,setQuery]=useState(''),[expanded,setExpanded]=useState<number|null>(null),[showAll,setShowAll]=useState(false);
 useEffect(()=>{let mounted=true;setLoading(true);supabase!.from('github_issue_snapshots').select('issues,fetched_at').eq('user_id',userId).single().then(({data,error})=>{if(!mounted)return;if(error)setError('Не удалось загрузить план. Попробуйте обновить страницу.');else setSnapshot(data as Snapshot);setLoading(false)});return()=>{mounted=false}},[userId]);
 const issues=useMemo(()=>(snapshot?.issues||[]).filter(issue=>issue.state==='open'&&(filter==='Все'||category(issue)===filter)&&(!query||issue.title.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru')))),[snapshot,filter,query]);
 const shown=showAll?issues:issues.slice(0,7);
 const updated=snapshot?new Intl.DateTimeFormat('ru-RU',{dateStyle:'medium',timeStyle:'short'}).format(new Date(snapshot.fetched_at)):'';
 return <section className="github-plan card" id="github-plan">
  <div className="github-head"><div><div className="card-label">HOT GIRL PROJECT 2027</div><h3>План проекта</h3><p>{loading?'Загружаем план…':snapshot?`Задачи из GitHub · получены ${updated}`:'Личный план из защищённой базы'}</p></div><div className="github-count"><b>{snapshot?.issues.filter(x=>x.state==='open').length??'—'}</b><span>открытых</span></div></div>
  {error&&<div className="github-empty" role="alert">{error}</div>}
  {snapshot&&<><div className="github-toolbar"><div className="github-filters">{groups.map(group=><button key={group} className={filter===group?'selected':''} onClick={()=>{setFilter(group);setShowAll(false)}}>{group}</button>)}</div><label className="github-search"><Search size={16}/><input aria-label="Поиск по задачам проекта" placeholder="Найти задачу" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
  <div className="github-list">{shown.map(issue=><div className="github-issue" key={issue.number}><button className="github-issue-main" onClick={()=>setExpanded(expanded===issue.number?null:issue.number)} aria-expanded={expanded===issue.number}><span className="issue-bullet"/><span className="issue-title">{issue.title}<small>{category(issue)} · #{issue.number}{issue.goal?' · Цель':''}</small></span>{expanded===issue.number?<ChevronUp size={17}/>:<ChevronDown size={17}/>}</button>{expanded===issue.number&&<div className="issue-detail"><p>{issue.body.replace(/\[ \]/g,'□').replace(/^#+\s*/gm,'').replace(/\*\*/g,'').slice(0,1200)}</p><span>Статус: открыта в GitHub</span></div>}</div>)}</div>
  {!issues.length&&<div className="github-empty">По этому запросу задач нет.</div>}
  {issues.length>7&&<button className="github-more" onClick={()=>setShowAll(!showAll)}>{showAll?'Свернуть':`Показать все · ${issues.length}`}</button>}
  <div className="github-note">План доступен только после входа. Обновление из GitHub запланировано каждые 2 часа; время полученных данных указано выше.</div></>}
 </section>;
}
