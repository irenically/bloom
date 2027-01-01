import {expect,it} from 'vitest';
import {validateOperation,approvalRequired} from './integration-contract';
it('rejects unkeyed writes and caller-supplied owner IDs',()=>{expect(validateOperation('create_task',{title:'Move'}).success).toBe(false);expect(validateOperation('create_task',{idempotency_key:'00000000-0000-4000-8000-000000000001',title:'Move',user_id:'other'}).success).toBe(false)});
it('marks significant adjustment application as approval-bound',()=>expect(approvalRequired.has('apply_approved_adjustment')).toBe(true));
