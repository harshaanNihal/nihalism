# Security

nihalism is Markdown skills for Claude Code, plus one script in the crew.

- The plugin has no hooks, no background process and no network calls.
- The crew's script, `skills/crew/scripts/timesheet.mjs`, only reads Claude Code's local records and the project's `.claude/agents/` folder. It prints a table and sends nothing.
- The tests and evals in this repository are not part of what the plugin runs. They run only when someone starts them. The two crew tests start Claude Code sessions that may edit files and run shell commands in throwaway projects, and leave records in Claude Code's own folder. One eval fixture writes a stand-in SDK that calls `api.payments.example`.

To report a problem, do not open a public issue. Use "Report a vulnerability" on the Security tab of this repository.
