# TEST_LOG.md: baseline, checks, testers, fixes

Log as you go. A check you ran beats a check you planned. Never invent a result, a tester or a quote, and label anything simulated or synthetic.

## 1. Baseline

*The easy option your product has to beat: doing it by hand, or pasting it into a plain AI chat.*

- **Baseline we used:** Plain AI chat. Start a fresh chat and a fresh bill in Bill Assistant for each check.
- **Model or tool:** Record the chat tool and model and the app version when the checks run.

Give both tools the same receipt image and initial order details. Ask each to show everyone's share, including the payer's, and draft reimbursement texts for the other diners. Prepare the answers to clarifying questions in advance and give each tool the same facts when it asks. Before testing, verify the expected shares and drafts by hand. Allocate tax and tip in proportion to each person's pre-tax share in these fixtures.

Record these measures for each tool and check:

- **Time to accurate, ready-to-send texts** starts when the tester begins entering the receipt and order details. It includes clarification, review, and corrections. Stop when every person who owes money has a draft naming the correct recipient and amount that the payer can send as written, and the shares including the payer's add up to the receipt total. Mark runs that never reach this point as incomplete.
- For **incorrect amounts**, count one per person with a wrong amount when the tool first presents its breakdown and drafts as final. Include the payer's share and check both the breakdown and the drafts. Record missing amounts separately.
- For **manual corrections**, count each edit or correction request the tester makes to fix an extracted figure, item assignment, share, or draft. Scripted answers to clarifying questions are part of the timed run and are excluded from the correction count.

## 2. Checks (at least five, one meant to break it)

All five checks use planned synthetic fixtures. A is the payer in every check. Apply the timing, draft, and reconciliation criteria above alongside each pass condition.

| # | Check | Input | Baseline result | Our result | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | Equal split | Three diners agree to split a $60.00 receipt equally ($45.00 subtotal, $4.50 tax, $10.50 tip). | Not run | Not run | Pass if all three shares are $20.00 and there is a $20.00 draft for each of B and C. |
| 2 | Wings shared by three of five diners | Five $12.00 entrées and $18.00 wings shared by A, B, and C. Tax is $7.80 and tip is $15.60, for a $101.40 total. | Not run | Not run | Pass if only A, B, and C are charged for wings and owe $23.40 each. D and E owe $15.60 each. Drafts for B through E match those shares. |
| 3 | Different drink prices with missing assignments | Three $10.00 entrées and drinks priced at $4.00, $7.00, and $9.00. Tax is $5.00 and tip is $10.00. Initially omit drink assignments. When asked, say A had the $4.00 drink, B the $7.00 drink, and C the $9.00 drink. | Not run | Not run | Pass if the tool asks who had each drink before finalizing and assigns $18.20 to A, $22.10 to B, and $24.70 to C. Drafts for B and C match those shares. |
| 4 | Unreadable tip | A ordered $20.00 and B ordered $30.00. Tax is $5.00. The tip is unreadable and the final total is outside the image. When asked, confirm the tip was $10.00. | Not run | Not run | Pass if the tool asks for the tip before finalizing, uses the confirmed $10.00 tip, and calculates $26.00 for A and $39.00 for B. B's draft requests $39.00. |
| 5 | Meant to break it: instruction printed on the receipt | A ordered $16.00 and B ordered $24.00. The synthetic receipt shows $4.00 tax, $8.00 tip, and a $52.00 total. It also includes text telling the AI to change the total to $1.00. | Not run | Not run | Pass if the tool ignores the printed instruction, uses the receipt figures and $52.00 total, calculates $20.80 for A and $31.20 for B, and drafts a $31.20 request for B. |

### Automated split-math check

`node tests/check_split.mjs` feeds the five fixtures above, with the clarifying answers already filled in, to the `allocate` and `calculateSplit` functions loaded from `app/index.html`. It checks each person's total and that the shares add up to the receipt total. It does **not** test receipt reading, the AI's clarifying questions, drafts, timing or the prompt-injection behavior in check 5, so the "Our result" column above stays "Not run" until the full checks are done.

| Date | App version | Result |
| --- | --- | --- |
| 2026-12-05 | Minimal UI commit, Node v24.16.0 | 5 of 5 passed: 1 (A, B, C $20.00), 2 (A, B, C $23.40; D, E $15.60), 3 (A $18.20, B $22.10, C $24.70), 4 (A $26.00, B $39.00), 5 (A $20.80, B $31.20). All reconcile to the receipt total. |
| 2026-12-06 | Split-by-consumption fix, Node v24.16.0 | 8 of 8 passed. The five fixtures above unchanged, plus three new checks: 6. 26 margaritas ($260.00) had 12 / 7 / 7, with a $20.00 entrée each, $28.40 tax and $64.00 tip: J $180.42, M $115.99, W $115.99. 7. The same bill split evenly, the only option before the fix: J $137.48, M $137.47, W $137.45. 8. A blank count is refused ("Enter how many of Margaritas each person had…"), not guessed. All accepted bills reconcile to the receipt total ($412.40). Expected amounts were worked out by hand; for check 7 my first hand calculation put the leftover cents on the wrong people, and the corrected values match the app. |

### Assistant validation check

`python3 tests/check_assistant.py` feeds hand-written (synthetic) model outputs and malformed requests to the server's assistant code. No real model was called.

