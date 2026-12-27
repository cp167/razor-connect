# Razor Connect: AI build log

Chaarvi Pruthi, BITS Pilani. Track 1: Recover and Grow with AI.

I set the direction for Razor Connect, and I decided what it should do and what wasn’t good enough. Claude was my assistant. It helped me research, wrote the code and first drafts, and helped me test everything quickly. I kept trying each version, finding faults and sending it back until it matched what I had in mind.

Working this way, I got through many working prototypes including dropped ideas, different versions of Razor Connect, and then finally the one I’m submitting.

## AI tools and models

| Tool | What I used it for |
| --- | --- |
| Claude (Opus 5.6) in the Claude app | Research, prototype code, first drafts of the project, and explaining things I wanted to understand |
| Web search | Checking that Razorpay, PayU and others didn’t already offer this |
| Python and Chrome | Clicking every button on desktop and phone sizes after each change |
| Claude, called live from the prototype | Reading customer replies and complaints, and judging the 30-case test |

## How AI sped up and improved my work

- **Building:** an idea became something I could click through in hours. That meant I could drop one and start again, instead of settling for the first.
- **Research:** it checked Razorpay’s pages, public documentation and other companies in one go, so I could rule out ideas that already exist.
- **Fixing:** I listed what felt wrong, and had a new version to try the same day.
- **Testing:** a script pressed over 700 buttons across desktop and phone sizes, far more than I could do by hand.
- **Questioning the idea:** it helped me work out when Razor Connect wouldn’t be worth building, and I kept that in the prototype.

## What AI did, and what I decided

| Part | What AI did | What I decided or did |
| --- | --- | --- |
| The problem | Searched online. Found nothing public on two agents wanting the same customer. | Focus on agents getting in each other’s way. Many agents get messy unless they know each other’s priorities and what’s going on. |
| The product | Suggested fixes, and wrote the code once I’d decided. | One place for every agent, a window for each, on and off switches, and priority lists. One problem, taken from start to result. |
| The reference | Found Emirates NBD’s new control centre for cardholders. | Asked Claude to look up Emirates NBD’s new control centre. Learn from it, but build for merchants and for what the brief asks. |
| The tech stack | Suggested it, and checked it against public documentation. | Asked for a reason for every part, and for how agents behave once they’re connected. |
| Complaints | Built the screen. | Came up with it. An agent should check the order, work out what went wrong and how upset the person is, and apologise with a fix. |
| The 30-case test | Built the page, and judged the cases without seeing my answers. | Judged all 30 myself, and added an option to answer a customer’s question. |
| Name and look | Checked the name, and coded the screens and characters. | Chose Razor Connect, a style close to Razorpay’s site, and a character for each agent. |

## My workflow

1. Describe what I wanted in detailed words.
2. Let Claude research it accordingly and build a version.
3. Click through it as if I were the merchant, and list what felt wrong and what was missing.
4. Send it back, then check again.
5. Test the AI against my own judgement.

## A few example prompts

- “There are all different kinds of agents, but that’s messy, unless they can talk to each other. Not in a text sense, but like priority and knowing what’s going on.”
- “This isn’t a dashboard. This is a full product experience demo. It is what the customer will see.”
- “Where’s the AI and tech aspect here? How do the agents behave after being connected? What’s the tech stack, and why?”
- “For this, an agent should pull out the relevant order details, read the comment, figure out what went wrong and how upset the customer is, and reply saying they’re sorry.”

## An AI output I rejected, and why

I rejected Claude’s first version of Razor Connect. It worked, but it looked like a dashboard I’d made before because I’d sent that one over as a reference. The top bar was crowded, there was no clear path, and nothing showed the agents thinking or working together.

It was rebuilt as five steps in a style closer to Razorpay’s own site. You can now watch the agents share what they know before one goes first, and there’s a page on how it works.

I had also dropped an earlier idea after it was fully built. It was about sales lost to AI shopping assistants. The example felt forced, and I found the current problem more important to target.

## What I brought from my own work

At Emirates NBD, I worked on rules for what cases a small team should handle first. Here the limited thing is the customer’s patience. I used only that way of thinking, with no bank data. I also referred to ENBD’s newly launched Agentic Control Centre, which is a feature within the **ENBD X mobile banking app** (launched in December 2026) that lets cardholders manage and restrict AI shopping agents linked to their cards.

## How it was checked

- **The AI:** in 30 cases I judged myself, live Claude matched my choice in 28 and a fixed rule in 23. Where the customer had replied, it was 17 of 18 against 12.
- **The prototype:** a script clicked every button on desktop and phone sizes, with no errors.
- **Bad AI answers:** if the AI gives an unclear answer, the merchant is asked. If it doesn’t answer at all, a basic keyword list takes over.

## Known limitations and risks

- **The data is invented.** Meher, her customers, their orders and the replies are made up. The 13 main customers were chosen to be hard cases, which makes a simple rule look worse than it would on a normal day.
- **The money figures are assumptions.** Nobody has measured how often agents want the same customer. The prototype has sliders to test this, and shows when it isn’t worth building.
- **The test is small,** so it shows direction, not accuracy.
- **It isn’t connected to Razorpay.** The plan assumes Agent Studio’s agents send messages through a tool that a hook can catch. Razorpay would need to confirm that.
- **AI can misread people.** “Stop” is caught by a fixed rule before any AI, and nothing is sent without approval at first.
