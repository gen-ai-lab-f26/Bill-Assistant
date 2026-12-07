# INTENT.md: one-page product brief

**Product:** Bill Assistant · **Team:** William Geiger and Jamie Stuart · **Product Page:** [Bill Assistant](https://gen-ai-lab-f26.github.io/Bill-Assistant/)

## 1. Who is it for?

- **The person: Mateo A., an NYU friend who often puts their card down for group dinners and handles reimbursements afterward.
- **How you'll reach them to test:** We'll text them directly and ask them to bring a receipt from a recent dinner they paid for. We'll watch them try the prototype without coaching before December 8.

## 2. Their workflow today, and with your product

- **Today (before):** After dinner, the payer works out who ordered what, calculates each share including tax and tip, texts friends what they owe, and checks who has paid.
- **With your product (after):** The payer uploads a receipt and describes who ordered or shared each item. The AI reads the receipt and asks about missing details that affect the split. The app calculates each share and shows an editable breakdown. The payer approves the amounts, copies and sends the drafted texts, and marks friends as paid as reimbursements come in.

## 3. Your core claim

Given the same receipt and order details, the payer can produce accurate, ready-to-send reimbursement texts faster with Bill Assistant than with plain AI chat.

## 4. Why not just use a plain AI chat?

Bill Assistant keeps the receipt, item assignments, balances, and message drafts linked. If the payer changes who shared the wings, the app recalculates the affected shares and updates the drafts. Code checks that everyone's shares, including the payer's, add up to the receipt total.

When the payer reopens the bill, the app shows who still owes money and prompts them to follow up. The agent can draft a friendly reminder using the saved balance.

## 5. Where a person checks the AI

The payer reviews the extracted prices, item assignments, tax, tip, and per-person totals before approving the split. They can edit each draft before sending it themselves. They mark payments as received.

## 6. What one run costs

**Observed OpenRouter cost was $0.00 per completed bill.** On December 7, 2026, we ran 10 synthetic bills through Plata’s existing page and server in an isolated DOM test environment. The bills included individual orders and shared items. All 10 reached approved payment drafts. Each model response came from `nvidia/nemotron-3.5-super-vl:free` with fallback disabled.

### How we calculated the paid estimate

1. **Measure usage.** We recorded the input tokens, output tokens, and charge from each OpenRouter response. The 10 bills used **11,721 input tokens and 44,644 output tokens across 21 requests**. This includes 10 receipt reads and 11 question-plan requests, including one rejected question plan and its successful retry. Plata built the initial drafts in code with zero model calls. One optional AI follow-up was measured separately. It used 124 input and 547 output tokens and cost $0.00 on the free model.
2. **Apply published paid rates.** Crusoe lists **$0.10 per million input tokens** and **$0.40 per million output tokens** for paid NVIDIA Nemotron 3.5 Super VL. At those rates, the measured input would cost $0.0011721 and the output would cost $0.0178576, for **$0.0190297 across all 10 bills**. The estimate uses the reported input totals for the receipt images and text. Crusoe lists no separate per-image fee. [Crusoe pricing](https://www.crusoe.ai/cloud/pricing) · [OpenRouter provider rates](https://openrouter.ai/nvidia/nemotron-3.5-super-vl)
3. **Divide by completed bills.** Dividing $0.0190297 by 10 gives **about $0.00190 per completed bill**. This is an estimate based on the measured free-model usage. Paid-provider token counts may differ.

**Monthly projection for 50 users.** At four bills each, 200 bills would use about **420 model requests per month** before optional follow-ups. Estimated model usage is **$0.00 on the free endpoint** or **$0.38 at Crusoe’s paid rates**. One Render Free web service adds **$0.00 within its allowances**, for combined totals of **$0.00 or $0.38 per month**. Render allows 750 free instance hours per workspace per month and spins down idle services after 15 minutes. OpenRouter’s free variants allow 20 requests per minute and typically 50 per day, with a higher daily limit for qualifying accounts. Plata’s hosted configuration also caps AI calls at 100 per day. [OpenRouter rate limits](https://openrouter.ai/docs/api_reference/limits) · [Render Free plan](https://render.com/docs/free)

## 7. Your first 50 users

We'll start with the first tester's dinner group, then recruit people who regularly cover group checks through NYU friends, roommates, and club group chats. We'll ask each early user to try the app on a real dinner and share it with another friend who usually pays for the table.

## 8. Not building (yet)

- Automatic messaging or payment processing.
- Phone tapping, rideshare splits, or shared groceries.
- Personalized budgeting nudges.

## 9. Riskiest assumption

The payer can remember enough about who ordered what to resolve the split in one or two quick follow-ups. We'll test this first with a real dinner receipt that includes shared items and drinks at different prices.
