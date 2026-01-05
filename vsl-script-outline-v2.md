# VSL Script Outline V2: Godot AI Accelerator

## Personalized Version with Founder Story + Deep Problem Breakdown

**Target Length:** 12-15 minutes
**Approach:** Direct, founder-led, developer-to-developer
**Tone:** Honest, technical credibility, "I figured this out so you don't have to"

---

## SECTION 1: PATTERN INTERRUPT + HOOK (0:00 - 0:30)

### Pattern Interrupt (0:00 - 0:15)

> "If you've ever asked Claude or ChatGPT to write Godot code... and watched it confidently generate something that crashes the moment you hit play..."
>
> *[Show: AI generating broken code, Godot error message]*
>
> "...then what I'm about to show you is going to change how you build games."

### Hook - Call Out the Audience (0:15 - 0:30)

> "This is for Godot developers — solo devs, hobbyists, small teams — anyone building games in Godot 4 who wants to use AI to move faster..."
>
> "...but keeps running into the same problem: AI doesn't actually understand how to build games."

---

## SECTION 2: YOUR STORY - CREDIBILITY (0:30 - 1:30)

### Who You Are (0:30 - 0:50)

> "Quick bit about me: I'm [Name] — developer, designer, cofounder of What's-In-The-Box, a tiny indie game studio."
>
> "We released our first game in 2025. We've got two more demos on the way."
>
> *[Show: Quick clip of your shipped game]*

### The Origin (0:50 - 1:15)

> "When I started that first game, I was excited about AI coding. Everyone was talking about how it would speed up development. So I dove in."
>
> "And I hit a wall."
>
> "AI kept generating broken code. Mixing up Godot 3 and 4 syntax. Hallucinating functions. I spent more time fixing AI output than it would've taken to write the code myself."
>
> "I almost gave up on AI entirely."

### The Breakthrough (1:15 - 1:30)

> "But instead, I got curious. I started documenting every mistake AI made. I figured out WHY it was failing. And I built systems to fix it."
>
> "It transformed our workflow. We shipped our game. And now I want to share what we learned — because it's been that impactful."

---

## SECTION 3: THE DREAM VS. REALITY (1:30 - 2:30)

### The Dream (1:30 - 1:50)

> "Here's what we all want:"
>
> "You describe what you need — a player controller, a save system, a menu. AI writes it. You paste it in, hit play, it works. You iterate fast. You ship your game."
>
> "AI handles the tedious code. You focus on the creative parts — the game design, the feel, the things that make YOUR game special."
>
> "That's the dream."

### The Reality (1:50 - 2:15)

> "But here's what actually happens:"
>
> *[Show: Frustrating dev moments]*
>
> "You ask for a main menu. AI builds something that looks fine in the editor — then completely breaks when you resize the window. Elements overlapping, buttons off-screen, text clipped."
>
> "You ask for a player controller. It works... until you add jumping and attacking. Then the states get tangled. You're stuck in a jump-attack loop you can't escape."
>
> "You ask for a save system. It saves. But when you load, half your game state is missing. Or corrupted. Or crashes."
>
> "You ask for background music with crossfade. You get audio players spawning every frame until your game freezes."
>
> *[Show: Each problem visually]*
>
> "AI doesn't tell you it's wrong. It hands you broken code with complete confidence. And you don't find out until you're deep into testing."

### The Rut (2:15 - 2:30)

> "And here's the worst part — when you try to fix it, AI gets into a rut."
>
> "You explain the problem. It gives you the same broken approach with different variable names. You go back and forth for 30 minutes. End up with messier code than when you started."
>
> "That's not AI assistance. That's AI obstruction."

---

## SECTION 4: WHY AI FAILS AT GAME DEV (2:30 - 4:00)

### The Real Reasons (2:30 - 3:15)

> "So why does this happen? It's not just Godot syntax — it goes deeper than that."
>
> **"First: Games are underrepresented in AI training data."**
>
> "AI models are trained on code from the internet. Web apps, APIs, scripts — billions of lines. But game code? Way less. And Godot specifically — it's open source, but there's almost no production game code publicly available for models to learn from."
>
> **"Second: Games don't have 'standard best practices.'"**
>
> "Web apps are cookie-cutter. REST API, database, frontend — there's a playbook. Games are wildly different from each other. The 'right way' to build a platformer vs. an RPG vs. a puzzle game — completely different architectures. AI doesn't have a template to follow."
>
> **"Third: Games need constant human feedback."**
>
> "AI can write code that compiles. But does the jump feel right? Is the UI readable? Is the timing satisfying? Games require iteration and feel-testing that AI simply can't do."

