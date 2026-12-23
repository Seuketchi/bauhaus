# Sign-off

A stage is approved and locked only by the owner. The craft pass and the reviewer say whether a piece is ready; they never approve it. This file holds the record of what the owner approved, what that locks, and how later feedback reopens it. It is kept as `approvals.md` beside the brief or the proposal, and `check.mjs approvals <approvals.md>` checks it.

## The stages

- `brief`, or `proposal` on a small job: what is being made. The owner's go approves a proposal's scope, but the proposal is locked only once the writer's words and the designer's examples are in and `check.mjs proposal` passes; its row quotes the owner's go, with the date it was given, and takes the hash then. `check.mjs approvals` refuses a proposal row whose file does not pass.
- `comp`: the look before building: the first look of `SKILL.md`, and for an email the whole comp after it. The two are told apart by the names of their files, such as `first-look.png` and `comp.png`, and each has its own rows.

The plan of a campaign or a flow, `plan.md`, is locked with the proposal, by the same words.
- `final`: the files handed over.

A small job may go from `proposal` to `final` with no `comp` only when the first look is the whole piece, or the owner is away.

## The file

```
# Approvals: <piece>

Rounds: <n>

## Sign-offs

| Stage | Date | Owner's words | File | SHA-256 |
| --- | --- | --- | --- | --- |

## Change requests

| # | Date | Asked | Reopens | Round | Go-ahead |
| --- | --- | --- | --- | --- | --- |
```

- **Rounds:** the rounds of changes the proposal or the brief includes; two when neither says.
- **Sign-offs.** One row for each file a stage locks. `Owner's words` quotes what the owner said, in quotation marks. `SHA-256` is the file's hash at that moment, from `check.mjs hash <file>`. Never write or add a sign-off row the owner did not give: "looks good, one change" is a change request, not a sign-off. When the owner is away, the stage stays unsigned.
- **Change requests.** Every piece of feedback on a stage already signed off is a row: what was asked, in the owner's words, and the stage it reopens. `Round` counts the rounds of changes, and one round may hold several requests. `Go-ahead` is `within rounds` while the round is within `Rounds:`. Past it the request is extra work: write `extra: waiting` and ask the owner, and nothing changes until the owner says yes, then write `extra: owner approved <date>`.

## What the check holds

A file must match the hash of its latest sign-off, unless a change request dated on or after that sign-off reopens its stage with a go-ahead. Once the change is made and the owner approves again, a new sign-off row records the new hash and locks the stage again. A locked file that changed with no such request fails, and the check names the file and the stage.

At the `final` sign-off, the lead files the job into the library (`LIBRARY.md`): the sources, the approved piece, and the change requests as lessons. The file is kept after the job. What the owner approved, and what was asked for after, is the record of the job.

- **A plan that has to change.** When the work shows that an agreed plan cannot stand, the designer stops, says why, and puts the new plan to the owner. The yes is a change request that reopens `proposal`; the plan is then corrected everywhere it is written, and signed again.
- **A yes with a small fix.** "Yes, and soften the shadow" signs the file as it was shown and adds a change request for the fix. A fix the designer offered and the owner agreed to is written the same way.
