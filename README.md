# Plata

> **One line:** For anyone who covers the group dinner and has to collect money afterward: snap the receipt, say who had what, and the app works out exactly what each person owes (shared items, tax and tip included) and gets a ready-to-send request for each friend.

- **Team:** Jamie Stuart & William Geiger
- **Product Page:** `https://gen-ai-lab-f26.github.io/Bill-Assistant/`
- **Live app:** [plata-phul.onrender.com](https://plata-phul.onrender.com) (free Render plan; ask the team for the access code; the first visit after a quiet spell takes about a minute)

## Start here

1. **Turn on your Product Page:** Settings → Pages → Deploy from a branch → main → /docs → Save. About a minute later it's live at the address above.
2. **Add your teammates:** Settings → Collaborators and teams → Add people, with the Write role.
3. **Start [`INTENT.md`](./INTENT.md) during Week 5 (November 24):** who it's for, their workflow today, and your riskiest assumption.
4. **Build the smallest version that runs on a real case,** and start testing it early.
5. **Log your checks and testers in [`TEST_LOG.md`](./TEST_LOG.md) as you go,** not the night before.
6. **Keep your Product Page current** in [`docs/index.md`](./docs/index.md). It's plain text: replace everything in [brackets].

## Make your commits count

Everyone on the team commits to this repo on at least two different days every week. It's part of your own grade. Git only knows a commit is yours if it knows who you are, so run this once in your cube or on your laptop, with your own name and the email on your GitHub account:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

If GitHub keeps your email private, use the noreply address it shows under Settings → Emails. Commits you make on GitHub's website count automatically.

## The easiest way to edit

You don't need to install anything. On GitHub, open a file, press the pencil to edit it, then press **Commit changes**. Your Product Page updates about a minute later.

To add your screenshot, open the `docs` folder, choose **Add file → Upload files**, and upload a picture named `demo.png`. It replaces the placeholder.

## Let your agent help

Clone this repo into your cube or onto your laptop, start your agent (Pi, Claude Code or Codex) inside the folder, and try:

- "Read INTENT.md and TEST_LOG.md, then fill in docs/index.md. Don't make anything up: leave a [bracket] wherever we don't have the answer yet."
- "Show me what changed, write a short commit message that says why, then commit and push."

## What's in this repo

| File | What it's for | Hand in? |
| --- | --- | --- |
| [`docs/index.md`](./docs/index.md) | Your public Product Page: pitch, demo, evidence | Its link |
| [`INTENT.md`](./INTENT.md) | Your one-page product brief | Yes |
| [`TEST_LOG.md`](./TEST_LOG.md) | Baseline, five checks, testers, fixes | Yes |
| [`AGENTS.md`](./AGENTS.md) | The rules your agent reads first | |
| [`.env.example`](./.env.example) | Where API keys go. Your real `.env` stays off GitHub. | |

The [Final Project brief](https://www.icerynk.com/c/fa26-tech-ub-41-7w2-001/content/final-project-ai-product-and-demo) in Icerynk has the rubric and the submission box.

## Working from your cube or laptop

```bash
git clone https://github.com/gen-ai-lab-f26/<your-repo>.git
cd <your-repo>
```

Pull before you start (`git pull`), commit when something works, and push when you're done (`git push`). Pushing from your cube asks for your GitHub username and a password: use a personal access token (GitHub → Settings → Developer settings → Personal access tokens), never your GitHub password. Treat the token like a password and keep it out of the repo.

## Running it

Use Python 3.12 or later. The local server uses the Python standard library.

1. From the repo root, run `cp .env.example .env` if you do not already have a `.env` file.
2. In `.env`, set `OPENROUTER_API_KEY` to your [OpenRouter API key](https://openrouter.ai/keys). The default model is `openai/gpt-4.1-mini`. If you set `OPENROUTER_MODEL`, choose a model that accepts images and supports structured outputs. Restart the server after changing either setting.
3. Stop the previous static server if it is running on port 8000, then run `python3 server.py` from the repo root.
4. Open [Plata in Chrome](http://127.0.0.1:8000/). In **New Bill**, choose **Upload receipt** and select a JPEG, PNG, or WebP photo up to 8 MB. **Enter manually** and **Load sample bill** are available without an API key.

**Upload receipt** sends the selected photo to OpenRouter for extraction. Compare the editable fields with the photo before assigning items. A missing tip is left blank for you to confirm. Approval saves the bill data in the current browser. The local server keeps the key in `.env` and handles the photo in memory.

If port 8000 is occupied, run `python3 server.py --port 8001` and open [Plata on port 8001](http://127.0.0.1:8001/). Each port has its own browser storage.

### Testing on a phone

Run `python3 server.py --lan` with your laptop and phone on the same Wi-Fi. The server prints a second address, such as `http://192.168.1.20:8000/`. Open that address on the phone. While `--lan` is on, anyone on the network can use Plata, including receipt uploads billed to your OpenRouter key, so stop the server with Ctrl+C when you finish. Some campus and public networks block devices from reaching each other; a phone hotspot works instead. The phone has its own browser storage, separate from the laptop's.

### Taking a receipt photo

**Take photo** opens the camera on a phone. **Upload receipt** opens the photo library or files. Both send the photo to OpenRouter the same way.

### Profile

The **Profile** tab holds your name, your Zelle email or phone, an optional Venmo username, a default tip percent and how long to wait before payment requests. It is saved in this browser only, with no sign-up or password. With a default tip set, the bill editor shows a **Use my 20% tip** button.

### Payment requests

After you approve a bill you paid, Plata waits for the delay on your profile (5 minutes unless you change it). Then it shows a banner, sends a browser notification if you allowed them, and lists a ready-to-send text for each friend on **Who owes me**, for example "Hi B! Your share of Shared wings dinner is $23.40. You can Zelle me at …". **Text** opens Messages with the text filled in and you press send; Plata never sends messages or moves money itself. The timer only runs while Plata is open in a tab; if it was closed, the requests appear the next time you open it. Browsers allow notifications only on `http://127.0.0.1` or HTTPS, so on a phone using `--lan` you get the banner but no notification.

### Ask Plata (chat assistant)

The round button in the corner opens a chat. Ask about your bills, balances or profile ("Who still owes me?", "Dan didn't have wings"). The server sends your question, your profile, the open bill and up to 30 saved receipts (names, items and amounts) to OpenRouter. The assistant can propose five kinds of change: mark someone paid, undo a payment, change who had an item, set the subtotal, tax, tip or total, and update your profile. The server drops any proposal that doesn't match real receipts, diners or valid values, and the app shows each remaining one as a card you must **Confirm**. The app's own code recalculates every split.

### Splitting by how much each person had

When two or more people share an item, tap **Split by how much each person had** under it and enter a count for each person, for example 12, 7 and 7 of 26 margaritas. Each person pays for their part of that item, and tax and tip follow. If the receipt lists a quantity, Plata shows whether the counts add up to it. **Split evenly instead** goes back to equal shares.

### Checking the split math

Run `node tests/check_split.mjs` (Node 18 or later). It runs the five fixtures from `TEST_LOG.md`, plus three checks of splitting by consumption, against the app's own split functions and prints PASS or FAIL for each. It checks the arithmetic only, not receipt reading or the AI's questions.

Run `python3 tests/check_assistant.py` to check that the chat assistant's server code rejects malformed requests and drops proposed changes that don't match real data. It needs no API key and makes no network calls.

Run `python3 tests/check_server.py` to check online mode: the access code, the brute-force pause, the daily AI limit and the origin checks. It starts the server in memory, needs no API key and makes no network calls.

## Put it online (Render, free)

`render.yaml` sets up a free Render web service that runs `python3 server.py --public`. Online mode needs an access code: without the right code nobody can use AI features, and after 10 wrong codes in 10 minutes a device is paused. AI calls are capped per day (`PLATA_DAILY_LIMIT`, 100 by default). Bills, profiles and receipts stay in each person's own browser; the server stores nothing.

1. At [OpenRouter keys](https://openrouter.ai/keys), set a credit limit on your key (for example $5), so a leaked link can't run up a bill.
2. Sign up at [Render](https://render.com/) with GitHub, choose **New → Blueprint**, and pick this repo. If the repo belongs to an organization, an admin may have to approve Render's access.
3. Render asks for two values. Paste your OpenRouter key into `OPENROUTER_API_KEY` and choose an access code of at least 6 characters for `PLATA_ACCESS_CODE`. Then deploy.
4. Open the `https://plata-….onrender.com` link Render shows, enter the code, and try a receipt.
5. Send testers the link and the code privately. Don't post the code in this repo or on the Product Page.

The free plan sleeps after 15 minutes without visits, so the first visit after a break takes about a minute. Each push to `main` redeploys automatically. On the HTTPS link, phones can get payment-request notifications.
