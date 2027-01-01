export type Task = { id: string; title: string; status: string; planned_date: string | null; due_date: string | null; priority: number; goal_id: string | null };
export type Habit = { id: string; title: string; recurrence: 'daily' | 'weekdays' | 'weekly' | 'interval'; weekdays: number[]; weekly_target: number | null; interval_days: number | null; start_date: string; end_date: string | null };
export type HabitLog = { habit_id: string; logged_on: string; status: 'completed' | 'partial' | 'skipped' };
export type Milestone = { completed: boolean };
export type GoalProgress = { strategy: 'manual' | 'milestone' | 'task' | 'metric'; manual?: number; milestones?: Milestone[]; tasks?: Pick<Task, 'status'>[]; metric?: { start: number; current: number; target: number } };
export function goalProgress(goal: GoalProgress): number | null {
  if (goal.strategy === 'manual') return Math.min(100, Math.max(0, goal.manual ?? 0));
  if (goal.strategy === 'milestone') return goal.milestones?.length ? Math.round(100 * goal.milestones.filter(x => x.completed).length / goal.milestones.length) : null;
  if (goal.strategy === 'task') return goal.tasks?.length ? Math.round(100 * goal.tasks.filter(x => x.status === 'completed').length / goal.tasks.length) : null;
  const m = goal.metric;
  if (!m || m.target === m.start) return null;
  return Math.min(100, Math.max(0, Math.round(100 * (m.current - m.start) / (m.target - m.start))));
}
export function isOverdue(task: Pick<Task, 'status' | 'due_date'>, today: string): boolean {
  return !!task.due_date && task.due_date < today && !['completed','skipped','cancelled'].includes(task.status);
}
export function habitDue(habit: Habit, day: string, logs: HabitLog[] = []): boolean {
  if (day < habit.start_date || (habit.end_date && day > habit.end_date)) return false;
  const weekday = (new Date(`${day}T12:00:00Z`).getUTCDay() + 6) % 7;
  if (habit.recurrence === 'daily') return true;
  if (habit.recurrence === 'weekdays') return habit.weekdays.includes(weekday);
  if (habit.recurrence === 'interval') return Math.floor((Date.parse(day) - Date.parse(habit.start_date)) / 86400000) % Math.max(1, habit.interval_days ?? 1) === 0;
  const monday = new Date(`${day}T12:00:00Z`); monday.setUTCDate(monday.getUTCDate() - weekday);
  const completed = logs.filter(x => x.habit_id === habit.id && x.logged_on >= monday.toISOString().slice(0,10) && x.logged_on <= day && x.status === 'completed').length;
  return completed < (habit.weekly_target ?? 1);
}
export function planSuggestions(tasks: Task[], today: string) {
  return tasks.filter(t => isOverdue(t, today)).map(t => ({entity_id:t.id, reason:`Срок задачи «${t.title}» прошёл`, proposed_change:'Выбрать новую дату или пересмотреть объём задачи'}));
}
export function moneyTotal(values: Array<string | number>): string {
  return (values.reduce<number>((sum, value) => sum + Math.round(Number(value) * 100), 0) / 100).toFixed(2);
}
export const appointmentTransitions: Record<string,string[]> = {
  need_booking:['requested','scheduled','cancelled'],requested:['scheduled','cancelled'],scheduled:['confirmed','completed','cancelled','rescheduled','no_show'],confirmed:['completed','cancelled','rescheduled','no_show'],rescheduled:['scheduled','confirmed','cancelled'],completed:[],cancelled:[],no_show:[]
};
export function canTransition(from: string, to: string) { return appointmentTransitions[from]?.includes(to) ?? false; }
export function localDate(timeZone: string, date = new Date()) { return new Intl.DateTimeFormat('en-CA',{timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).format(date); }
export function validTimeZone(value:string){try{new Intl.DateTimeFormat('en',{timeZone:value});return true}catch{return false}}
export function reminderKey(ruleId: string, scheduledFor: string) { return `${ruleId}:${scheduledFor}`; }
export function weeklyReview(tasks:Pick<Task,'status'|'planned_date'>[],weekStart:string,weekEnd:string){
  const planned=tasks.filter(task=>!!task.planned_date && task.planned_date>=weekStart && task.planned_date<=weekEnd);
  const completed=planned.filter(task=>task.status==='completed').length;
  const skipped=planned.filter(task=>task.status==='skipped').length;
  return {planned:planned.length,completed,skipped,summary:`На этой неделе запланировано ${planned.length} задач, выполнено ${completed}, пропущено ${skipped}.`};
}
