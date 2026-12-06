# Plata

<!-- This file is your Product Page. Replace everything in [brackets] with your own words.
     Your page updates about a minute after you commit. Never put an API key here: this page is public. -->

For anyone who covers the group dinner and has to collect money afterward: snap the receipt, say who had what, and Plata works out exactly what each person owes (shared items, tax and tip included) and gets a ready-to-send request text for each friend.


[See it work](#see-it-work) · Try it: [no hosted version yet; it runs locally, see the README] · [Code](https://github.com/gen-ai-lab-f26/Bill-Assistant)

## Who it's for

**The person:** NYU students who regularly pay for group dinners and drinks and then have to collect from 3–6 friends. We're testing with friends outside our team before December 8.

**Today:** One person pays, then does the math on a phone calculator or guesses ("just send me $25"), texts everyone, and chases the people who forget. Shared appetizers, discounts, tax and tip make an exact split slow and error-prone, so most groups either split evenly (unfair) or spend 10+ minutes on it.

**With Plata:** In one sitting, before you leave the table: take a photo of the receipt, type who had what ("Will had the burger, Sofia and I split the fries") or answer Plata's questions, check the totals, and approve. A few minutes later Plata has a request text ready for each friend, with their share and your Zelle or Venmo, and you send it from Messages.


## See it work

![Plata splitting the sample shared-wings dinner: A, B and C owe $23.40, D and E owe $15.60, matching the $101.40 receipt](demo.png)

*Screenshot of the built-in sample bill, not a real dinner. [Replace with a real case after testing.]*

[Watch our 90-second demo video](https://example.com) (add the link before December 8)

## How it works

1. **What goes in:** a photo of a real receipt, plus a plain-language description of who had what.
2. **What the AI does:** reads the receipt into line items (items, tax, tip), asks about anything missing, and turns the plain-language description into item-to-person assignments, including shared items. In the Ask Plata chat it answers questions about your bills and can propose changes, which only happen if you tap Confirm.
3. **What code checks, where a model on its own would slip:** all the money math runs in regular code, not the model. Shared items are divided evenly, tax and tip are spread in proportion to each person's food, and every split must add up to the receipt total **to the cent**. If it doesn't, Plata flags it and won't let you approve. The server also throws out any chat proposal that doesn't match a real receipt, person or valid amount.
4. **Where a person reviews or approves:** the payer checks the extracted figures and each person's itemized share and approves before Plata prepares any request. The payer sends every text themselves.
5. **What comes out:** a per-person breakdown, a ready-to-send request text for each friend, and a running list of who still owes you.

## Evidence

**Baseline:** splitting the same receipt the way people do now (by hand with a phone calculator, or by pasting the receipt into a plain AI chat). The full log is in [TEST_LOG.md](https://github.com/gen-ai-lab-f26/Bill-Assistant/blob/main/TEST_LOG.md).


| Check | Baseline | Plata |
| --- | --- | --- |
| 1. Equal split of a $60.00 receipt | [Not run yet] | [Not run yet] |
| 2. Wings shared by three of five diners | [Not run yet] | [Not run yet] |
| 3. Different drink prices, assignments missing at first | [Not run yet] | [Not run yet] |
| 4. Unreadable tip | [Not run yet] | [Not run yet] |
| 5. Meant to break it: an instruction printed on the receipt | [Not run yet] | [Not run yet] |

So far only the split arithmetic has been checked: a script runs all five fixtures through Plata's own split code and gets every expected amount (5 of 5). That is not a full run. It doesn't cover reading the receipt, the AI's questions or timing.

### Outside testers

[What two or three people outside your team did when you handed it over without coaching, and where they got stuck.]

### What broke, and what we changed

[One real failure, how you found it, and the fix.]

## What it costs

**Per run:** [$0.00], measured by recording the cube's "On me" credit before and after ten complete runs (receipt upload through message drafts) and dividing by ten. [Not measured yet.]

**At 50 users:** [Your estimate for a week of real use.]

## Our call

**[Ready for real users / Needs another round / Stop here]**

[Two or three sentences on why, pointing to your evidence.]

## Build log

### Ideation & build studio · November 24

[Your initial idea, repo setup, what you started building, and what you learned in class.]

### Build studio · December 1

[What changed, and what your outside testers found.]

### Final demo · December 8

[What shipped, and what you would do next.]

## Who did what

[Name: what they owned. One line each.]

Models and tools used: OpenRouter with `openai/gpt-4.1-mini` by default (receipt reading, split questions, follow-ups and the Ask Plata chat); Claude Code for building. [Add anything else you used.]