### The Godot-Specific Problem (3:15 - 3:45)

> "And this is especially true for Godot."
>
> "Unity and Unreal have massive commercial games with documentation, tutorials, forums — decades of it. AI has seen a lot of that code."
>
> "Godot is newer. Growing fast, but the ecosystem is smaller. There just isn't as much production Godot code for AI to learn from."
>
> "So when you ask AI for help with Godot, it's working with less data, less standardization, and patterns borrowed from other engines that don't translate."

### The Result (3:45 - 4:00)

> "This is why AI coding in Godot feels hard and buggy. It's not you. It's not even the AI's fault, really."
>
> "It's a gap — between what AI knows and what game development actually requires."
>
> "And once I understood that, I knew we could fix it."

---

## SECTION 5: SPECIFIC PROBLEM AREAS - THE DEEP DIVE (4:00 - 7:00)

### Intro (4:00 - 4:15)

> "Let me show you exactly where AI breaks down in Godot — the specific areas where, if you don't have a solution, you'll think AI coding is just fundamentally broken."
>
> "These are the problems we solved."

---

### Problem 1: UI Design & Screen Positioning (4:15 - 4:45)

> **"First: UI Systems."**
>
> "Godot's UI system is... idiosyncratic. Containers, anchors, margins, size flags — it's powerful, but the documentation doesn't explain it in a way AI can understand."
>
> "Even if you tell AI to read the docs, it produces broken layouts. Buttons that don't resize. Menus that overlap. Elements that fly off screen on different resolutions."
>
> *[Show: Broken UI example]*
>
> "We spent weeks figuring out how to explain Godot's UI to AI in a way that actually works. It's now in our context files."
>
> **"Our solution: A UI context guide that explains HOW Godot's UI system actually works — written for AI to understand."**

---

### Problem 2: State & Scene Management (4:45 - 5:15)

> **"Second: Game State and Scene Management."**
>
> "Games involve managing hundreds — sometimes thousands — of states. Player states, enemy states, UI states, game flow states. And they all intersect and interact in ways that are different from game to game."
>
> "Your average web app? Way simpler. A login form doesn't need to track whether the player is jumping, attacking, in a cutscene, and paused simultaneously."
>
> "AI doesn't know how to architect this. It builds fragile state management that breaks the moment your game gets complex."
>
> *[Show: Spaghetti state code vs. clean state machine]*
>
> **"Our solution: A battle-tested state machine framework. Production code that handles hierarchical states, transitions, and animation integration — out of the box."**

---

### Problem 3: Animations & Shaders (5:15 - 5:45)

> **"Third: Animations and Shaders."**
>
> "Animation is notoriously hard to describe to AI. It involves tricks of the trade — timing, easing, anticipation, squash and stretch — that animators learn through practice."
>
> "If you tell AI 'give me a satisfying jump animation,' there's a hundred ways to interpret that. You end up describing pixel-by-pixel changes to get what you want. It's exhausting."
>
> "Shaders are even worse. Godot's shader language has quirks that AI doesn't know. It generates code that looks right but renders wrong."
>
> *[Show: Bad animation vs. polished animation]*
>
> **"Our solution: Animation and shader templates with best-practice implementations. Give AI working examples to follow, and it produces way better results."**

---

### Problem 4: Audio Systems (5:45 - 6:15)

> **"Fourth: Audio."**
>
> "This one surprised me. Godot's audio system is fundamentally designed to work between the editor and code. You manage assets in the editor, then control playback, pooling, and transitions in code."
>
> "AI doesn't understand this hybrid approach. It tries to do everything in code, or everything in the editor, and neither works well."
>
> "Ask AI for an audio manager and you'll get something that either can't find your sound files, or spawns hundreds of audio players and tanks your performance."
>
> *[Show: Audio manager issues]*
>
> **"Our solution: A code-first audio management system. Pooling, crossfades, bus management — all in code. Plus a guide that teaches both you and the AI how to use it."**

---

### Problem 5: Optimization (6:15 - 6:30)

