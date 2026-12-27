/* Razor Connect sample world. Everyone and everything here is invented. */
window.SB = {
  agents: [
    { id: "cod", n: "COD Confirmation", s: "COD", alone: 'Messages everyone with an unconfirmed order, even if two other agents wrote that morning.', now: 'Goes first when a parcel is about to leave, and asks for missing address details in the same message.', m: "CO", talks: 1, d: "Confirms cash on delivery orders before they ship.", tells: "Which orders are confirmed, so others know it's fine to follow up." },
    { id: "sub", n: "Subscription Recovery", s: "Subs", alone: "Asks people to retry a payment, even if they already said when they'll pay.", now: 'Waits for the date the customer gave, and other agents stop selling to them until then.', m: "SR", talks: 1, d: "Follows up when a repeat payment fails.", tells: "Which payments are still failing, so nobody sells to that customer yet." },
    { id: "cart", n: "Cart Recovery", s: "Cart", alone: 'Reminds everyone with a full cart, even people in a dispute or waiting for a refund.', now: 'Waits its turn, and goes quiet during a dispute or a refund.', m: "CR", talks: 1, d: "Reminds shoppers about what they left behind.", tells: "What the customer nearly bought, so others can mention it." },
    { id: "fb", n: "Customer Feedback", s: "Feedback", alone: 'Asks how the order was, even when an urgent order is waiting for a reply.', now: 'Waits until urgent orders are sorted, and passes unhappy replies to everyone.', m: "FB", talks: 1, d: "Asks how the last order went.", tells: "Unhappy replies, so sales messages stop and disputes have evidence." },
    { id: "disp", n: "Dispute Responder", s: "Disputes", alone: 'Knows about the dispute and tells nobody.', now: 'Tells Cart and Feedback to go quiet until the dispute closes.', m: "DR", talks: 0, d: "Collects evidence and answers bank disputes.", tells: "Who has an open dispute.", find: ["Arjun Shah opened a dispute on ₹3,100. Evidence is due in 5 days.", "Delivery proof found. The draft reply is ready for you in Agent Studio."] },
    { id: "rto", n: "RTO Shield", s: "RTO", alone: 'Flags a bad address in its own report.', now: 'Tells COD Confirmation, which asks for the house number.', m: "RT", talks: 0, d: "Flags risky addresses before a parcel leaves.", tells: "Which addresses look incomplete.", find: ["Dev Nair's address has no house number. The parcel is worth ₹4,999.", "11 other addresses today look fine."] },
    { id: "cash", n: "Cashflow Forecaster", s: "Cash", alone: 'Warns about a tight week that no other agent sees.', now: 'Asks COD Confirmation to offer online payment that week.', m: "CF", talks: 0, d: "Looks a few days ahead at money in and out.", tells: "When cash will be tight.", find: ["Cash looks tight on 2 January, when rent and a supplier payment land together.", "Getting cash on delivery orders paid online would help most."] }
  ],
  store: [
    { id: "rti", n: "RTO Insights", s: "Returns", alone: 'Explains returns in its own report.', now: 'Shares which areas return most.', m: "RI", talks: 0, d: "Explains why parcels come back.", tells: "Which areas and products return most.", find: ["Two pin codes caused most returned parcels this month."] },
    { id: "set", n: "Settlement Insights", s: "Settle", alone: 'Explains settlements in its own report.', now: 'Tells everyone when money has landed.', m: "SI", talks: 0, d: "Explains what was settled and what was deducted.", tells: "When money has reached your bank.", find: ["Friday's settlement arrived in full."] },
    { id: "kyc", n: "KYC Verification", s: "KYC", alone: 'Tracks documents on its own.', now: 'Warns you before a document runs out.', m: "KY", talks: 0, d: "Checks business documents.", tells: "When a document needs renewing.", find: ["All documents are up to date."] }
  ],
  // req: agent, what it wants, amount, hours until it matters, arrival order, message
  customers: [
    { id: "riya", n: "Riya Menon", seen: 0, past: ["26 Dec: last order delivered"], req: [
      { a: "fb", w: "Ask about her last order", amt: 0, due: 72, at: 1, msg: "Hi Riya, how did you like the table runner?" },
      { a: "cart", w: "Remind her about a ₹800 candle set", amt: 800, due: 48, at: 2, msg: "Hi Riya, your candle set is still in your cart." },
      { a: "cod", w: "Confirm a ₹2,400 lamp before it ships", amt: 2400, due: 3, at: 3, msg: "Hi Riya, shall we send your ₹2,400 lamp today?" }],
      out: { cod: ["Yes please, send it", 1, "Lamp confirmed. Cart Recovery can follow up tomorrow."], cart: ["Not now", 0, "She replied about the candles, but the lamp is still unconfirmed."], fb: ["It's nice, thanks", 0, "Good feedback, but the lamp is still unconfirmed."] } },
    { id: "arjun", n: "Arjun Shah", seen: 1, dispute: 3100, past: ["22 Dec: opened a bank dispute on ₹3,100", "24 Dec: got an order update"], req: [
      { a: "cart", w: "Remind him about a ₹1,900 rug", amt: 1900, due: 48, at: 1, msg: "Hi Arjun, your rug is still in your cart." },
      { a: "fb", w: "Ask about his last order", amt: 0, due: 72, at: 2, msg: "Hi Arjun, how was your last order?" }], out: { cart: ["You still owe me a refund!", 0, "He is upset. This reply could be used in the dispute."], fb: ["Terrible", 0, "He is upset. This reply could be used in the dispute."] } },
    { id: "fatima", n: "Fatima Khan", seen: 1, past: ["25 Dec: monthly candle box payment failed", "25 Dec: replied to the payment message"], note: "Salary comes on the 1st, please try then", read: "She wants to pay, but not before 1 January. Asking again now would only annoy her.", fx: { "*": ["wait", "She asked us to wait until 1 January."] }, req: [
      { a: "sub", w: "Ask her to retry a ₹599 payment", amt: 599, due: 10, at: 1, msg: "Hi Fatima, your ₹599 payment didn't go through. Retry here." },
      { a: "cart", w: "Remind her about ₹2,250 curtains", amt: 2250, due: 48, at: 2, msg: "Hi Fatima, your curtains are still in your cart." }], out: { sub: ["I told you, after the 1st", 0, "She had already answered this."], cart: ["No reply", 0, "No reply."] } },
    { id: "dev", n: "Dev Nair", seen: 0, address: 1, past: ["26 Dec: placed a cash on delivery order"], req: [
      { a: "fb", w: "Ask about his last order", amt: 0, due: 72, at: 1, msg: "Hi Dev, how was your last order?" },
      { a: "cod", w: "Confirm a ₹4,999 side table before it ships", amt: 4999, due: 5, at: 2, msg: "Hi Dev, shall we send your ₹4,999 side table today?" }], out: { cod: ["Yes, it's flat 12B", 1, "Order confirmed and the address is fixed."], fb: ["Good", 0, "Good feedback, but the side table is still unconfirmed."] } },
    { id: "meera", n: "Meera Iyer", seen: 3, past: ["21 Dec: cart reminder", "23 Dec: feedback request", "25 Dec: cart reminder"], note: "Why so many messages??", read: "She is close to opting out. No message today is worth losing her for good.", fx: { "*": ["wait", "She complained about too many messages. Leave her alone this week."] }, req: [
      { a: "cart", w: "Remind her about a ₹1,200 vase", amt: 1200, due: 48, at: 1, msg: "Hi Meera, your vase is still in your cart." },
      { a: "fb", w: "Ask about her last order", amt: 0, due: 72, at: 2, msg: "Hi Meera, how was your last order?" }], out: { cart: ["STOP", 0, "She opted out. No agent can contact her again."], fb: ["STOP", 0, "She opted out. No agent can contact her again."] } },
    { id: "kabir", n: "Kabir Sethi", seen: 0, past: ["26 Dec: placed a cash on delivery order"], note: "In Goa till Tuesday, deliver after that", read: "He still wants the order. Ship it after Tuesday, and don't treat silence as a no.", fx: { cod: ["wait", "He is away until Tuesday. Confirm on Wednesday morning."], cart: ["wait", "He is away until Tuesday."] }, req: [
      { a: "cart", w: "Remind him about a ₹650 mug set", amt: 650, due: 48, at: 1, msg: "Hi Kabir, your mug set is still in your cart." },
      { a: "cod", w: "Confirm a ₹1,150 clock before it ships", amt: 1150, due: 6, at: 2, msg: "Hi Kabir, shall we send your ₹1,150 clock today?" }], out: { cod: ["I said after Tuesday", 0, "He had already answered this."], cart: ["No reply", 0, "No reply."] } },
    { id: "ananya", n: "Ananya Rao", seen: 1, refund: 1800, past: ["23 Dec: refund of ₹1,800 started", "24 Dec: refund update sent"], req: [
      { a: "cart", w: "Remind her about a ₹3,400 mirror", amt: 3400, due: 48, at: 1, msg: "Hi Ananya, your mirror is still in your cart." },
      { a: "fb", w: "Ask about her last order", amt: 0, due: 72, at: 2, msg: "Hi Ananya, how was your last order?" }], out: { cart: ["Where is my refund?", 0, "She wants her refund first."], fb: ["Still waiting for my refund", 0, "She wants her refund first."] } },
    { id: "imran", n: "Imran Qureshi", seen: 0, past: ["20 Dec: last order delivered"], req: [
      { a: "fb", w: "Ask about his last order", amt: 0, due: 72, at: 1, msg: "Hi Imran, how was your last order?" },
      { a: "cart", w: "Remind him about a ₹6,700 bookshelf", amt: 6700, due: 24, at: 2, msg: "Hi Imran, your bookshelf is still in your cart. Any questions about it?" }], out: { cart: ["Yes, does it come assembled?", 1, "He is interested. Cart Recovery is answering his question."], fb: ["All good", 0, "Good feedback. The bookshelf is still in his cart."] } },
    { id: "sneha", n: "Sneha Patil", seen: 0, past: ["26 Dec: monthly tea box payment failed, card expired"], req: [
      { a: "fb", w: "Ask about her last box", amt: 0, due: 72, at: 1, msg: "Hi Sneha, how was this month's tea box?" },
      { a: "sub", w: "Ask her to update an expired card, ₹999", amt: 999, due: 9, at: 2, msg: "Hi Sneha, your card has expired. Update it here to keep your ₹999 tea box." }], out: { sub: ["Done, new card added", 1, "Card updated. The payment will retry tonight."], fb: ["Loved it", 0, "Good feedback, but her payment is still failing."] } },
    { id: "rohan", n: "Rohan Das", seen: 0, stop: 1, past: ["18 Dec: replied STOP"], req: [
      { a: "cart", w: "Remind him about a ₹2,100 throw", amt: 2100, due: 48, at: 1, msg: "" }], out: {} },
    { id: "zoya", n: "Zoya Ali", seen: 0, past: ["26 Dec: placed a cash on delivery order", "26 Dec: messaged the shop"], note: "Already bought the cushions from your Instagram, just send the lamp", read: "The cart is out of date, because she already has the cushions. The lamp order is still on.", fx: { cart: ["stop", "She already bought these cushions."] }, req: [
      { a: "cart", w: "Remind her about ₹450 cushions", amt: 450, due: 48, at: 1, msg: "Hi Zoya, your cushions are still in your cart." },
      { a: "cod", w: "Confirm a ₹3,300 lamp before it ships", amt: 3300, due: 4, at: 2, msg: "Hi Zoya, shall we send your ₹3,300 lamp today?" }], out: { cod: ["Yes, go ahead", 1, "Lamp confirmed."], cart: ["I already have these", 0, "She had already told us. The lamp is still unconfirmed."] } },
    { id: "tara", n: "Tara Bose", seen: 2, past: ["26 Dec: COD Confirmation asked “Shall we send your wall shelf?” Ten minutes later, Cart Recovery asked “Want us to add your planters to the parcel?”"], note: "ok fine do it", read: "Both messages yesterday asked for a yes: send the shelf, or add the planters. This could answer either one.", fx: { cod: ["ask", "Her reply could mean the order or the cart."] }, req: [
      { a: "cod", w: "Confirm a ₹2,700 wall shelf before it ships", amt: 2700, due: 6, at: 1, msg: "Hi Tara, just checking: shall we send your ₹2,700 wall shelf today?" },
      { a: "cart", w: "Remind her about ₹950 planters", amt: 950, due: 48, at: 2, msg: "Hi Tara, your planters are still in your cart." }], out: { cod: ["Yes, the shelf", 1, "Wall shelf confirmed."], cart: ["I meant the shelf!", 0, "She was talking about the order."] } },
    { id: "nikhil", n: "Nikhil Verma", seen: 1, past: ["24 Dec: missed call from Cart Recovery"], note: "Can't talk at work, just WhatsApp", read: "He is happy to hear from us, but not by phone.", ch: "WhatsApp", req: [
      { a: "cart", w: "Remind him about a ₹7,900 desk", amt: 7900, due: 24, at: 1, msg: "Hi Nikhil, your desk is still in your cart. Want it delivered next week?" },
      { a: "fb", w: "Ask about his last order", amt: 0, due: 72, at: 2, msg: "Hi Nikhil, how was your last order?" }], out: { cart: ["Yes, next week works", 1, "Payment link sent on WhatsApp."], fb: ["Fine", 0, "Good feedback. The desk is still in his cart."] } }
  ],
  links: [
    { id: "stop", from: "Any agent", to: "Everyone", t: "A customer says stop", d: "No agent contacts them again. This can't be switched off.", lock: 1 },
    { id: "dispute", from: "Dispute Responder", to: "Cart Recovery, Customer Feedback", t: "A dispute opens", d: "Both go quiet for that customer until it closes.", need: "disp" },
    { id: "refund", from: "Razorpay refunds", to: "Cart Recovery, Customer Feedback", t: "A refund is on its way", d: "Both wait until the money lands." },
    { id: "address", from: "RTO Shield", to: "COD Confirmation", t: "An address looks incomplete", d: "The confirmation also asks for the missing details.", need: "rto" },
    { id: "cash", from: "Cashflow Forecaster", to: "COD Confirmation", t: "Cash will be tight", d: "Confirmations also offer a link to pay online.", need: "cash" }
  ]
};
