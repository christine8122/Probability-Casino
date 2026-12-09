# The Probability Casino

An interactive website that teaches probability through casino games. Made as a math final project.

## Tables

| Table | Game | Concepts |
|---|---|---|
| 1 | Coin Flip | Basic probability, Law of Large Numbers, Gambler's Fallacy |
| 2 | Double Dice | Sample spaces, probability distributions |
| 3 | Card Draw | Addition rule ("or"), multiplication rule ("and"), with vs. without replacement |
| High Roller | Monty Hall | Conditional probability |
| Cashier | Quiz | 10 questions covering everything |

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, click **Add New → Project** and import the repo.
3. Vercel auto-detects Vite. Keep the defaults (build command `npm run build`, output folder `dist`) and click **Deploy**.

Built with React + Vite. No other libraries are used; the charts are plain SVG.
