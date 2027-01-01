# Reminders and automation

`reminder_rules` stores user time zone, quiet hours, preferred time, and enabled state. `notification_events` has a unique `(rule_id, scheduled_for)` key for deduplication and fields for delivery and snoozing. A delivery worker is not implemented. GitHub Pages does not provide reliable background execution. Dot or ChatGPT scheduled work has not been verified for access to a user's Bloom data. Calendar export and future push infrastructure are options after an authenticated delivery path exists.
