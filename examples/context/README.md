# Context subagent (proposed)

Goal: when a long session is compacted, or a Druve run hands state to the next one, nothing
important is lost. That means the owner's rules, the decisions and why they were made, what was
proven and what was not, and the exact next step.

Druve runs keep no memory between messages. Today the only carried state is the one-line
`druve-project {...}` (palette, fonts, stack). The context subagent would produce a fuller
hand-off block, and summaries good enough to resume from cold.

## What a compaction must preserve, in priority order

1. **Owner's standing rules, verbatim where they are rules.** For example: "do not change the
   watch website", "objective is the agent, not a website". Paraphrase loses force.
2. **Current objective and the exact next step**, with the owner's last instruction quoted.
3. **Decisions, each with its reason and what it rejected.** Without the reason, a later session
   re-opens it.
4. **State of the work:** files changed, commits, what runs, what is pushed and what is not.
5. **Verified vs unverified.** What was checked, how (test, browser, measurement), and what is
   still assumed.
6. **Bugs met and their lessons**, so a resumed session does not repeat them.
7. **Environment facts that cost time to rediscover:** paths, tool quirks, ports.
8. **Open questions for the owner.**

## What it must drop or protect

- Secrets (keys, tokens) are never copied, even as "the key the user gave". Say only that a key
  was provided and where it is stored.
- Personal details beyond what the task needs.
- Raw tool output, superseded plans, and anything already in the repo or its history.

## Quality bar

A fresh session given only the summary can answer: what am I doing, what must I not do, what
was decided and why, what is proven, and what do I do next. Checking that is the manager's job.

## Example

[session-compaction.md](session-compaction.md) is a compaction of this project's work so far,
in this format.
