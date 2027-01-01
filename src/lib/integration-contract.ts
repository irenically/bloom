import { z } from 'zod';

const uuid = z.string().uuid();
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const writeEnvelope = z.object({idempotency_key:uuid,correlation_id:uuid.optional()}).strict();
const title = z.string().trim().min(1).max(200);

export const operationSchemas = {
  get_dashboard:z.object({}),
  list_tasks:z.object({from:date.optional(),to:date.optional(),status:z.string().optional()}),
  create_task:writeEnvelope.extend({title,due_date:date.optional(),goal_id:uuid.optional()}),
  complete_task:writeEnvelope.extend({task_id:uuid}),
  skip_task:writeEnvelope.extend({task_id:uuid,reason:z.string().trim().min(1).max(500)}),
  reschedule_task:writeEnvelope.extend({task_id:uuid,planned_date:date,reason:z.string().trim().min(1).max(500)}),
  list_specialists:z.object({}),
  create_specialist:writeEnvelope.extend({full_name:title,profession:z.string().max(120).optional()}),
  list_appointments:z.object({from:date.optional(),to:date.optional()}),
  create_appointment:writeEnvelope.extend({service:title,scheduled_start:z.string().datetime({offset:true}).optional(),specialist_id:uuid.optional(),location_id:uuid.optional()}),
  complete_appointment:writeEnvelope.extend({appointment_id:uuid,outcome:z.string().max(2000).optional()}),
  record_metric:writeEnvelope.extend({metric_id:uuid,value:z.number().finite(),unit:z.string().min(1).max(30),measured_on:date}),
  record_expense:writeEnvelope.extend({title,amount:z.number().nonnegative().finite(),currency:z.string().length(3),payment_date:date.optional()}),
  record_habit_log:writeEnvelope.extend({habit_id:uuid,logged_on:date,status:z.enum(['completed','partial','skipped']),reason:z.string().max(500).optional()}),
  generate_review:writeEnvelope.extend({period:z.enum(['weekly','monthly']),period_start:date}),
  propose_plan_adjustment:writeEnvelope.extend({entity_type:z.string().max(50),entity_id:uuid,reason:z.string().min(1).max(1000),proposed_change:z.string().min(1).max(1000)}),
  apply_approved_adjustment:writeEnvelope.extend({suggestion_id:uuid,approval_id:uuid}),
} as const;
export type IntegrationOperation = keyof typeof operationSchemas;
export const approvalRequired = new Set<IntegrationOperation>(['apply_approved_adjustment']);
export function validateOperation(name:IntegrationOperation,input:unknown){return operationSchemas[name].safeParse(input)}
