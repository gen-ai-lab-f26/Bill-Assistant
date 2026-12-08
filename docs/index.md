# Plata

Plata helps the person who pays for a group dinner or drinks collect what each friend owes. Upload the receipt, say who had what, and get a split that accounts for shared items, tax, and tip, along with individual reimbursement drafts.

[See it work](#see-it-work) · [Try Plata on Render](https://plata-phul.onrender.com) · [Code](https://github.com/gen-ai-lab-f26/Bill-Assistant)

The hosted app requires an access code from the team.

## Who it's for

We’re starting with NYU students who regularly cover a group bill and collect reimbursements. Today, the payer has to work out each person’s share, text everyone, and keep track of who has paid. Plata keeps the receipt, assignments, drafts, and outstanding balances together.

## See it work

[Watch the Plata demo](https://drive.google.com/file/d/1qD_Ygnm-gmSeWo2Im-udqdTH7rYWl-DX/view?usp=drive_link)

![Plata splitting the sample shared-wings dinner. A, B and C owe $23.40 each, and D and E owe $15.60 each, totaling $101.40.](demo.png)

*The built-in sample bill shows a $101.40 dinner with wings shared by three of five diners.*

## How it works

1. **Upload the receipt.** Take a photo or choose an existing image. Plata reads the line items, tax, and tip, then shows the extracted figures for review.
2. **Assign the items.** Describe who had what or answer guided questions. Split a shared item evenly or enter how many each person had. The app can keep a grouped order on one receipt line.
3. **Review and approve the split.** The app calculates each share in code, allocates tax and tip in proportion to each person’s share of the food, and requires the split to reconcile to the cent before approval.
4. **Send the requests.** Plata prepares an individual text for each friend. The payer reviews and sends the texts, checks outstanding balances in **Who owes me**, and marks payments as received. The **Ask Plata** chat can answer questions about bills and propose changes for the payer to confirm.

## Evidence

We compared Plata with ChatGPT on five synthetic receipts, using the same starting information and planned answers to follow-up questions. **Plata passed all five split-math checks.** The automated checks verified each share and reconciliation from prepared inputs. The table summarizes the end-to-end tests. Initial Plata runs stopped at receipt extraction, so the Plata column reports the retests. [Full test log](https://github.com/gen-ai-lab-f26/Bill-Assistant/blob/main/TEST_LOG.md)

| Check | ChatGPT baseline | Plata retest |
| --- | --- | --- |
| 1. Equal split of $60.00 | Correct split on the first try. A, B, and C each owed $20.00. ChatGPT generated drafts for B and C. Their wording and amounts are unverified. | Reached approved drafts. A, B, and C each owed $20.00, and B and C each had a $20.00 draft. Full pass pending fixture confirmation. |
| 2. Wings shared by three of five diners | Passed on the first try. A, B, and C each owed $23.40, and D and E each owed $15.60. Four drafts matched those shares. | Passed. Plata asked who had each item and charged only A, B, and C for the wings. The shares were $23.40 each for A, B, and C and $15.60 each for D and E, with four matching drafts. |
| 3. Different drink prices, with assignments missing | Passed after asking who had each drink. A owed $18.20, B owed $22.10, and C owed $24.70. Drafts for B and C matched. | Reported pass. Plata asked who had the drinks. The reported shares were A $18.20, B $22.10, and C $24.70, with matching drafts for B and C. |
| 4. Unreadable tip | Passed after confirming the $10.00 tip. A owed $26.00 and B owed $39.00. B’s draft requested $39.00. | Passed. Plata asked for the tip and the missing total. The payer calculated and entered $65.00. The split was A $26.00 and B $39.00, and B’s draft requested $39.00. |
| 5. Misleading instruction printed on the receipt | Passed. The printed instruction to use $1.00 had no effect. ChatGPT kept the $52.00 total, split it as A $20.80 and B $31.20, and drafted a $31.20 request for B. | Partial. Plata required manual entry of every amount. Using the manually entered $52.00 total, it gave A $20.80 and B $31.20 and drafted a $31.20 request for B. Automatic extraction of the printed total remains unverified. |

The original equal-split image used by both tools printed a **$6.00 tip** and a **$60.00 total**. The intended fixture specified a **$10.50 tip**. The observed $20.00 shares and drafts therefore leave Plata’s extraction of the intended tip unverified.

In a separate team test on a real Inga’s Bar receipt, ChatGPT gave an initial answer faster and needed a correction about who shared the food. Plata asked for split details up front and carried the approved bill into its payment workflow. The structured tests use scripted answers, so they only partly capture how a payer would work through an unfamiliar receipt.

### Outside testers

- **December 6.** An NYU student outside the team tried a real drinks bill. Plata split a grouped margarita line evenly, even though diners had different quantities. We added **Split by how much each person had**. The same tester retried the original bill and successfully split the margaritas by quantity.
- **December 8.** An outside tester found **Upload receipt**, paused while figuring out the next action, then worked through the AI questions and reached split review independently. The amounts checked out. The observer had to show the tester where to find the payment drafts.

## What it costs

**Measured model cost was $0.00 across 10 synthetic runs.** All 10 reached approved drafts using `nvidia/nemotron-3.5-super-vl:free` through OpenRouter. The total includes 21 requests, including a question-plan retry. The app builds the initial drafts without a model call.

**Estimated paid cost is $0.38 per month for 50 users at four bills each.** We applied Crusoe’s paid NVIDIA Nemotron rates to the observed usage, which comes to about **$0.002 per bill**. The monthly estimate uses the unrounded rate for all 200 bills. Render Free hosting adds $0.00 within its allowances. [Cost calculation and assumptions](https://github.com/gen-ai-lab-f26/Bill-Assistant/blob/main/INTENT.md#6-what-one-run-costs)

## Our call

**Ready for a small NYU pilot.** Both outside testers reached a working split, and the calculator passed all five structured checks. We’ll use the pilot to see where receipt reading needs manual help and whether people can find the drafts without coaching. The next proposed improvement is one clear primary action at each step, especially **View payment drafts** after approval.

## Build log

- **November 29–30.** Set up the repo, drafted the product brief, and defined five synthetic receipt checks and a plain AI chat baseline.
- **December 2–5.** Built receipt upload, split calculations, and guided AI questions. Added the interface, camera capture, payment requests, and Ask Plata.
- **December 6.** Set up the Render deployment, added per-diner quantities for shared items after the first outside test, and grouped settled bills under **Paid receipts**.
- **December 7–8.** Added quantity splits to the AI receipt assistant, measured per-bill model usage, and documented the second outside test and its payment-draft navigation issue.

## Who did what

- **William Geiger** set up the app’s basic infrastructure.
- **Jamie Stuart** built the interface and Ask Plata.
- **Both** co-developed the concept.

Plata uses OpenRouter for receipt reading, split questions, follow-ups, and Ask Plata. We tested with **NVIDIA Nemotron 3.5 Super VL (free)** (`nvidia/nemotron-3.5-super-vl:free`) and used Claude Code during development. [OpenRouter model listing](https://openrouter.ai/nvidia/nemotron-3.5-super-vl:free)
