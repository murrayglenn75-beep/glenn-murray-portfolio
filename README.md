# Glenn Murray | AI Product Engineer

**[Open the portfolio](https://glenn-murray-portfolio.vercel.app/)** · [All case studies](https://glenn-murray-portfolio.vercel.app/projects) · [Résumé](https://glenn-murray-portfolio.vercel.app/resume) · [Contact](https://glenn-murray-portfolio.vercel.app/contact)

I build AI products and agent workflows that keep people in control of important decisions. My background in industrial engineering and AI evaluation shapes how I map workflows, test failures and handle handoffs. I’m based in Ireland and open to hybrid or remote roles.

## Start with these two projects

### AI Authority Kernel (AAK) · Agent security release candidate

I designed an authorization boundary that checks a specific tool request before it can be carried out. The published review material covers request binding, repeat use, rejection and recovery. These checks cover documented local conditions and simulations, not an independently audited production service.

[Case study](https://glenn-murray-portfolio.vercel.app/projects/ai-authority-kernel) · [Source](https://github.com/murrayglenn75-beep/ai-authority-kernel) · [Reviewer quick start](https://github.com/murrayglenn75-beep/ai-authority-kernel/blob/main/docs/REVIEWER_QUICKSTART.md)

### Fluxo · Mobile fintech sandbox

I built a mobile-first demo that lets people check a payment before approving it, then inspect the receipt and Activity. The 45-second recording shows a fictional Pix transfer, explicit approval, a sandbox receipt and one matching entry after reloading Activity. It was recorded on the local [release candidate](https://github.com/murrayglenn75-beep/fluxo/pull/62) at `a466ec6`. The separate public sandbox may run a different build. No real money moves.

[Watch the recorded walkthrough](https://glenn-murray-portfolio.vercel.app/projects/fluxo#transfer-walkthrough) · [Open the public sandbox](https://fluxo-fintech-xi.vercel.app/) · [Source](https://github.com/murrayglenn75-beep/fluxo) · [Reviewer quick start](https://github.com/murrayglenn75-beep/fluxo/blob/main/docs/REVIEWER_QUICKSTART.md)

## More work

The [project catalogue](https://glenn-murray-portfolio.vercel.app/projects) keeps the wider portfolio accessible. For related research, [Brain-AI](https://github.com/murrayglenn75-beep/Brain-AI) makes selected evidence and architectural notes public while retaining the trusted core privately.

## Run this site locally

This repository is the Next.js portfolio site. The projects above live in separate repositories. Use Node.js 22 or later:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Before proposing changes, run `npm run lint`, `npm run build`, `npm exec -- tsc --noEmit` and `node scripts/smoke.mjs`. The smoke checks use the production build and cover the case-study routes, walkthrough media and résumé redirect.
