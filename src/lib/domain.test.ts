import { describe, expect, it } from 'vitest';
import { goalProgress, habitDue, isOverdue, moneyTotal, canTransition, localDate, reminderKey, planSuggestions, weeklyReview, type Habit } from './domain';
describe('planning rules', () => {
 it('does not invent progress without a denominator',()=>expect(goalProgress({strategy:'milestone',milestones:[]})).toBeNull());
 it('calculates independent goal progress',()=>expect(goalProgress({strategy:'milestone',milestones:[{completed:true},{completed:false}]})).toBe(50));
 it('keeps missing habit logs distinct from skipped',()=>{const h:Habit={id:'a',title:'Move',recurrence:'weekly',weekdays:[],weekly_target:3,interval_days:null,start_date:'2027-01-01',end_date:null};expect(habitDue(h,'2027-01-04')).toBe(true);expect(habitDue(h,'2027-01-04',[1,2,3].map(()=>({habit_id:'a',logged_on:'2027-01-04',status:'completed'})))).toBe(false)});
 it('finds overdue open tasks and explains them',()=>{const t={id:'1',title:'Call',status:'planned',due_date:'2027-01-01',planned_date:null,priority:1,goal_id:null};expect(isOverdue(t,'2027-01-02')).toBe(true);expect(planSuggestions([t],'2027-01-02')[0].reason).toContain('Call')});
 it('adds currency decimals',()=>expect(moneyTotal(['0.10','0.20'])).toBe('0.30'));
 it('guards appointment transitions',()=>{expect(canTransition('scheduled','completed')).toBe(true);expect(canTransition('completed','scheduled')).toBe(false)});
 it('uses the selected time zone',()=>expect(localDate('Europe/Vilnius',new Date('2027-01-01T22:30:00Z'))).toBe('2027-01-02'));
 it('deduplicates scheduled reminders',()=>expect(reminderKey('a','2027-01-01')).toBe(reminderKey('a','2027-01-01')));
 it('summarizes only tasks planned in the review week',()=>expect(weeklyReview([{status:'completed',planned_date:'2027-01-04'},{status:'skipped',planned_date:'2027-01-05'},{status:'planned',planned_date:'2027-01-12'}],'2027-01-04','2027-01-10')).toMatchObject({planned:2,completed:1,skipped:1}));
});
