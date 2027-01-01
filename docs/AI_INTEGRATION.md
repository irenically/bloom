# Conversational integration

| Capability | Documented | Available here | Tested | Status |
|---|---|---|---|---|
| Supabase MCP developer management | Yes | Management tools visible in this environment | No | Unsafe as end-user app interface |
| ChatGPT custom MCP actions | Yes, for eligible workspaces | Account access unverified | No | External setup required |
| ChatGPT Supabase Connector as Bloom user | Unverified | Unverified | No | Do not assume |
| Dot background Supabase access | Unverified | Unverified | No | Do not assume |
| Bloom scoped integration operations | Designed | No hosted API | No | Pending implementation |

ChatGPT scheduled tasks can use supported connected apps, but this does not establish that Supabase or Dot can reach Bloom as an ordinary user. No connector action against Bloom has been tested. Supabase MCP uses developer permissions and is unsuitable as the production user interface.

The contract schemas in `src/lib/integration-contract.ts` define narrow operations: `get_dashboard`, `list_tasks`, `create_task`, `complete_task`, `skip_task`, `reschedule_task`, `list_specialists`, `create_specialist`, `list_appointments`, `create_appointment`, `complete_appointment`, `record_metric`, `record_expense`, `record_habit_log`, `generate_review`, `propose_plan_adjustment`, and `apply_approved_adjustment`. A hosted execution API is not implemented. Each future write must validate input and ownership, enforce idempotency, log a verified actor identity, and return a minimal result. Significant changes require explicit approval. Do not expose unrestricted SQL or a service-role key.

End-to-end test steps once an API exists: create an isolated test user; authorize the connector as that user; verify read and write operations; try cross-user IDs and repeated idempotency keys; inspect audit attribution; revoke the integration and confirm access ends.

Sources: [Supabase MCP guidance](https://supabase.com/docs/guides/ai-tools/mcp), [ChatGPT custom MCP connections](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), [ChatGPT scheduled tasks](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt).
