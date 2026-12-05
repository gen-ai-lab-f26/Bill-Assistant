# Plata

<!-- This file is your Product Page. Replace everything in [brackets] with your own words.
     Your page updates about a minute after you commit. Never put an API key here: this page is public. -->

For anyone who covers the group dinner and has to collect money afterward: snap the receipt, say who had what, and Plata works out exactly what each person owes (shared items, discounts, tax and tip included) and sends them the request.


[See it work](#see-it-work) · [Try it](https://example.com) · [Code](https://github.com/gen-ai-lab-f26/your-repo)

## Who it's for

**The person:** NYU students who regularly pay for group dinners and drinks and then have to collect from 3–6 friends. We're testing with friends outside our team before December 8.

**Today:** One person pays, then does the math on a phone calculator or guesses ("just send me $25"), texts everyone, and chases the people who forget. Shared appetizers, discounts, tax and tip make an exact split slow and error-prone, so most groups either split evenly (unfair) or spend 10+ minutes on it.

**With Plata:** In one sitting, before you leave the table: take a photo of the receipt, type or say who had what ("Will had the burger, Sofia and I split the fries"), check the totals, and send everyone a request with their itemized share.


## See it work

![Plata splitting the sample shared-wings dinner: A, B and C owe $23.40, D and E owe $15.60, matching the $101.40 receipt](demo.png)

*Screenshot of the built-in sample bill, not a real dinner. [Replace with a real case after testing.]*

[Watch our 90-second demo video](https://example.com) (add the link before December 8)

## How it works

1. **What goes in:** a photo of a real receipt, plus a plain-language description of who had what.
2. **What the AI does:** reads the receipt into line items (items, discounts, tax, tip) and turns the plain-language description into item-to-person assignments, including shared items.
3. **What code checks, where a model on its own would slip:** all the money math runs in regular code, not the model. Shared items are divided evenly, discounts, tax and tip are spread proportionally, and every split must add up to the receipt total **to the cent**. If it doesn't, Plata flags it instead of sending.
4. **Where a person reviews or approves:** the payer sees each person's itemized share and approves before any request goes out.
5. **What comes out:** a per-person breakdown and a payment request for each friend.

## Evidence

**Baseline:** splitting the same receipt the way people do now (by hand with a phone calculator, or by pasting the receipt into a plain AI chat). The full log is in [TEST_LOG.md](https://github.com/gen-ai-lab-f26/Bill-Assistant/blob/main/TEST_LOG.md).


| Check | Baseline | [Product name] |
| --- | --- | --- |
| [Check 1] | [Pass or fail] | [Pass or fail] |
| [Check 2] | [Pass or fail] | [Pass or fail] |
| [Check 3] | [Pass or fail] | [Pass or fail] |
| [Check 4] | [Pass or fail] | [Pass or fail] |
| [Check 5, meant to break it] | [Pass or fail] | [Pass or fail] |

### Outside testers

[What two or three people outside your team did when you handed it over without coaching, and where they got stuck.]

### What broke, and what we changed

[One real failure, how you found it, and the fix.]

## What it costs

**Per run:** [$0.00], measured by [how you measured it].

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

Models and tools used: [List them.]