> **"Fifth: Optimization."**
>
> "For whatever reason, AI is dumb about per-frame calculations. It'll put expensive operations in `_process()` that should run once. It'll create new objects every frame instead of pooling. Basic stuff that tanks your framerate."
>
> "Games need to run at 60fps. AI writes code like performance doesn't matter."
>
> **"Our solution: Optimization patterns and anti-patterns documented in our context files. AI learns what NOT to do."**

---

### Problem 6: Helpers & Reusable Code (6:30 - 6:45)

> **"Sixth: Abstraction and helper systems."**
>
> "Good game code is reusable. You build a system once, use it everywhere. AI tends to write one-off solutions — copy-paste code that's slightly different each time, impossible to maintain."
>
> **"Our solution: A library of helper patterns and utilities. Object pools, timers, common functions. AI sees clean abstractions, writes clean abstractions."**

---

### The Compound Effect (6:45 - 7:00)

> "Here's what happens when you don't have solutions for these areas:"
>
> "You hit one of these problems. AI gets into a rut. You waste an hour. Your code gets messier. You start to think AI just doesn't work for game dev."
>
> "But when you DO have solutions — context that teaches AI, templates that give it examples, systems that handle the hard parts..."
>
> "AI becomes what it was supposed to be: a tool that actually helps you ship."

---

## SECTION 6: THE SOLUTION - THE ACCELERATOR (7:00 - 8:30)

### Introduce the Product (7:00 - 7:20)

> "This is why we built the Godot AI Accelerator."
>
> "It's everything we figured out — packaged into a system you can use today."
>
> "Not theory. Not tutorials. The actual tools and context files we use to ship games."

### The Three Pillars (7:20 - 8:15)

> "The Accelerator has three parts:"
>
> ---
>
> **"Part One: The AI Context System."**
>
> "Over 2,000 lines of Godot 4 knowledge. Every syntax change, every anti-pattern, every gotcha — documented in a way AI understands."
>
> "You drop one file into your project. AI reads it. And suddenly it writes Godot 4 code correctly."
>
> "Works with Claude, Cursor, Copilot, ChatGPT — any tool that accepts context."
>
> "This includes specific guides for UI, audio, state management, optimization — all the problem areas I just walked through."
>
> ---
>
> **"Part Two: The Template Library."**
>
> "Six production-ready systems:"
> - "State machine framework"
> - "Save/load system"
> - "Scene manager with async loading"
> - "Audio manager — code-first, no editor bloat"
> - "Input system with rebinding"
> - "UI framework"
>
> "These aren't tutorials. They're the actual systems we use in our games. Clean, typed GDScript. Fully documented."
>
> "And here's the key: when AI sees good code in your project, it writes better code to match. Your codebase improves over time."
>
> ---
>
> **"Part Three: The Video Course."**
>
> "This teaches you how to actually work with AI for game development."
>
> "When to use AI. When not to. How to prompt effectively for game logic. How to debug when things go wrong."
>
> "Because I don't want you copying code you don't understand. I want you building skills that let you ship games with confidence."

### The Outcome (8:15 - 8:30)

> "Put it together:"
>
> "AI that writes correct Godot code. Systems that skip 40+ hours of boilerplate. Skills to debug, extend, and ship."
>
> "You stop being an AI debugger. You become a game designer who happens to use AI."

---

## SECTION 7: PROOF - YOUR GAME DEMO (8:30 - 9:15)

### Show the Game (8:30 - 9:00)

> "Let me show you what this looks like in practice."
>
> *[Show: Gameplay footage from your shipped game]*
>
> "This is [Game Name]. We shipped it in 2025. Built with Godot, built with AI assistance, using the exact system I'm sharing with you."
>
> *[Show: Different systems in action]*
>
> "The state machine handling player movement. The audio manager playing layered sound effects. The scene transitions. The UI."
>
> "All built faster because AI actually understood what we needed."

### The Point (9:00 - 9:15)

> "This isn't theory. This is a shipped game. And we've got two more in development using the same approach."
>
> "The system works. I use it every day."

---

## SECTION 8: VALUE STACK (9:15 - 10:30)

### What's Included (9:15 - 10:00)

