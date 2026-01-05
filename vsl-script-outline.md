# VSL Script Outline: Godot AI Accelerator

## Based on Cole Gordon's $25M VSL Framework + Hormozi Principles

**Target Length:** 8-12 minutes (low-ticket, direct approach)
**Goal:** Drive clicks to pricing section / checkout
**Tone:** Honest, slightly casual, developer-to-developer

---

## SECTION 1: PATTERN INTERRUPT + HOOK (0:00 - 0:45)

### Pattern Interrupt (0:00 - 0:15)

> "If you've ever asked ChatGPT or Claude to write Godot code... and watched it confidently generate something that crashes the moment you hit play..."
>
> *[Show: AI generating broken code, error message]*
>
> "...then what I'm about to show you is going to change how you build games."

**Why this works:**
- Implies danger/problem (their current workflow is broken)
- Creates recognition ("that's happened to me")
- Promises a new solution

### Hook - Call Out the Audience (0:15 - 0:30)

> "This is for Godot developers — solo devs, hobbyists, anyone building games in Godot 4 — who want to use AI to build faster..."
>
> "...but keep running into the same frustrating problem: **AI doesn't actually understand Godot.**"

**Why this works:**
- Specific avatar (Godot developers using AI)
- Specific circumstance (AI doesn't understand Godot)
- Acknowledges their goal (build faster)

### The Promise (0:30 - 0:45)

> "In the next few minutes, I'm going to show you exactly why AI tools fail at Godot — it's not what you think — and the simple fix that makes AI write code that actually works on first paste."
>
> "No more debugging hallucinations. No more Godot 3 vs 4 confusion. Just working code, so you can focus on designing your game instead of fixing AI mistakes."

**Why this works:**
- Benefit of watching (learn the fix)
- Outcome promise (code that works, focus on design)
- Time investment is clear (next few minutes)

---

## SECTION 2: PROBLEM AGITATION (0:45 - 2:30)

### Establish the Dream (0:45 - 1:15)

> "Here's what we all want: You describe what you need — a player controller, a save system, a menu — and AI writes it. You paste it in, hit play, it works. You iterate. You ship your game."
>
> "That's the dream. AI as your coding partner, handling the tedious stuff while you focus on the creative parts — the game design, the feel, the things that make YOUR game special."

### The Reality (1:15 - 2:00)

> "But here's what actually happens..."
>
> *[Show: AI generating Godot 3 syntax]*
>
> "You ask for a simple character controller and AI gives you `KinematicBody2D` — which doesn't exist in Godot 4. It's `CharacterBody2D` now."
>
> "You ask for signals and it writes `connect('signal_name', self, 'method')` — that's the old syntax. Godot 4 uses `signal_name.connect(method)`."
>
> "You ask for file handling and it uses `File.new()` — which was renamed to `FileAccess` two years ago."
>
> *[Show: Multiple error messages]*
>
> "And the worst part? AI is **confident** about all of this. It doesn't tell you it's wrong. You have to figure it out yourself."

### Quantify the Pain (2:00 - 2:30)

> "So instead of building your game, you're debugging AI output. Googling syntax changes. Cross-referencing documentation."
>
> "I've talked to developers who spend **more time fixing AI code than it would take to write it themselves.** That's not a productivity tool — that's a productivity trap."
>
> "And it's not your fault. It's not even AI's fault. There's a specific reason this happens..."

---

## SECTION 3: THE MECHANISM - WHY AI FAILS (2:30 - 4:00)

### Reveal the Root Cause (2:30 - 3:15)

> "Here's what nobody tells you about AI and Godot:"
>
> "AI models like Claude and GPT are trained on code from the internet. Python, JavaScript, C++ — billions of lines. They know those languages inside and out."
>
> "But GDScript? It's a tiny fraction of their training data. And most of that data is from **Godot 3**, which is fundamentally different from Godot 4."
>
> "So when you ask AI for Godot code, it's not lying to you — it's guessing based on limited, outdated information."
>
> "The syntax changed. The node names changed. The API changed. AI doesn't know this. It can't know this."

### The Insight (3:15 - 3:45)

> "But here's the key insight — and this changed everything for me:"
>
> "AI isn't stupid. It's just missing **context**."
>
> "If you give AI the right information — what changed between Godot 3 and 4, what the correct syntax is, what patterns actually work — it writes better code. Dramatically better."
>
> "The problem isn't AI. The problem is the gap between what AI knows and what Godot 4 requires."

### Bridge to Solution (3:45 - 4:00)

> "So I asked myself: what if we could close that gap? What if we could teach AI everything it needs to know about Godot 4 — before it writes a single line of code?"
>
> "That's exactly what I built."

---

## SECTION 4: THE SOLUTION - INTRODUCE THE OFFER (4:00 - 6:00)

### Introduce the Product (4:00 - 4:30)

> "It's called the Godot AI Accelerator."
>
> "At its core, it's a context file — over 2,000 lines of Godot 4 knowledge, syntax rules, anti-patterns, and best practices. You drop it into your project, and AI suddenly understands Godot."
>
> "Works with Claude, Cursor, Copilot, ChatGPT — any AI tool that accepts context."
>
> "But it's more than just a context file..."

### The Three Pillars (4:30 - 5:30)

> "The Accelerator has three parts that work together:"
>
> **"First: The AI Context System."**
> "This is the foundation. Everything AI gets wrong about Godot, documented and corrected. Signal syntax, export annotations, node renames, API changes — all of it."
>
> "When AI sees this context, it stops hallucinating. It writes Godot 4 code correctly, first try."
>
> **"Second: The Template Library."**
> "Six production-ready systems that every game needs: state machine, save/load, scene manager, audio manager, input system, UI framework."
>
> "These aren't tutorials. They're working code you can drop into your project today. And here's the key — when AI sees clean, typed GDScript in your project, it writes better code to match. Your codebase improves over time, not degrades."
>
> **"Third: The Video Course."**
> "This teaches you how to actually work with AI for game development. When to use it, when not to. How to prompt effectively. How to debug when things go wrong."
>
> "Because I don't want you copying code you don't understand. I want you building skills that let you ship games — confidently."

### The Outcome (5:30 - 6:00)

> "Put it together and here's what you get:"
>
> "AI that writes Godot code correctly. Systems that save you 40+ hours of boilerplate. Skills to debug, extend, and ship with confidence."
>
> "You stop being an AI debugger. You start being a game designer who happens to use AI."
>
> "That's what the Accelerator does."

---

## SECTION 5: PROOF + CREDIBILITY (6:00 - 7:00)

### Show It Working (6:00 - 6:30)

> *[Show: Before/after demo]*
>
> "Let me show you what this looks like in practice."
>
> "Here's what AI generates without the context file... *[show broken code]*"
>
> "And here's the same prompt with the Accelerator loaded... *[show working code]*"
>
> "Same AI. Same prompt. Completely different result."

### Social Proof / Results (6:30 - 7:00)

> "This is what developers are telling us:"
>
> *[Show testimonial 1 - if available]:*
> "'The context file alone saved me X hours on my first project...'"
>
> *[Show testimonial 2 - if available]:*
> "'AI went from 50% broken to 90% usable...'"
>
> "And we're just getting started. The system is updated with every Godot release."

**Note:** If no testimonials yet, replace with:
> "I've spent over 100 hours testing this across real projects — documenting every failure mode, every edge case, every gotcha. So you don't have to."

---

## SECTION 6: THE OFFER + VALUE STACK (7:00 - 9:00)

### What's Included (7:00 - 7:45)

> "Here's exactly what you get with the Godot AI Accelerator:"
>
> "**The AI Context System** — 2,000+ lines covering every Godot 4 syntax change, anti-patterns, and best practices. Normally I'd price this at $149 for the research alone."
>
> "**The Template Library** — six production-ready systems. State machine, save/load, scene manager, audio manager, input system, UI framework. Similar asset packs sell for $200-400. We're including $297 worth of code."
>
> "**The Video Course** — complete training on AI-assisted game development. Setup to shipping. Comparable courses are $197."
>
> "**Community Access** — private Discord, help when you're stuck, accountability."
>
> "**Lifetime Updates** — every Godot release, you get updated files free. Forever."

### The Value Stack (7:45 - 8:15)

> "Add it up:"
>
> - "AI Context System: $149"
> - "Template Library: $297"
> - "Video Course: $197"
> - "Community + Updates: $97"
>
> "That's **$740** if you bought these separately."
>
> "But you're not paying $740."

### The Price Reveal (8:15 - 8:45)

> "The Pro tier — which includes everything I just mentioned — is **$149**."
>
> "One time. No subscription. Lifetime access."
>
> "That's less than a few hours of freelance work. Less than most Udemy courses. And you get the course, the templates, AND the AI system."
>
> "If you just want the context files to start, Starter is $49."
>
> "And if you want hands-on guidance — live Q&A, office hours, priority support — Premium is $349."

---

## SECTION 7: OBJECTION HANDLING (8:45 - 9:30)

### Address Top Objections (8:45 - 9:30)

> "Now, you might be thinking..."
>
> **"'I can just write my own context file.'"**
> "You absolutely can. But this represents 100+ hours of research, testing, and iteration. Is your time worth $49? Or would you rather skip to the part where AI actually works?"
>
> **"'AI will make me a worse programmer.'"**
> "That's why we include the course. You learn WHY the code works, not just how to paste it. Build real understanding, not dependency."
>
> **"'What if it doesn't work for me?'"**
> "30-day money-back guarantee. No questions asked. Try it, use it, and if it doesn't improve your workflow, email us for a full refund."
>
> **"'What about Godot 5?'"**
> "Lifetime updates. When Godot 5 releases, you get updated files free. Your purchase never expires."

---

## SECTION 8: GUARANTEE + RISK REVERSAL (9:30 - 10:00)

### The Guarantee (9:30 - 10:00)

> "Let me make this simple:"
>
> "Try the Godot AI Accelerator for 30 days. Use the context files. Explore the templates. Watch the course."
>
> "If it doesn't help you build faster — if AI doesn't write better Godot code — just email us. Full refund. No questions, no hassle."
>
> "I'm not interested in keeping money from people it doesn't help. I want you shipping games. That's the goal."

---

## SECTION 9: FINAL CTA (10:00 - 10:30)

### Call to Action (10:00 - 10:30)

> "So here's what to do next:"
>
> "Click the button below to choose your tier."
>
> "Starter at $49 if you just want the context files."
>
> "Pro at $149 for the complete system — templates, course, everything."
>
> "Premium at $349 if you want hands-on guidance."
>
> "One-time purchase. Lifetime access. 30-day guarantee."
>
> *[Show: Pricing tiers]*
>
> "Stop debugging AI hallucinations. Start focusing on what matters — making your game great."
>
> "I'll see you inside."
>
> *[End card: Button to pricing + trust badges]*

---

## OPTIONAL: URGENCY SECTION (if using launch pricing)

*Insert after price reveal, before objection handling:*

> "And if you're watching this during launch week, there's something you should know:"
>
> "Right now, Pro is available at founder's pricing — $99 instead of $149. But that's only for the first 100 buyers."
>
> *[Show: Counter or spots remaining]*
>
> "Once those spots are gone, price goes up and stays up. So if you're serious about this, don't wait."

---

## VSL PRODUCTION NOTES

### Visual Style
- Clean, minimal backgrounds (dark theme matching landing page)
- Screen recordings showing real AI interactions
- Code examples with syntax highlighting
- Talking head sections for credibility/connection
- Motion graphics for value stack / pricing

### Pacing
- Fast cuts during problem agitation
- Slower, more deliberate during solution reveal
- Quick pacing during value stack
- Calm, confident during CTA

### On-Screen Text
- Key phrases highlighted as spoken
- Numbers animated during value stack
- Guarantee text displayed prominently
- CTA button persistent in final section

### Music/Audio
- Subtle tension music during problem section
- Uplifting shift during solution reveal
- Confident, energetic during offer
- Minimal/none during CTA (focus on message)

---

## FRAMEWORK REFERENCE

This script follows Cole Gordon's VSL structure:

1. **Pattern Interrupt** — Break their mental script
2. **Hook** — Call out the specific audience
3. **Promise** — What they'll get from watching
4. **Salt the Lead** — Tease the benefits
5. **Problem Agitation** — Make them feel the pain
6. **Mechanism** — Why your solution is different
7. **Solution/Offer** — What you're selling
8. **Proof** — Show it works
9. **Value Stack** — Build perceived value
10. **Objection Handling** — Remove barriers
11. **Guarantee** — Reverse risk
12. **CTA** — Tell them what to do

Combined with Hormozi's Value Equation:
- **Dream Outcome**: Ship your game, focus on design
- **Perceived Likelihood**: Proof + guarantee
- **Time Delay**: Instant access, immediate results
- **Effort & Sacrifice**: Drop-in solution, no setup

---

## SOURCES

- [Cole Gordon's $25M VSL Framework](https://closers.io/the-25-million-vsl-framework/)
- [VSL Script Template - Roezan](https://www.roezan.com/post/vsl-script-template)
- [Hormozi Value Equation](https://medium.com/@bruce_martinus/you-should-be-using-the-alex-hormozi-copywriting-formula-c45477a54104)
- [Video Sales Letter Best Practices](https://www.jasper.ai/blog/video-sales-letter)

---

*Draft v1 — January 2026*
