# Campaigns and flows

One email, or several that belong together. Settle which before anything is drawn, since it changes what is planned.

- **A campaign** is sent by hand, once, to a chosen group on a chosen day: a launch, a sale, a season. The word is used two ways: a platform such as Klaviyo calls each single send a campaign, and a shop often means every email round one event, such as a teaser, a launch and a last day. Ask which is meant, and count the emails in the plan.
- **A flow** is sent by the platform when someone does something, one person at a time (row KF1): joins the list, leaves a cart, buys.

## The plan

Words first, one page, `plan.md`, beside the proposal on a small job or the brief on a full one, for the owner's yes to both. The fact the idea rests on is written with it, with its source. The writer fills it and the designer draws nothing until it is agreed.

For a campaign, first five lines:

- **The reason:** the event, and why this shop has it now.
- **Who gets it, and who does not:** the list is fixed on the day of the first send. Name the people who joined in the last week, bought the thing lately or unsubscribed.
- **Somebody who buys after the first:** what they stop getting, checked before each send.
- **The offer:** with its real end and the reason it ends. A code only when the shop needs one.
- **The idea:** one for the whole set, and the step each email adds.

Then one row for each email: `| Date and hour | Job | Subject | Main button |`. The hour follows what the email talks about: tonight's sky is sent in the evening, a last day in the morning.

The usual jobs, to start from: say what is new; answer the doubt; show it in use; let somebody else speak; the last day. A campaign goes to people who own the thing and people who have never bought, so each email has a line for both.

**Five emails or more** is a series, and it needs its own reason to go on: something counted, a story with parts, a thing that changes. Check four things in the plan.

- Each email stands alone for somebody who opens only that one.
- Somebody who opens all of them finds a step in each, and an ending.
- Not everybody gets every one: say who gets the short version, and give a link that ends this series and not the whole list.
- The offer is not repeated in the same words. Some of the emails sell nothing and are worth opening anyway; one of those may have no button.
- The email before the last is where people leave: give it the most useful thing in the set.
- What the first email promises is what the set delivers, counted.
- The plan's table gets two more columns: the length (one screen or full), and what the reader gets from it.

For a flow, first four lines:

- **Starts when:** one event.
- **Who is left out:** and why.
- **Stops when:** what the reader does that makes the rest pointless. In a cart flow, someone who has bought since it began is skipped at each send (row KF2).
- **The idea:** one for the whole flow, which each email carries a step further.

Then one row for each email: `| # | Wait | Job | Subject | Main button | Skipped if |`.

- **The shop sets the shape.** No fixed set of emails fits every shop. Before the plan, ask or look up: how long people think before they buy, how soon they need it again, what makes them hesitate, whether the shop ever lowers its price, and how it talks. The number of emails, the waits, the offer and the start follow from the answers, and the plan gives the reason for each. An answer nobody has is a gap to name, not a guess.
- **The picture has a plan too.** Say how it changes from the first email to the last, and check that no email uses up a change that a later one needs.
- **One picture across a set.** Write what stays the same (the place, the crop, the size, the product) and the one thing that changes. Set the headline size for the longest headline of the set. A set in the dark still shows the product clearly in every email. With only one photograph of the product, plan where it is absent, and do not show it again from the same side.
- **One job each.** An email that repeats the one before is cut.
- **Timing is a starting point.** Klaviyo's page on a welcome series gives three emails in about a week: at once, three days later, four days after that (row KF3). For any other flow read the platform's own page when the plan is written, and change the waits on the shop's figures.
- **The offer outlives the last email.** Count from the first send: the waits, plus the time the last email promises. Three emails at 0, 3 and 7 days with two days left at the end need an offer of nine days.
- **One code or many.** One shared word can belong to the idea, but it ends on one date for everybody. An end counted for each person needs a personal code from the platform. Read the platform's page on its codes, since some run on for a while after their date, and write only what is true.
- **One idea, its own tone in each email.** The idea does not change through the set; the tone may, with the job.
- **Other mail counts.** A platform may hold back a marketing email that follows another too closely; in Klaviyo the default is 16 hours, and the skipped email is not sent later (row KF4). Say in the plan which sends could meet.

The usual jobs, to start from and then change for the shop:

| Flow | Its emails, one job each |
| --- | --- |
| Welcome | who we are and the offer; the thing to buy first; a reason to trust us, and the offer ends |
| Cart left behind | the thing they left; an answer to the likely doubt; a last word, with an offer only if the shop gives one |
| After buying | thanks and what happens next; how to use it; what goes with it, or a refill |

## What the owner sees

1. The plan.
2. The top part of the first email.
3. The first email whole.
4. The rest, side by side, whole or, when the owner asks, their top parts first, as one comp stage with one yes: they do not each go back for a first look. They share the locked parts, the type and the button, and each has its own picture or the next step of one picture. Run `check.mjs email-set` on the built files.

## Hand over

The plan as agreed, one HTML file and one plain-text part for each email, the subject and preview lines, and what the platform must be told: the start, the waits, the stops and who is left out. Say that nothing was switched on: the owner turns a flow on, after sending each email to themselves.