> "Here's exactly what you get with the Godot AI Accelerator:"
>
> **"The AI Context System"**
> "2,000+ lines. Every Godot 4 pattern, anti-pattern, and gotcha. Specific guides for UI, audio, state management, optimization."
> "This alone represents 100+ hours of research and testing. I'd price it at $149."
>
> **"The Template Library"**
> "Six production systems. State machine, save/load, scene manager, audio, input, UI."
> "Similar asset packs on the Godot Asset Library sell for $200-400. We're including $297 worth of code."
>
> **"The Video Course"**
> "Complete training on AI-assisted game development. From setup to shipping."
> "Comparable courses are $197."
>
> **"Community Access"**
> "Private Discord. Get help when you're stuck. Share progress. Stay accountable."
>
> **"Lifetime Updates"**
> "Every Godot release, you get updated files. Free. Forever."

### The Math (10:00 - 10:15)

> "Add it up:"
>
> - "AI Context System: $149"
> - "Template Library: $297"
> - "Video Course: $197"
> - "Community + Updates: $97"
>
> "That's **$740** if you bought these separately."

### Price Reveal (10:15 - 10:30)

> "The Pro tier — everything I just described — is **$149**."
>
> "One payment. No subscription. Lifetime access."
>
> "That's less than a few hours of freelance work. And you get the templates, the course, AND the AI context system."
>
> "Starter — just the context files — is $49."
>
> "Premium — with live Q&A and office hours — is $349."

---

## SECTION 9: OBJECTION HANDLING (10:30 - 11:30)

> "Now, you might be thinking..."

### Objection 1: "I can write my own context file"

> **"I can just write my own context file."**
>
> "You absolutely can. But this represents 100+ hours of testing across real, shipped projects. Every edge case. Every gotcha. Updated with every Godot release."
>
> "Is your time worth $49? Or would you rather skip to the part where AI actually works?"

### Objection 2: "AI will make me a worse programmer"

> **"AI will make me a worse programmer."**
>
> "Valid concern — and exactly why we include the course. You learn WHY the code works, not just how to paste it."
>
> "The goal isn't AI dependency. It's AI leverage. You understand the code. AI just helps you write it faster."

### Objection 3: "What if it doesn't work?"

> **"What if it doesn't work for me?"**
>
> "30-day money-back guarantee. No questions asked."
>
> "Try it. Use the context files. Explore the templates. If it doesn't improve your workflow, email us for a full refund."
>
> "I'm not interested in keeping money from people it doesn't help."

### Objection 4: "What about Godot 5?"

> **"What happens when Godot 5 comes out?"**
>
> "Lifetime updates. When Godot 5 releases, you get updated context files and templates. Free."
>
> "Your purchase never expires."

### Objection 5: "Seems expensive"

> **"$149 seems expensive for templates."**
>
> "What's your hourly rate? $30? $50? Our state machine alone takes 10+ hours to build from scratch. The math is simple."
>
> "And you're not just getting templates — you're getting the AI context system that makes everything else work better too."

---

## SECTION 10: GUARANTEE (11:30 - 12:00)

> "Let me make this completely risk-free:"
>
> "Try the Godot AI Accelerator for 30 days."
>
> "Use the context files on your current project. Explore the templates. Watch the course."
>
> "If it doesn't help you build faster — if AI doesn't write better Godot code — email us. Full refund. No questions, no hassle."
>
> "I want you shipping games. That's the goal. If this doesn't help you get there, you shouldn't pay for it."

---

## SECTION 11: FINAL CTA (12:00 - 12:45)

### The Choice (12:00 - 12:20)

> "So here's where you decide:"
>
> "You can keep doing what you're doing. Fighting AI. Debugging hallucinations. Rebuilding the same systems from scratch every project."
>
> "Or you can use what we've already figured out. Skip the frustration. Ship your game."

### Call to Action (12:20 - 12:45)

> "Click the button below to choose your tier."
>
> **"Starter: $49"** — Just the AI context files. Perfect if you already have systems and just want AI to stop breaking.
>
> **"Pro: $149"** — The complete system. Context files, template library, video course, community. Everything you need to ship.
>
> **"Premium: $349"** — Everything in Pro, plus live Q&A, office hours, and priority support. For developers who want hands-on guidance.
>
> "One-time purchase. Lifetime access. 30-day guarantee."
>
> *[Show: Pricing tiers with button]*
>
> "Stop debugging AI code. Start focusing on what matters — making your game great."
>
> "I'll see you inside."

---

## OPTIONAL: URGENCY SECTION

*Insert after price reveal if using launch pricing:*

> "If you're watching this during launch week:"
>
> "Pro is available at founder's pricing — **$99** instead of $149. But only for the first 100 buyers."
>
> *[Show: Spots remaining counter]*
>
> "Once those spots are gone, price goes up. If you're serious about this, don't wait."