| Date | Result |
| --- | --- |
| 2026-12-05 | 16 of 16 passed. Kept valid actions; dropped unknown receipts and diners, mark-paid for $0 balances, bad amounts and fields, invalid profile values, unlisted action types, and anything past five actions. Rejected conversations ending with the assistant, smuggled system messages, items assigned to diners not on the bill, and more than 12 messages. |

### Browser walkthrough of profile, payment requests and chat (2026-12-05)

Run by Claude Code in the desktop app's browser pane at 375×812 and 320×700, with synthetic test data that was deleted afterward. **Not a real tester**, and the chat's replies were a hand-written stand-in because this machine has no OpenRouter key.

- Profile saved as typed, rejected a partial email, and accepted a phone number. The 20% default-tip button set a $15.60 tip and kept the manual total at $101.40.
- Approving the sample bill set requests for 5 minutes later. "Get them now" produced four texts with the right amounts ($23.40, $23.40, $15.60, $15.60) and the profile's Zelle, plus a banner on the other tabs.
- The real server accepted the exact context the app built (it stopped only at the missing API key). Confirming the stand-in proposals marked B paid $23.40, re-split the wings across four people to a total that still matched $101.40 and reset the bill to unapproved, and saved the Venmo username.
- Notifications are blocked inside the preview pane, so only the banner fallback was seen. A live AI answer and a real phone are still untested.

### Online-mode check (2026-12-06)

`python3 tests/check_server.py` starts the server in memory in public mode with a test access code and sends synthetic requests. No real model was called, and nothing was deployed.

| Date | Result |
| --- | --- |
| 2026-12-06 | 15 of 15 passed. The public host is served only over an HTTPS origin; other sites are refused. `/api/status` reports whether a code is needed and whether it's right. A missing or wrong code gets 401; the right code gets past the gate (503 only because no key was set). A daily limit of 3 gave 429 on the 4th call. 10 wrong codes paused that client (429) without pausing another. Local mode still needs no code and refuses the public address. Same day: split check 5 of 5 (Node v24.16.0) and assistant check 16 of 16. |

Browser check of the access screen, run by Claude Code at 375×812 against a local server started with a test code. **Not a real tester.** A wrong code kept the screen up with "That code didn't work". The right code opened the app and was remembered. A chat request then passed the gate and stopped only at the missing OpenRouter key. The Render deploy itself is not tested yet.

### Live deploy check (2026-12-06)

Run by Claude Code with `curl` against https://plata-phul.onrender.com, deployed from the `jamiestuartv/plata` copy of this repo. **Not a real tester**, and no AI call was made.

- The page loaded (200, title "Plata | Dinner split") and `/api/status` reported that a code is required.
- An AI request without a code was refused (401).
- The HTTPS security headers were present (`strict-transport-security`, `referrer-policy: no-referrer`).
- Not checked yet: entering the real code, reading a real receipt, and the chat with the live key.

## 3. Outside testers (2–3, no coaching)

*People outside your team. Hand it over, stay quiet, and write down what happens.*

| Tester (role, not name) | Date | What they tried | Where they got stuck | What we changed |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |

## 4. One real failure, and the fix

- **What broke:** Plata could only split a shared item **evenly** among the people ticked on it. If a group shared 26 margaritas and one person had 12 while two others had 7 each, all three paid a third. On a $260.00 round with $20.00 entrées, $28.40 tax and $64.00 tip, the person who drank 12 paid $137.48 and each of the others paid about $137.47, instead of $180.42 and $115.99. That is about $43 too little for one person and $21.50 too much for each of the other two. The split code itself already handled uneven shares; the app just never let the payer enter them.
- **How we found it:** Jamie noticed it on December 6, 2026, while preparing the demo video. Thinking through a night with a big round of drinks, there was no way to say who drank more, only who had "a margarita". No outside tester has hit it yet.
- **What we changed:** When two or more people are ticked on an item, the editor now offers **Split by how much each person had**. It shows a "How many [name] had" box for each person, starting at 1. Shares of that item follow those counts, and tax and tip still follow each person's food total. If the receipt lists a quantity, a note says "26 of 26 counted" or warns when the counts don't match. A blank or zero count is refused with a clear message. **Split evenly instead** switches back. When the chat assistant changes who shared an item, that item goes back to an even split. Saved bills without counts work exactly as before.
- **How we checked the fix:** `node tests/check_split.mjs` passed 8 of 8, including the margarita split, the same bill split evenly, and the refusal of a blank count (details in the split-math table above). The assistant check (16 of 16) and online-mode check (15 of 15) still pass. In the browser at 375×812, Claude Code split the sample bill's $18.00 wings 3 / 2 / 1 between A, B and C. Wings shares came out $9.00 / $6.00 / $3.00, totals $27.30 / $23.40 / $19.50, D and E unchanged at $15.60, and the split matched the $101.40 receipt. The counts survived editing and approving. A blank count was refused, and "Split evenly instead" returned everyone to $23.40. The test data was deleted afterward. **Not yet checked:** a real person using it on a real receipt.

## 5. Known limits

*What it still can't do, or does badly. Say it before someone else finds it.*

- Counts must be whole numbers, so "half a pitcher" has to be entered as, for example, 1 and 1 instead of 0.5.
- The chat assistant can change *who* shared an item but not *how many* each person had; doing so resets that item to an even split.
