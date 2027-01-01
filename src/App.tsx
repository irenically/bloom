import { useEffect, useState } from "react";
import {
  NavLink,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import type { UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CalendarDays,
  ChartNoAxesColumn,
  CircleUserRound,
  House,
  ListTodo,
  Plus,
  ChevronRight,
  LogOut,
  WifiOff,
} from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { configured, supabase } from "./lib/supabase";
import { localDate, moneyTotal, planSuggestions, validTimeZone, weeklyReview } from "./lib/domain";
import { registerSW } from 'virtual:pwa-register';

type Row = Record<string, unknown> & { id: string };
type Field = {
  key: string;
  label: string;
  type?: string;
  required?: boolean;
  options?: string[];
};
type Module = {
  table: string;
  title: string;
  singular: string;
  fields: Field[];
  select?: string;
};
const f = (
  key: string,
  label: string,
  type = "text",
  required = false,
  options?: string[],
): Field => ({ key, label, type, required, options });
const modules: Record<string, Module> = {
  programs: {
    table: "programs",
    title: "Программы",
    singular: "программу",
    fields: [
      f("title", "Название", "text", true),
      f("description", "Описание"),
      f("start_date", "Дата начала", "date"),
      f("status", "Статус", "select", false, [
        "active",
        "paused",
        "completed",
        "archived",
      ]),
    ],
  },
  categories: {
    table: "categories",
    title: "Категории",
    singular: "категорию",
    fields: [f("program_id","Программа"),f("name","Название","text",true),f("color","Цвет")],
  },
  goals: {
    table: "goals",
    title: "Цели",
    singular: "цель",
    fields: [
      f("program_id", "Программа"),
      f("category_id", "Категория"),
      f("title", "Название", "text", true),
      f("description", "Описание"),
      f("motivation", "Почему это важно"),
      f("target_date", "Целевая дата", "date"),
      f("priority", "Приоритет", "number"),
      f("status", "Статус", "select", false, [
        "active",
        "paused",
        "completed",
        "cancelled",
        "archived",
      ]),
      f("progress_strategy", "Расчёт прогресса", "select", false, [
        "manual",
        "milestone",
        "task",
        "metric",
      ]),
      f("manual_progress", "Прогресс, %", "number"),
    ],
  },
  tasks: {
    table: "tasks",
    title: "Задачи",
    singular: "задачу",
    fields: [
      f("program_id", "Программа"),
      f("category_id", "Категория"),
      f("goal_id", "Цель"),
      f("title", "Название", "text", true),
      f("description", "Описание"),
      f("planned_date", "Дата в плане", "date"),
      f("due_date", "Срок", "date"),
      f("priority", "Приоритет", "number"),
      f("status", "Статус", "select", false, [
        "draft",
        "planned",
        "in_progress",
        "completed",
        "skipped",
        "blocked",
        "cancelled",
      ]),
      f("skip_reason", "Причина пропуска"),
      f("notes", "Заметки"),
    ],
  },
  habits: {
    table: "habits",
    title: "Привычки",
    singular: "привычку",
    fields: [
      f("goal_id", "Цель"),
      f("category_id", "Категория"),
      f("title", "Название", "text", true),
      f("description", "Описание"),
      f("recurrence", "Повторение", "select", false, [
        "daily",
        "weekdays",
        "weekly",
        "interval",
      ]),
      f("weekly_target", "Раз в неделю", "number"),
      f("start_date", "Дата начала", "date"),
      f("end_date", "Дата окончания", "date"),
      f("status", "Статус", "select", false, ["active", "paused", "archived"]),
    ],
  },
  habit_logs: {
    table:'habit_logs',title:'История привычек',singular:'отметку',fields:[f('habit_id','Привычка','text',true),f('logged_on','Дата','date',true),f('status','Отметка','select',true,['completed','partial','skipped']),f('quantity','Количество','number'),f('reason','Причина'),f('notes','Заметки')]
  },
  milestones: {
    table:'milestones',title:'Этапы целей',singular:'этап',fields:[f('goal_id','Цель','text',true),f('title','Название','text',true),f('due_date','Срок','date'),f('completed_at','Дата выполнения','datetime-local')]
  },
  specialists: {
    table: "specialists",
    title: "Специалисты",
    singular: "специалиста",
    fields: [
      f("full_name", "Имя", "text", true),
      f("profession", "Профессия"),
      f("specialization", "Специализация"),
      f("phone", "Телефон", "tel"),
      f("email", "Email", "email"),
      f("website", "Сайт", "url"),
      f("booking_url", "Ссылка для записи", "url"),
      f("notes", "Заметки"),
      f("rating", "Оценка", "number"),
    ],
  },
  locations: {
    table: "locations",
    title: "Места",
    singular: "место",
    fields: [
      f("name", "Название", "text", true),
      f("type", "Тип"),
      f("address", "Адрес"),
      f("city", "Город"),
      f("country", "Страна"),
      f("phone", "Телефон", "tel"),
      f("website", "Сайт", "url"),
      f("notes", "Заметки"),
    ],
  },
  appointments: {
    table: "appointments",
    title: "Записи",
    singular: "запись",
    fields: [
      f("specialist_id", "Специалист"),
      f("location_id", "Место"),
      f("service", "Услуга", "text", true),
      f("scheduled_start", "Начало", "datetime-local"),
      f("scheduled_end", "Окончание", "datetime-local"),
      f("status", "Статус", "select", false, [
        "need_booking",
        "requested",
        "scheduled",
        "confirmed",
        "completed",
        "cancelled",
        "no_show",
        "rescheduled",
      ]),
      f("estimated_cost", "Ожидаемая стоимость", "number"),
      f("actual_cost", "Фактическая стоимость", "number"),
      f("preparation", "Подготовка"),
      f("outcome", "Итог визита"),
      f("follow_up_date", "Дата повторного визита", "date"),
      f("notes", "Заметки"),
    ],
  },
  visits: {
    table:'visit_records',title:'История визитов',singular:'визит',fields:[f('appointment_id','Запись','text',true),f('outcome','Итог'),f('impressions','Впечатления'),f('recommendations','Рекомендации'),f('next_visit_on','Следующий визит','date')]
  },
  metrics: {
    table: "metric_entries",
    title: "Измерения",
    singular: "измерение",
    fields: [
      f("metric_id", "Метрика ID", "text", true),
      f("value", "Значение", "number", true),
      f("unit", "Единица", "text", true),
      f("measured_on", "Дата", "date", true),
      f("source", "Источник"),
      f("notes", "Заметки"),
    ],
  },
  metric_definitions: {
    table: "metric_definitions",
    title: "Мои метрики",
    singular: "метрику",
    fields: [
      f("name", "Название", "text", true),
      f("unit", "Единица", "text", true),
      f("kind", "Тип", "text"),
      f("target_value", "Целевое значение", "number"),
    ],
  },
  expenses: {
    table: "expenses",
    title: "Расходы",
    singular: "расход",
    fields: [
      f("title", "Название", "text", true),
      f("amount", "Сумма", "number", true),
      f("currency", "Валюта"),
      f("kind", "Тип", "select", false, ["planned", "actual"]),
      f("payment_date", "Дата", "date"),
      f("notes", "Заметки"),
    ],
  },
  budgets: {
    table:'budgets',title:'Бюджеты',singular:'бюджет',fields:[f('month','Месяц','date',true),f('category_id','Категория'),f('amount','Сумма','number',true),f('currency','Валюта')]
  },
  reviews: {
    table: "reviews",
    title: "Ревью",
    singular: "ревью",
    fields: [
      f("period", "Период", "select", false, [
        "daily",
        "weekly",
        "monthly",
        "quarterly",
      ]),
      f("period_start", "Начало", "date"),
      f("period_end", "Конец", "date"),
      f("summary", "Итоги", "text", true),
      f("feedback", "Мои мысли"),
    ],
  },
  suggestions: {
    table: "plan_adjustment_suggestions",
    title: "Предложения",
    singular: "предложение",
    fields: [
      f("reason", "Причина", "text", true),
      f("proposed_change", "Предлагаемое изменение", "text", true),
      f("status", "Статус", "select", false, [
        "proposed",
        "approved",
        "rejected",
        "applied",
      ]),
    ],
  },
  products: {
    table: "products",
    title: "Мой уход",
    singular: "продукт",
    fields: [
      f("name", "Название", "text", true),
      f("brand", "Бренд"),
      f("category", "Категория"),
      f("purchase_date", "Дата покупки", "date"),
      f("price", "Цена", "number"),
      f("opened_on", "Открыт", "date"),
      f("expires_on", "Годен до", "date"),
      f("status", "Статус", "select", false, [
        "unopened",
        "in_use",
        "finished",
        "discarded",
      ]),
      f("notes", "Заметки"),
    ],
  },
  care_routines:{table:'care_routines',title:'Ритуалы ухода',singular:'ритуал',fields:[f('title','Название','text',true),f('schedule','Расписание','select',true,['morning','evening','weekly','custom']),f('notes','Заметки')]},
  care_routine_steps:{table:'care_routine_steps',title:'Шаги ухода',singular:'шаг',fields:[f('routine_id','Ритуал','text',true),f('product_id','Продукт'),f('position','Порядок','number',true),f('instruction','Инструкция','text',true)]},
  preferences:{table:'user_preferences',title:'Настройки',singular:'настройки',fields:[f('locale','Язык'),f('currency','Валюта'),f('time_zone','Часовой пояс'),f('weight_unit','Единица веса'),f('measurement_unit','Единица измерений'),f('week_start','Первый день недели (0–6)','number')]},
};
const nav = [
  ["/", "Главная", House],
  ["/plan", "План", ListTodo],
  ["/calendar", "Календарь", CalendarDays],
  ["/progress", "Прогресс", ChartNoAxesColumn],
  ["/profile", "Профиль", CircleUserRound],
] as const;
const labels: Record<string, string> = {
  active: "Активно",
  paused: "Пауза",
  completed: "Выполнено",
  planned: "Запланировано",
  draft: "Черновик",
  skipped: "Пропущено",
  blocked: "Заблокировано",
  cancelled: "Отменено",
  scheduled: "Запланировано",
  confirmed: "Подтверждено",
  need_booking: "Нужно записаться",
  requested: "Запрошено",
  in_progress: "В процессе",
  actual: "Факт",
  proposed: "Предложено",
  approved: "Одобрено",
};
function useRows(table: string) {
  return useQuery({
    queryKey: [table],
    queryFn: async () => {
      if (!supabase) return [] as Row[];
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Row[];
    },
  });
}
function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="page-head">
      <div>
        <span className="eyebrow">BLOOM · ЛИЧНОЕ ПРОСТРАНСТВО</span>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </header>
  );
}
function Empty({ text }: { text: string }) {
  return (
    <div className="empty">
      <span className="empty-flower">✽</span>
      <p>{text}</p>
    </div>
  );
}
const relationFields:Record<string,{table:string;label:string}>={program_id:{table:'programs',label:'title'},category_id:{table:'categories',label:'name'},goal_id:{table:'goals',label:'title'},habit_id:{table:'habits',label:'title'},appointment_id:{table:'appointments',label:'service'},routine_id:{table:'care_routines',label:'title'},product_id:{table:'products',label:'name'},specialist_id:{table:'specialists',label:'full_name'},location_id:{table:'locations',label:'name'},metric_id:{table:'metric_definitions',label:'name'}};
function RelationSelect({fieldKey,registration}:{fieldKey:string;registration:UseFormRegisterReturn}){
  const relation=relationFields[fieldKey];
  const query=useQuery({queryKey:['relation',relation.table],queryFn:async()=>{const {data,error}=await supabase!.from(relation.table).select(`id,${relation.label}`).order(relation.label);if(error)throw error;return data as unknown as Row[]}});
  return <select {...registration} required={fieldKey==='metric_id'}><option value="">Выберите</option>{query.data?.map(row=><option key={row.id} value={row.id}>{String(row[relation.label])}</option>)}</select>;
}
function ModuleList({ name }: { name: string }) {
  const module = modules[name],
    q = useRows(module.table),
    [editing, setEditing] = useState<Row | null>(null),
    [open, setOpen] = useState(false);
  const client = useQueryClient();
  const user = useCurrentUser();
  const [error, setError] = useState("");
  const schema = z.record(z.string(), z.unknown()).superRefine((values, ctx) => {
    for (const field of module.fields) {
      const value = values[field.key];
      if (field.required && !String(value ?? "").trim())
        ctx.addIssue({code:z.ZodIssueCode.custom,path:[field.key],message:"Обязательное поле"});
      if (field.type === "number" && value !== undefined && value !== "" && !Number.isFinite(Number(value)))
        ctx.addIssue({code:z.ZodIssueCode.custom,path:[field.key],message:"Введите число"});
      if(field.key==='time_zone' && value && !validTimeZone(String(value)))
        ctx.addIssue({code:z.ZodIssueCode.custom,path:[field.key],message:'Укажите корректный часовой пояс'});
    }
  });
  const form = useForm<Record<string, unknown>>({
    resolver: zodResolver(schema),
  });
  const {reset}=form;
  function closeForm(){if(form.formState.isDirty && !window.confirm('Несохранённые изменения будут потеряны. Закрыть?')) return;setOpen(false);}
  useEffect(() => {
    reset(editing || {});
  }, [editing, reset]);
  async function save(values: Record<string, unknown>) {
    if (!supabase || !user || !navigator.onLine) {setError("Для сохранения нужно подключение к сети.");return;}
    setError("");
    const payload: Record<string, unknown> = {};
    for (const field of module.fields) {
      const value = values[field.key];
      if (value !== undefined && value !== "")
        payload[field.key] =
          field.type === "number"
            ? Number(value)
            : field.type === "datetime-local"
              ? new Date(String(value)).toISOString()
              : value;
      else if (editing) payload[field.key] = null;
    }
    const result = editing
      ? await supabase.from(module.table).update(payload).eq("id", editing.id)
      : await supabase
          .from(module.table)
          .insert({ ...payload, user_id: user.id });
    if (result.error) {
      setError(result.error.message);
      return;
    }
    setOpen(false);
    setEditing(null);
    client.invalidateQueries({ queryKey: [module.table] });
  }
  async function remove(row: Row) {
    if (!supabase || !navigator.onLine) {setError("Для удаления нужно подключение к сети.");return;}
    if (!window.confirm("Удалить запись?")) return;
    const { error } = await supabase
      .from(module.table)
      .delete()
      .eq("id", row.id);
    if (error) setError(error.message);
    else client.invalidateQueries({ queryKey: [module.table] });
  }
  async function createWeeklyReview(){
    if(!supabase||!user||!navigator.onLine){setError('Для создания ревью нужно подключение к сети.');return}
    const today=localDate('Europe/Vilnius');
    const monday=new Date(`${today}T12:00:00Z`);
    monday.setUTCDate(monday.getUTCDate()-((monday.getUTCDay()+6)%7));
    const sunday=new Date(monday);sunday.setUTCDate(sunday.getUTCDate()+6);
    const start=monday.toISOString().slice(0,10),end=sunday.toISOString().slice(0,10);
    const result=await supabase.from('tasks').select('status,planned_date').gte('planned_date',start).lte('planned_date',end);
    if(result.error){setError(result.error.message);return}
    const summary=weeklyReview(result.data,start,end).summary;
    const inserted=await supabase.from('reviews').insert({user_id:user.id,period:'weekly',period_start:start,period_end:end,summary,author_type:'system'});
    if(inserted.error)setError(inserted.error.message);else client.invalidateQueries({queryKey:['reviews']});
  }
  async function createStarterProgram(){
    if(!supabase||!user||!navigator.onLine){setError('Для создания программы нужно подключение к сети.');return}
    const result=await supabase.from('programs').insert({user_id:user.id,title:'Hot Girl Project 2027',description:'Спокойные и устойчивые изменения в своём ритме',start_date:'2027-01-01',status:'active'}).select('id').single();
    if(result.error){setError(result.error.message);return}
    const names=['Тело и спорт','Здоровье','Лицо и косметология','Волосы','Ухоженность','Стиль','Самочувствие'];
    const categories=await supabase.from('categories').insert(names.map(name=>({user_id:user.id,program_id:result.data.id,name})));
    if(categories.error)setError(`Программа создана, но категории не добавлены: ${categories.error.message}`);
    client.invalidateQueries({queryKey:['programs']});
  }
  async function generateSuggestions(){
    if(!supabase||!user||!navigator.onLine){setError('Для создания предложений нужно подключение к сети.');return}
    const today=localDate('Europe/Vilnius');
    const tasks=await supabase.from('tasks').select('id,title,status,due_date,planned_date,priority,goal_id');
    if(tasks.error){setError(tasks.error.message);return}
    const proposals=planSuggestions(tasks.data,today);
    const existing=await supabase.from('plan_adjustment_suggestions').select('entity_id').eq('status','proposed');
    if(existing.error){setError(existing.error.message);return}
    const known=new Set(existing.data.map(row=>row.entity_id));
    const fresh=proposals.filter(proposal=>!known.has(proposal.entity_id));
    if(!fresh.length){setError('Новых предложений пока нет.');return}
    const inserted=await supabase.from('plan_adjustment_suggestions').insert(fresh.map(proposal=>({...proposal,user_id:user.id,entity_type:'tasks',status:'proposed'})));
    if(inserted.error)setError(inserted.error.message);else client.invalidateQueries({queryKey:['plan_adjustment_suggestions']});
  }
  return (
    <>
      <Header title={module.title} />
      <div className="section-bar">
        <span>{q.data?.length || 0} записей</span>
        {name==='reviews'&&<button className="primary small" onClick={createWeeklyReview}>Итоги недели</button>}
        {name==='programs'&&!q.data?.length&&<button className="primary small" onClick={createStarterProgram}>Шаблон 2027</button>}
        {name==='suggestions'&&<button className="primary small" onClick={generateSuggestions}>Проверить план</button>}
        <button
          className="primary small"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          <Plus size={17} /> Добавить
        </button>
      </div>
      {name==='expenses'&&<div className="panel budget-summary"><strong>Этот месяц</strong><p>Фактические расходы: {moneyTotal((q.data||[]).filter(row=>row.kind==='actual'&&String(row.payment_date||'').startsWith(localDate('Europe/Vilnius').slice(0,7))).map(row=>Number(row.amount||0)))} EUR</p><p>Запланировано: {moneyTotal((q.data||[]).filter(row=>row.kind==='planned'&&String(row.payment_date||'').startsWith(localDate('Europe/Vilnius').slice(0,7))).map(row=>Number(row.amount||0)))} EUR</p></div>}
      {q.isLoading ? (
        <p>Загрузка…</p>
      ) : q.isError ? (
        <p role="alert">Не удалось загрузить данные.</p>
      ) : q.data?.length ? (
        <div className="list">
          {q.data.map((row) => (
            <article className="list-row" key={row.id}>
              <div>
                <strong>
                  {String(
                    row.title ||
                      row.name ||
                      row.full_name ||
                      row.service ||
                      row.summary ||
                      row.reason ||
                      row.value ||
                      "Запись",
                  )}
                </strong>
                <div className="meta">
                  {String(
                    row.due_date ||
                      row.scheduled_start ||
                      row.measured_on ||
                      row.payment_date ||
                      row.status ||
                      "",
                  )}
                </div>
              </div>
              <div className="row-actions">
                <button
                  onClick={() => {
                    setEditing(row);
                    setOpen(true);
                  }}
                  aria-label="Изменить"
                >
                  Изменить
                </button>
                <button onClick={() => remove(row)} aria-label="Удалить">
                  ×
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Empty text={`Здесь пока нет записей. Добавьте ${module.singular}.`} />
      )}{" "}
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {open && (
        <div className="modal-backdrop" onClick={closeForm}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${editing ? "Изменить" : "Добавить"} ${module.singular}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <h2>
                {editing ? "Изменить" : "Добавить"} {module.singular}
              </h2>
              <button onClick={closeForm} aria-label="Закрыть">
                ×
              </button>
            </div>
            <form onSubmit={form.handleSubmit(save)}>
              {module.fields.map((field) => (
                <label key={field.key}>
                  {field.label}
                  {relationFields[field.key] ? (
                    <RelationSelect fieldKey={field.key} registration={form.register(field.key)}/>
                  ) : field.options ? (
                    <select
                      {...form.register(field.key)}
                      defaultValue={String(editing?.[field.key] || "")}
                    >
                      <option value="">Выберите</option>
                      {field.options.map((o) => (
                        <option value={o} key={o}>
                          {labels[o] || o}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type || "text"}
                      step={field.type === "number" ? "any" : undefined}
                      required={field.required}
                      {...form.register(field.key)}
                      defaultValue={field.type === "datetime-local" && editing?.[field.key] ? new Date(String(editing[field.key])).toISOString().slice(0,16) : String(editing?.[field.key] || "")}
                    />
                  )}
                  {form.formState.errors[field.key] && <small className="error">{String(form.formState.errors[field.key]?.message)}</small>}
                </label>
              ))}
              <button className="primary" type="submit">
                Сохранить
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
function useCurrentUser() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => {
    supabase?.auth.getUser().then((r) => setUser(r.data.user));
    const sub = supabase?.auth.onAuthStateChange((_event, session) =>
      setUser(session?.user || null),
    );
    return () => sub?.data.subscription.unsubscribe();
  }, []);
  return user;
}
function Auth() {
  const [mode, setMode] = useState<"login" | "recover">("login"),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [message, setMessage] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    const result =
      mode === "recover"
        ? await supabase.auth.resetPasswordForEmail(email, {
            redirectTo:
              window.location.origin +
              import.meta.env.BASE_URL +
              "reset-password",
          })
        : await supabase.auth.signInWithPassword({ email, password });
    setMessage(
      result.error?.message ||
        (mode === "recover"
          ? "Проверьте почту и следуйте ссылке для восстановления."
          : ""),
    );
  }
  return (
    <main className="auth">
      <div className="auth-card">
        <div className="brand-mark">✽</div>
        <span className="eyebrow">A SPACE TO GROW</span>
        <h1>Bloom</h1>
        <p>Ваше спокойное пространство для заботы о себе.</p>
        <form onSubmit={submit}>
          <label>
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          {mode === "login" && (
            <label>
              Пароль
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          )}
          <button className="primary" type="submit">
            {mode === "login" ? "Войти" : "Восстановить пароль"}
          </button>
        </form>
        <button
          className="text-button"
          onClick={() => {
            setMode(mode === "login" ? "recover" : "login");
            setMessage("");
          }}
        >
          {mode === "login" ? "Забыли пароль?" : "Вернуться ко входу"}
        </button>
        {message && <p role="alert">{message}</p>}
      </div>
    </main>
  );
}
function ResetPassword(){
  const [password,setPassword]=useState('');
  const [message,setMessage]=useState('');
  async function submit(event:React.FormEvent){event.preventDefault();if(password.length<8){setMessage('Пароль должен содержать не менее 8 символов.');return}const result=await supabase?.auth.updateUser({password});setMessage(result?.error?.message||'Пароль обновлён. Теперь можно продолжить.');}
  return <main className="auth"><div className="auth-card"><h1>Новый пароль</h1><form onSubmit={submit}><label>Новый пароль<input type="password" autoComplete="new-password" required minLength={8} value={password} onChange={event=>setPassword(event.target.value)}/></label><button className="primary" type="submit">Сохранить пароль</button></form>{message&&<p role="status">{message}</p>}</div></main>
}
function Dashboard() {
  const tasks = useRows("tasks"),
    habits = useRows("habits"),
    appointments = useRows("appointments"),
    goals = useRows("goals"),
    preferences = useRows("user_preferences");
  const savedTimeZone=String(preferences.data?.[0]?.time_zone||'Europe/Vilnius');
  const timeZone=validTimeZone(savedTimeZone)?savedTimeZone:'Europe/Vilnius';
  const today = localDate(timeZone);
  const navigate = useNavigate();
  const due = (tasks.data || []).filter(
    (t) => t.planned_date === today || t.due_date === today,
  );
  const overdue = planSuggestions((tasks.data || []) as never, today);
  return (
    <>
      <Header
        title="Сегодня"
        subtitle={new Intl.DateTimeFormat("ru-RU", {
          dateStyle: "full",
            timeZone,
        }).format(new Date())}
      />
      <div className="hero">
        <span className="eyebrow">ВАШ РИТМ</span>
        <h2>Маленькие шаги создают большие перемены.</h2>
        <p>Выбирайте то, что поддержит вас сегодня.</p>
        <button
          className="light-button"
          onClick={() => navigate("/module/tasks")}
        >
          Открыть план <ChevronRight size={17} />
        </button>
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="section-title">
            <h2>На сегодня</h2>
            <NavLink to="/module/tasks">
              Все задачи <ChevronRight size={15} />
            </NavLink>
          </div>
          {due.length ? (
            due.map((t) => (
              <div className="item" key={t.id}>
                <span className="dot" />
                <div>
                  <strong>{String(t.title)}</strong>
                  <small>{labels[String(t.status)] || String(t.status)}</small>
                </div>
              </div>
            ))
          ) : (
            <Empty text="На сегодня задач нет. Оставьте место для отдыха или добавьте важное дело." />
          )}
        </section>
        <section className="panel">
          <div className="section-title">
            <h2>Привычки</h2>
            <NavLink to="/module/habits">
              Открыть <ChevronRight size={15} />
            </NavLink>
          </div>
          {habits.data
            ?.filter((h) => h.status === "active")
            .slice(0, 4)
            .map((h) => (
              <div className="item" key={h.id}>
                <span className="dot sage" />
                <strong>{String(h.title)}</strong>
              </div>
            ))}
          {!habits.data?.length && (
            <Empty text="Добавьте ритуал, который хочется повторять." />
          )}
        </section>
        <section className="panel">
          <div className="section-title">
            <h2>Ближайшие записи</h2>
            <NavLink to="/module/appointments">
              Календарь <ChevronRight size={15} />
            </NavLink>
          </div>
          {appointments.data
            ?.filter(
              (a) =>
                a.scheduled_start &&
                String(a.scheduled_start) >= new Date().toISOString(),
            )
            .slice(0, 3)
            .map((a) => (
              <div className="item" key={a.id}>
                <span className="dot" />
                <div>
                  <strong>{String(a.service)}</strong>
                  <small>
                    {new Date(String(a.scheduled_start)).toLocaleString(
                      "ru-RU",
                    )}
                  </small>
                </div>
              </div>
            ))}
          {!appointments.data?.length && (
            <Empty text="Предстоящих записей пока нет." />
          )}
        </section>
        <section className="panel">
          <div className="section-title">
            <h2>В фокусе</h2>
            <NavLink to="/module/goals">
              Все цели <ChevronRight size={15} />
            </NavLink>
          </div>
          {goals.data
            ?.filter((g) => g.status === "active")
            .slice(0, 3)
            .map((g) => (
              <div className="item" key={g.id}>
                <span className="dot sage" />
                <strong>{String(g.title)}</strong>
              </div>
            ))}
          {!goals.data?.length && (
            <Empty text="Опишите цель, которая важна именно вам." />
          )}
          {overdue.length > 0 && (
            <div className="attention"><strong>{overdue.length} задач требуют внимания</strong>{overdue.slice(0,2).map(item=><p key={item.entity_id}>{item.reason}. {item.proposed_change}.</p>)}</div>
          )}
        </section>
      </div>
    </>
  );
}
function Hub({ kind }: { kind: "plan" | "progress" | "profile" | "calendar" }) {
  const groups: Record<string, [string, string][]> = {
    plan: [
      ["programs", "Программы"],
      ["categories", "Категории"],
      ["goals", "Цели"],
      ["tasks", "Задачи"],
      ["habits", "Привычки"],
      ["habit_logs", "История привычек"],
      ["milestones", "Этапы целей"],
      ["suggestions", "Предложения"],
    ],
    progress: [
      ["photos", "Фотографии"],
      ["metric_definitions", "Мои метрики"],
      ["metrics", "Измерения"],
      ["expenses", "Бюджет и расходы"],
      ["budgets", "Бюджеты"],
      ["reviews", "Ревью"],
      ["products", "Мой уход"],
      ["care_routines", "Ритуалы ухода"],
      ["care_routine_steps", "Шаги ухода"],
    ],
    profile: [
      ["specialists", "Специалисты"],
      ["locations", "Места"],
      ["appointments", "Записи"],
      ["visits", "История визитов"],
    ],
    calendar: [
      ["appointments", "Записи"],
      ["tasks", "Задачи"],
    ],
  };
  return (
    <>
      <Header
        title={
          {
            plan: "План",
            progress: "Прогресс",
            profile: "Профиль",
            calendar: "Календарь",
          }[kind]
        }
        subtitle="Всё важное в одном месте"
      />
      <div className="hub">
        {groups[kind].map(([key, title]) => (
          <NavLink to={key==='photos'?'/photos':`/module/${key}`} className="hub-link" key={key}>
            <span>{title}</span>
            <ChevronRight size={19} />
          </NavLink>
        ))}
        {kind === "profile" && (
          <>
            <NavLink to="/history" className="hub-link">
              История изменений
              <ChevronRight size={19} />
            </NavLink>
            <NavLink to="/settings" className="hub-link">
              Настройки
              <ChevronRight size={19} />
            </NavLink>
            <button
              className="hub-link"
              onClick={() => supabase?.auth.signOut()}
            >
              Выйти <LogOut size={18} />
            </button>
          </>
        )}
      </div>
    </>
  );
}
function CalendarAgenda(){
  const appointments=useRows('appointments');
  const events=(appointments.data||[]).filter(row=>row.scheduled_start&&['scheduled','confirmed'].includes(String(row.status))).sort((a,b)=>String(a.scheduled_start).localeCompare(String(b.scheduled_start)));
  function exportIcs(){
    const escape=(value:string)=>value.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
    const stamp=(value:string)=>new Date(value).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bloom//Appointment export//RU'];
    for(const row of events){lines.push('BEGIN:VEVENT',`UID:${row.id}@bloom.local`,`DTSTAMP:${stamp(new Date().toISOString())}`,`DTSTART:${stamp(String(row.scheduled_start))}`,`DTEND:${stamp(String(row.scheduled_end||new Date(Date.parse(String(row.scheduled_start))+3600000).toISOString()))}`,`SUMMARY:${escape(String(row.service))}`,'END:VEVENT')}
    lines.push('END:VCALENDAR');
    const blob=new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'});
    const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='bloom-appointments.ics';link.click();URL.revokeObjectURL(url);
  }
  return <><Header title="Календарь" subtitle="Предстоящие записи"/><div className="section-bar"><span>{events.length} записей</span><button className="primary small" onClick={exportIcs}>Экспорт ICS</button></div>{events.length?<div className="list">{events.map(row=><article className="list-row" key={row.id}><div><strong>{String(row.service)}</strong><div className="meta">{new Date(String(row.scheduled_start)).toLocaleString('ru-RU')}</div></div></article>)}</div>:<Empty text="Предстоящих записей пока нет."/>}<div className="hub" style={{marginTop:18}}><NavLink className="hub-link" to="/module/appointments">Управление записями <ChevronRight size={19}/></NavLink><NavLink className="hub-link" to="/module/tasks">Задачи <ChevronRight size={19}/></NavLink></div></>;
}
function History() {
  const q = useRows("audit_events");
  return (
    <>
      <Header title="История изменений" />
      {q.data?.map((x) => (
        <div className="list-row" key={x.id}>
          {String(x.action)} · {String(x.entity_type)} · {String(x.created_at)}
        </div>
      ))}
      {!q.data?.length && <Empty text="Изменений пока нет." />}
    </>
  );
}
function Settings() {return <ModuleList name="preferences"/>}
function Photos(){
  const user=useCurrentUser();
  const query=useRows('progress_photos');
  const client=useQueryClient();
  const [error,setError]=useState('');
  const urls=useQuery({queryKey:['photo_urls',query.data?.map(row=>row.storage_path).join('|')],enabled:!!query.data?.length,queryFn:async()=>{
    const result:Record<string,string>={};
    for(const row of query.data||[]){const signed=await supabase!.storage.from('progress-photos').createSignedUrl(String(row.storage_path),300);if(signed.error)throw signed.error;result[row.id]=signed.data.signedUrl}
    return result;
  },staleTime:240000});
  async function upload(file:File|null){
    if(!file||!user||!supabase)return;
    if(!navigator.onLine){setError('Для загрузки нужно подключение к сети.');return}
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024){setError('Выберите JPG, PNG или WebP размером до 10 МБ.');return}
    const ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'webp';
    const path=`${user.id}/${crypto.randomUUID()}.${ext}`;
    const uploaded=await supabase.storage.from('progress-photos').upload(path,file,{contentType:file.type,upsert:false});
    if(uploaded.error){setError(uploaded.error.message);return}
    const saved=await supabase.from('progress_photos').insert({user_id:user.id,storage_path:path,taken_on:localDate('Europe/Vilnius')});
    if(saved.error){await supabase.storage.from('progress-photos').remove([path]);setError(saved.error.message);return}
    setError('');client.invalidateQueries({queryKey:['progress_photos']});
  }
  async function remove(row:Row){
    if(!supabase||!navigator.onLine||!window.confirm('Удалить фотографию?'))return;
    const deleted=await supabase.from('progress_photos').delete().eq('id',row.id);
    if(deleted.error){setError(deleted.error.message);return}
    const storageDeleted=await supabase.storage.from('progress-photos').remove([String(row.storage_path)]);
    if(storageDeleted.error)setError('Запись удалена, но файл требует ручной очистки.');
    client.invalidateQueries({queryKey:['progress_photos']});
  }
  return <><Header title="Фотографии" subtitle="Личный архив изменений"/><div className="panel"><p>Фотографии видны только вам. Добавляйте их, только если это поддерживает вас.</p><label className="primary photo-upload">Добавить фотографию<input type="file" accept="image/jpeg,image/png,image/webp" onChange={event=>upload(event.target.files?.[0]||null)}/></label>{error&&<p role="alert" className="error">{error}</p>}</div><div className="photo-grid">{query.data?.map(row=><article className="panel" key={row.id}>{urls.data?.[row.id]&&<img src={urls.data[row.id]} alt={`Прогресс от ${row.taken_on}`} loading="lazy"/>}<p>{String(row.taken_on)}</p><button onClick={()=>remove(row)}>Удалить</button></article>)}</div>{!query.data?.length&&<Empty text="Фотографий пока нет. Это полностью необязательно."/>}</>;
}
function ModuleRoute() {
  const { name } = useParams();
  return name && modules[name] ? (
    <ModuleList key={name} name={name} />
  ) : (
    <Navigate to="/" />
  );
}
export default function App() {
  const user = useCurrentUser();
  const [updateReady,setUpdateReady]=useState(false);
  const [applyUpdate,setApplyUpdate]=useState<(() => void)|null>(null);
  useEffect(()=>{const update=registerSW({onNeedRefresh(){setUpdateReady(true)}});setApplyUpdate(()=>()=>update(true));},[]);
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(navigator.onLine);
    window.addEventListener("online", on);
    window.addEventListener("offline", on);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", on);
    };
  }, []);
  if (!configured)
    return (
      <main className="setup">
        <h1>Bloom</h1>
        <p>
          Для запуска добавьте VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY в
          .env.local. Инструкции — в README.md.
        </p>
      </main>
    );
  if(user===undefined) return <main className="setup"><p>Открываем Bloom…</p></main>;
  if(window.location.pathname.endsWith('/reset-password')) return <ResetPassword/>;
  if (!user) return <Auth />;
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="wordmark">✽ Bloom</div>
        <span className="side-caption">ВАШЕ ПРОСТРАНСТВО</span>
        <nav>
          {nav.map(([path, label, Icon]) => (
            <NavLink end={path === "/"} to={path} key={path}>
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="side-bottom">Расти в своём ритме.</div>
      </aside>
      <main className="content">
        {updateReady&&<div className="offline" role="status">Доступна новая версия Bloom. <button onClick={()=>applyUpdate?.()}>Обновить</button></div>}
        {!online && (
          <div className="offline" role="status">
            <WifiOff size={16} /> Нет сети. Изменения временно недоступны.
          </div>
        )}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/plan" element={<Hub kind="plan" />} />
          <Route path="/calendar" element={<CalendarAgenda />} />
          <Route path="/progress" element={<Hub kind="progress" />} />
          <Route path="/profile" element={<Hub kind="profile" />} />
          <Route path="/module/:name" element={<ModuleRoute />} />
          <Route path="/history" element={<History />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/photos" element={<Photos />} />
        </Routes>
      </main>
      <nav className="bottom-nav">
        {nav.map(([path, label, Icon]) => (
          <NavLink end={path === "/"} to={path} key={path}>
            <Icon size={21} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