---

## VSL PRODUCTION NOTES

### Visual Guidelines

**Your Story Section (0:30-1:30):**
- Talking head, casual setup (your workspace/dev environment)
- Quick cuts of your shipped game
- Show your face — builds trust

**Problem Sections (1:30-7:00):**
- Screen recordings of AI failing
- Error messages, broken code
- Side-by-side comparisons (broken vs. working)
- Fast cuts during problem areas to maintain energy

**Solution Section (7:00-8:30):**
- Clean slides showing the three pillars
- Code snippets from actual templates
- Course preview clips

**Game Demo (8:30-9:15):**
- High-quality gameplay footage
- Highlight specific systems (state machine, audio, etc.)
- This is your strongest proof — make it shine

**Value Stack (9:15-10:30):**
- Animated value additions
- Running total building up
- Price reveal with visual emphasis

**CTA (12:00-12:45):**
- Clean pricing display
- Button always visible
- Trust badges (guarantee, lifetime updates)

### Pacing

| Section | Energy Level |
|---------|--------------|
| Hook | High — grab attention |
| Your Story | Medium — conversational |
| Problem | Building tension |
| Why AI Fails | Thoughtful, explanatory |
| Specific Problems | Medium-high, examples |
| Solution | Confident, clear |
| Game Demo | Peak energy — proof |
| Value Stack | Building excitement |
| Objections | Calm, reassuring |
| CTA | Confident, direct |

### Audio

- Light background music during problem sections (subtle tension)
- Music lift during solution reveal
- Clean/minimal during talking head sections
- No music during CTA (focus on message)

---

## SCRIPT TIMING SUMMARY

| Section | Duration | Running Total |
|---------|----------|---------------|
| 1. Hook | 0:30 | 0:30 |
| 2. Your Story | 1:00 | 1:30 |
| 3. Dream vs Reality | 1:00 | 2:30 |
| 4. Why AI Fails | 1:30 | 4:00 |
| 5. Specific Problems | 3:00 | 7:00 |
| 6. The Solution | 1:30 | 8:30 |
| 7. Game Demo | 0:45 | 9:15 |
| 8. Value Stack | 1:15 | 10:30 |
| 9. Objections | 1:00 | 11:30 |
| 10. Guarantee | 0:30 | 12:00 |
| 11. CTA | 0:45 | 12:45 |

**Total Runtime: ~12-13 minutes**

---

## KEY DIFFERENCES FROM V1

| Element | V1 (Generic) | V2 (Personalized) |
|---------|--------------|-------------------|
| Credibility | None | Founder story, shipped game |
| Why AI fails | "Training data gap" | 3 specific reasons + Godot-specific |
| Problem areas | Brief mention | 6 detailed breakdowns with solutions |
| Proof | Before/after demo | Your actual shipped game |
| Tone | Marketer | Developer-to-developer |
| Expertise signals | Generic | "We figured this out shipping real games" |

---

## FRAMEWORK ALIGNMENT

**Cole Gordon's VSL Structure:**
- Pattern Interrupt ✓
- Hook ✓
- Promise ✓
- Credibility/Story ✓ (added)
- Problem Agitation ✓
- Mechanism (why it's different) ✓
- Solution/Offer ✓
- Proof ✓ (enhanced with game demo)
- Value Stack ✓
- Objection Handling ✓
- Guarantee ✓
- CTA ✓

**Hormozi Value Equation:**
- Dream Outcome: Ship your game, focus on design ✓
- Perceived Likelihood: Shipped game proof + guarantee ✓
- Time Delay: Instant access, immediate results ✓
- Effort & Sacrifice: Done-for-you systems ✓

---

## SOURCES

- [Cole Gordon's $25M VSL Framework](https://closers.io/the-25-million-vsl-framework/)
- [VSL Script Template - Roezan](https://www.roezan.com/post/vsl-script-template)
- [Hormozi Value Equation](https://medium.com/@bruce_martinus/you-should-be-using-the-alex-hormozi-copywriting-formula-c45477a54104)
- [Eightify - Cole Gordon Summary](https://eightify.app/summary/online-business-and-entrepreneurship/the-ultimate-25m-vsl-framework-cole-gordon-s-video-sales-letter)

---

*V2 — Personalized Draft — January 2026*
