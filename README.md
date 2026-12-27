# Razor Connect

Makes a merchant's AI agents work as one team, so each customer hears from the right one.

A student concept by Chaarvi Pruthi, BITS Pilani. It is not a Razorpay product and isn't connected to Razorpay. The shop, customers, orders and amounts are invented.

**Open the prototype:** `index.html` opens in any browser. Start with the **Backstory** button, then follow steps 1 to 5.

## The problem

A small online store can use several AI agents for orders, failed payments, carts and feedback. Each one works alone, so three of them can message the same customer in one morning.

## How it works

1. **Ask.** An agent wants to send a message. A hook pauses it just before it sends.
2. **Remember.** Razor Connect checks one shared history: orders, refunds, disputes, messages and replies.
3. **Read.** Claude works out what the customer meant, and says when it isn't sure.
4. **Decide.** Plain code picks one agent, or nobody. The same facts always give the same answer.
5. **Tell.** The other agents get the reason, and wait or drop out.
6. **Approve.** The merchant can approve, change or stop any message.

## What is built, and what is planned

| Part | In this prototype | Planned for the real product |
| --- | --- | --- |
| Deciding who goes first | Working code, in `source/core.js` | The same logic in TypeScript |
| Reading replies and complaints | Live Claude in the version hosted on Claude. This public copy uses a basic keyword list. | A small Claude model |
| Catching a message before it goes | Sample requests | Claude Agent SDK hook |
| Customer history | Sample data, in `source/data.js` | Razorpay webhooks and MCP server, with Postgres |
| Two agents asking at once | Handled one at a time | Redis lock |
| Screens | HTML, CSS and JavaScript | React with Blade |

The plan assumes Agent Studio's agents send messages through a tool that a hook can catch. Razorpay would need to confirm that.

## Files

- `index.html`: the whole prototype in one file
- `BUILD_LOG.md`: how I used AI, and what I decided
- `test/RESULTS.md`: 30 cases judged by me, live Claude and a fixed rule
- `test/30-cases.html`: the test page. Its AI part only works inside Claude.
- `source/`: the same code, split into readable files
