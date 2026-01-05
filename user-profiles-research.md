# Detailed User Profiles with Evidence

## Market Context (GDC 2024 Survey Data)

| Metric | Value | Source |
|--------|-------|--------|
| Devs using AI tools | 31% (2024) → 36% (2025) | [GDC State of Industry](https://www.gamedeveloper.com/business/gdc-2024-state-of-the-game-industry-devs-discuss-layoffs-generative-ai-and-more) |
| **Indie devs using AI** | **37%** (vs 21% AAA) | [Statista](https://www.statista.com/statistics/1456699/game-developers-studio-interest-generative-ai/) |
| Concerned about ethics | 84% | GDC 2024 Survey |
| Think AI will have negative impact | 18% (2024) → 30% (2025) | [Game Developer](https://www.gamedeveloper.com/business/developers-still-aren-t-warming-up-to-generative-ai) |

**Key insight:** Indie developers adopt AI at nearly **2x the rate** of AAA studios.

---

## User Persona 1: "The Frustrated Learner"

### Profile
- **Who:** Beginner-intermediate developer learning Godot
- **Age:** 18-30
- **Time commitment:** Part-time/hobbyist (10-20 hrs/week)
- **Goal:** Complete first game, learn GDScript

### Key Evidence & Quotes

**On AI mixing up Godot versions:**
> "They confuse Godot 4 and Godot 3 functions. Sometimes I received completely invented functions."
> — **fopenp**, [Godot Forum](https://forum.godotengine.org/t/is-it-bad-to-use-chatgpt-to-help-me-learn-specific-situations-in-godot/121995)

> "It doesn't know anything properly about Godot! It mixes godot 3 with godot 4 functions"
> — **Frozen_Fried**, [Godot Forum](https://forum.godotengine.org/t/is-it-bad-to-use-chatgpt-to-help-me-learn-specific-situations-in-godot/121995)

**On hallucinations:**
> "It will 'hallucinate' all over the place, confidently give you code that doesn't work."
> — **Monday**, [Godot Forum](https://forum.godotengine.org/t/is-it-bad-to-use-chatgpt-to-help-me-learn-specific-situations-in-godot/121995)

> "It does hallucinate. It often completely makes up functions."
> — **pauldrewett**, [Godot Forum](https://forum.godotengine.org/t/ai-is-taking-over-coding-lol/68523)

**On learning concerns:**
> "Using AI to prototype code during learning may cut a corner and miss a foundation."
> — **ximossi**, [Godot Forum](https://forum.godotengine.org/t/is-it-bad-to-use-chatgpt-to-help-me-learn-specific-situations-in-godot/121995)

> "You can't really learn programming from ChatGPT even if what it spouts was 100% correct (which it never will be). The meat and potatoes of programming is in problem solving."
> — [Steam Community Discussion](https://steamcommunity.com/app/404790/discussions/0/601906666649216228/)

### User Needs (Ranked)
1. **Code that actually works** with Godot 4.x syntax
2. **Learn while using AI** - understand what the code does
3. **Clear explanations** alongside generated code
4. **Validation** - know when AI is wrong

### Most Important Features
| Feature | Why It Matters | Evidence |
|---------|---------------|----------|
| Godot 4.x syntax validation | AI constantly generates 3.x code | Multiple forum quotes above |
| Inline explanations | Want to learn, not just copy | "meat and potatoes is problem solving" |
| Common errors guide | Don't know what's wrong | "confidently give you code that doesn't work" |
| Working examples | Can compare against AI output | "miss a foundation" concern |

### Marketing Angles
1. **"Stop debugging AI hallucinations"** - directly addresses pain
2. **"Learn Godot faster with AI that actually knows Godot 4"**
3. **"AI as tutor, not replacement"** - addresses learning concern
4. **"Code that works on first paste"**

### Sales Objections & Rebuttals

| Objection | Evidence | Rebuttal |
|-----------|----------|----------|
| "AI will make me a worse programmer" | "cut a corner and miss a foundation" - ximossi | Our course teaches WHY the code works, not just how. AI accelerates learning when you understand the output. |
| "AI code doesn't work for Godot" | "completely invented functions" - fopenp | Our CLAUDE.md context file teaches AI the correct Godot 4.x syntax before it generates code. |
| "I can just use ChatGPT for free" | "While ChatGPT can be powerful once you understand enough to tell when it's hallucinating" | Free tools work for experts who can spot errors. We give you that expertise faster. |

---

## User Persona 2: "The Pragmatic Solo Dev"

### Profile
- **Who:** Experienced programmer, new to Godot or game dev
- **Age:** 25-40
- **Time commitment:** Side project (15-30 hrs/week)
- **Goal:** Ship a game, maximize productivity

### Key Evidence & Quotes

**On productivity reality:**
> "After building and publishing my first game using AI... gains were far less than originally expected—expecting around 50-60% productivity increase, but it probably ended up being around 10-20%."
> — [Medium - AI First Game Development](https://mark-rodseth.medium.com/ai-first-game-development-levelling-up-my-ai-workflow-with-game-2-c5942ed2fccb)

> "I'm currently using cursor with Love2D framework... and it's literally like coding in steroids."
> — Developer on [Cursor Forum](https://forum.cursor.com/t/anyone-tried-using-cursor-with-gaming-engine-like-godot-unity-unreal/901)

**On comprehension debt:**
> "If AI gives you code you can't explain, don't use it yet. This is called 'comprehension debt'—when you have working code you don't understand. It WILL come back to bite you."
> — [GameDev.net Framework](https://gamedev.net/blogs/entry/2297316-how-to-structure-ai-use-in-your-indie-game-development-a-practical-framework/)

**On AI as starting point:**
> "Getting broken code that you need to fix" is better than no code at all
> — **darkhog**, [Godot Forum](https://forum.godotengine.org/t/ai-is-taking-over-coding-lol/68523)

**On tool preference:**
> "Claude 3.5 outperforms Copilot"
> — **darkhog**, [Godot Forum](https://forum.godotengine.org/t/ai-is-taking-over-coding-lol/68523)

### User Needs (Ranked)
1. **Time savings that actually deliver** (not hype)
2. **Boilerplate systems** that work out of the box
3. **Godot-specific context** for their AI tools
4. **Modular code** they can understand and modify

### Most Important Features
| Feature | Why It Matters | Evidence |
|---------|---------------|----------|
| Pre-built systems (state machine, save/load) | Time savings on common patterns | "coding in steroids" for frameworks they know |
| .cursorrules / CLAUDE.md files | Teaches AI their stack | GitHub requests for llms-full.txt |
| Typed GDScript templates | Catch errors early, AI works better | "strict typing enforcement" in cursorrules |
| Architecture documentation | Reduce "comprehension debt" | GameDev.net framework quote |

### Marketing Angles
1. **"10-20% is realistic. We help you get there faster."** - honest, builds trust
2. **"Boilerplate that actually works in Godot 4.4"**
3. **"Your AI already knows Cursor. Teach it Godot."**
4. **"Skip the debugging. Start with working code."**

### Sales Objections & Rebuttals

| Objection | Evidence | Rebuttal |
|-----------|----------|----------|
| "Productivity gains are overhyped" | "50-60% expected, 10-20% actual" | We're honest about realistic gains. The value is in the hours saved on boilerplate, not magic 10x claims. |
| "I already use Cursor/Claude" | darkhog prefers Claude 3.5 | Great - our context files make your existing tools work better with Godot specifically. |
| "$99 is expensive for a template" | Price sensitivity in indie market | Calculate: 10 hours saved × your hourly rate. This pays for itself on the first project. |

---

## User Persona 3: "The AI-Skeptical Veteran"

### Profile
- **Who:** 5+ years game dev, tried AI, disappointed
- **Age:** 30-45
- **Time commitment:** Professional or serious hobbyist
- **Goal:** Evaluate if AI is worth integrating

### Key Evidence & Quotes

**On code quality:**
> "AI is really good at sounding correct, though it's not."
> — **gertkeno**, [Godot Forum](https://forum.godotengine.org/t/ai-is-taking-over-coding-lol/68523)

> "AI doesn't know things, it doesn't deal with facts or logic... deals with statistical probability."
> — **aviananalyst**, [Godot Forum](https://forum.godotengine.org/t/ai-is-taking-over-coding-lol/68523)

**On productivity skepticism:**
> LLMs "slow experienced developers down by about 20%" and generate "up to 10 times the normal amount of security vulnerabilities."
> — **dragonforge-dev**, citing research, [Godot Forum](https://forum.godotengine.org/t/is-it-bad-to-use-chatgpt-to-help-me-learn-specific-situations-in-godot/121995)

**On needing proof:**
> Challenge: "Show complete games built entirely by AI—not for a very long time yet."
> — **sancho2**, [Godot Forum](https://forum.godotengine.org/t/ai-is-taking-over-coding-lol/68523)

**On what might convert them:**
> "Wow. This taught me more about Godot game programming than a dozen attempts to read the docs."
> — **abitrolly** (surprised positive reaction), [Godot Forum](https://forum.godotengine.org/t/ai-is-taking-over-coding-lol/68523)

### User Needs (Ranked)
1. **Proof it actually works** - real examples, not marketing
2. **Control over output** - not black box magic
3. **Integration with existing workflow** - not disruption
4. **Honest limitations disclosure**

### Most Important Features
| Feature | Why It Matters | Evidence |
|---------|---------------|----------|
| Transparent context files (readable .md) | See exactly what AI knows | "doesn't deal with facts" concern |
| Before/after examples | Proof of value | "show complete games" challenge |
| Money-back guarantee | Low risk trial | High skepticism requires safety |
| Integration guides for existing tools | Workflow compatibility | Don't want to change everything |

### Marketing Angles
1. **"We agree AI overpromises. Here's what actually works."**
2. **"See exactly what the AI knows"** (transparent context files)
3. **"Not magic. Just good context + good templates."**
4. **"For devs who've been burned by AI hype"**

### Sales Objections & Rebuttals

| Objection | Evidence | Rebuttal |
|-----------|----------|----------|
| "AI slows experienced devs down" | dragonforge-dev citing research | Valid for general coding. Our Godot-specific context addresses the training data gap that causes errors. |
| "I can spot AI mistakes myself" | "once you understand enough to tell when it's hallucinating" | Exactly - our guides teach Godot devs what mistakes to watch for, saving the learning curve. |
| "Just hype, wait for it to improve" | "not for a very long time yet" | Our context files work with models as they improve. Buy once, benefit from every model upgrade. |

---

## User Persona 4: "The Creative Non-Programmer"

### Profile
- **Who:** Artist, designer, or writer wanting to make games
- **Age:** 20-35
- **Time commitment:** Variable (passion project)
- **Goal:** Make their vision real without becoming a programmer

### Key Evidence & Quotes

**On the dream:**
> "People with no coding knowledge will probably be able to make High quality games some day, And it's all thanks to AI."
> — **ZV1LLE**, [Godot Forum](https://forum.godotengine.org/t/ai-is-taking-over-coding-lol/68523)

**On the reality:**
> One user "excited that it could do everything for me without any problem" but started to have "thousands of difficulties first because of communication issues and lack of program knowledge."
> — [OpenAI Community](https://community.openai.com/t/is-chatgpt-4o-good-for-helping-to-create-a-game-in-unity-when-you-dont-have-programming-knowledge/875220)

> "If anyone asked today if they could learn to code a game with ChatGPT from scratch without any knowledge of the engine, I would have to tell them no."
> — [How-To Geek](https://www.howtogeek.com/i-tried-coding-a-game-with-chatgpt-heres-how-it-went/)

**On what works:**
> One user with "little to no programming knowledge" worked with ChatGPT and Perplexity, and "after a lot of back and forth chatting created a browser game."
> — [Devtalk Forum](https://forum.devtalk.com/t/i-made-a-browser-game-with-chatgpt-what-do-you-think/167381)

> Using ChatGPT for game mechanics help, "reducing solution time from a week to 3 days"
> — **Alex Requiemd**, [itch.io discussion](https://itch.io/t/4328801/discussion-about-using-ai-in-game-dev)

### User Needs (Ranked)
1. **Templates that work immediately** - minimal coding required
2. **Plain English explanations** of what code does
3. **Step-by-step guidance** - hand-holding is valued
4. **Visual/node-based when possible**

### Most Important Features
| Feature | Why It Matters | Evidence |
|---------|---------------|----------|
| Complete, playable template game | Start from working state | "thousands of difficulties" starting from scratch |
| Video walkthroughs | Visual learning | "after a lot of back and forth" indicates confusion |
| Pre-configured AI prompts | Know what to ask | Communication issues cited |
| Modular systems they can swap | Customize without coding | Want their vision, not a generic game |

### Marketing Angles
1. **"Make games without becoming a programmer"** (with honest caveats)
2. **"Start from a working game, not blank screen"**
3. **"The hand-holding ChatGPT doesn't give you"**
4. **"For artists and designers who want to ship"**

### Sales Objections & Rebuttals

| Objection | Evidence | Rebuttal |
|-----------|----------|----------|
| "I don't know any code" | "thousands of difficulties... lack of program knowledge" | Our templates work out of the box. Modify only what you need. Course teaches just enough to customize. |
| "AI can do it all for me" | "would have to tell them no" | We're honest: AI needs guidance. We teach you the minimum to guide it effectively. |
| "I'll figure it out myself with free tools" | "a lot of back and forth" = time sink | Our structured approach saves weeks of trial and error. |

---

## User Persona 5: "The Context File Enthusiast"

### Profile
- **Who:** Developer who already uses .cursorrules or similar
- **Age:** 25-40
- **Time commitment:** Active development (20+ hrs/week)
- **Goal:** Optimize their existing AI workflow for Godot

### Key Evidence & Quotes

**On wanting Godot-specific context:**
> "I want a big AI model specifically for GODOT games with a lot of training data for Godot, so it should perform better when answering Godot questions."
> — **Youer**, [Godot Forum](https://forum.godotengine.org/t/is-there-a-large-ai-code-model-specifically-for-godot/104032)

> "If I just ctrl+a, copy all the documents, and ask again, the answer will be much better."
> — **Youer**, [Godot Forum](https://forum.godotengine.org/t/is-there-a-large-ai-code-model-specifically-for-godot/104032)

**On existing solutions:**
> GitHub issue requesting "[llms-full.txt](https://github.com/godotengine/godot-docs/issues/10549) - Allow AI editors like Cursor to better consume the doc"

> Existing [godot-cursorrules repo](https://github.com/BlueBirdBack/godot-cursorrules) provides: "strict typing enforcement, proper lifecycle implementation patterns, naming conventions, signal implementation guidelines, performance optimization strategies"

**On tool integration:**
> "Adding custom documentation and setting personalized instructions within Cursor" improves accuracy
> — [Cursor Forum](https://forum.cursor.com/t/anyone-tried-using-cursor-with-gaming-engine-like-godot-unity-unreal/901)

### User Needs (Ranked)
1. **Better context files** than they can write themselves
2. **Comprehensive Godot 4.x coverage** - edge cases, gotchas
3. **Tool-agnostic format** - works in Cursor, Claude, Copilot
4. **Regular updates** as Godot evolves

### Most Important Features
| Feature | Why It Matters | Evidence |
|---------|---------------|----------|
| Comprehensive CLAUDE.md | Better than DIY | "ctrl+a copy all docs" workaround |
| Version-specific syntax rules | 3.x vs 4.x is top issue | Every forum thread mentions this |
| Anti-pattern documentation | Know what AI gets wrong | "completely invented functions" |
| Cross-tool compatibility | Uses multiple AI tools | Cursor + Claude both popular |

### Marketing Angles
1. **"The .cursorrules for Godot you'd write if you had 100 hours"**
2. **"Stop copying docs into context. We did it for you."**
3. **"Works with Cursor, Claude, Copilot - one file, all tools"**
4. **"Updated for every Godot release"**

### Sales Objections & Rebuttals

| Objection | Evidence | Rebuttal |
|-----------|----------|----------|
| "I can write my own rules file" | godot-cursorrules exists on GitHub | You could. We've invested 100+ hours into ours, tested across real projects, and update with each Godot release. |
| "Free options exist on GitHub" | BlueBirdBack's cursorrules | Free versions cover basics. Ours includes anti-patterns, edge cases, version migrations, and template integration. |
| "I just copy the docs manually" | "ctrl+a copy all docs" | Token-inefficient. Our file is optimized for context windows - maximum knowledge, minimum tokens. |

---

## Cross-Persona: Universal Sales Objections

### Ethical Concerns

**Evidence:**
> "These tools train on unlicensed copyrighted materials"
> — **Eldwood**, [itch.io](https://itch.io/t/4328801/discussion-about-using-ai-in-game-dev)

> "84% [of developers] are at least somewhat worried about the ethical use of these tools"
> — [GDC 2024 Survey](https://www.gamedeveloper.com/business/gdc-2024-state-of-the-game-industry-devs-discuss-layoffs-generative-ai-and-more)

**Rebuttal:** We provide context files and templates - human-written content that teaches AI better. We don't train models or use copyrighted code. You're using your own AI subscriptions with our documentation.

---

### Pricing Sensitivity

**Evidence:**
> GitHub Copilot: $10/month Pro, $39/month Pro+
> — [Sider.ai](https://sider.ai/blog/ai-tools/is-github-copilot-worth-it-a-2025-review-for-serious-developers)

> "55% faster task completion" with Copilot
> — [Faros AI citing GitHub data](https://www.faros.ai/blog/is-github-copilot-worth-it-real-world-data-reveals-the-answer)

**Rebuttal:** Our one-time $99 price = ~5 months of Copilot Pro. If our templates save you even 5 hours of boilerplate work, it's paid for itself. No recurring fees.

---

### "I'll Wait for AI to Improve"

**Evidence:**
> "GDScript is underrepresented in OpenAI's training data!"
> — [Steam Discussion](https://steamcommunity.com/app/404790/discussions/0/601906666649216228/)

> "Training data largely cuts off in September 2021... models know a combination of GDScript 1 and 2"
> — [GameDev Academy](https://gamedevacademy.org/godot-chatgpt-tutorial/)

**Rebuttal:** Model improvements help with popular languages, not niche ones like GDScript. Our context files work with any model - as AI improves, our context makes it better at Godot specifically.

---

## Summary: Feature Priority by Persona

| Feature | Learner | Solo Dev | Veteran | Creative | Context User |
|---------|:-------:|:--------:|:-------:|:--------:|:------------:|
| Godot 4.x context files | ★★★★★ | ★★★★★ | ★★★☆☆ | ★★★☆☆ | ★★★★★ |
| Pre-built game templates | ★★★★☆ | ★★★★★ | ★★☆☆☆ | ★★★★★ | ★★★☆☆ |
| Video course | ★★★★★ | ★★★☆☆ | ★☆☆☆☆ | ★★★★★ | ★★☆☆☆ |
| Anti-pattern documentation | ★★★★☆ | ★★★★☆ | ★★★★★ | ★★☆☆☆ | ★★★★★ |
| Working examples | ★★★★★ | ★★★★☆ | ★★★★☆ | ★★★★★ | ★★★☆☆ |
| Discord community | ★★★★☆ | ★★★☆☆ | ★★☆☆☆ | ★★★★★ | ★★★☆☆ |

---

## Sources Used

- [Godot Forum - Is it bad to use ChatGPT?](https://forum.godotengine.org/t/is-it-bad-to-use-chatgpt-to-help-me-learn-specific-situations-in-godot/121995)
- [Godot Forum - AI is taking over coding](https://forum.godotengine.org/t/ai-is-taking-over-coding-lol/68523)
- [Godot Forum - Large AI model for Godot](https://forum.godotengine.org/t/is-there-a-large-ai-code-model-specifically-for-godot/104032)
- [GDC 2024 State of Industry](https://www.gamedeveloper.com/business/gdc-2024-state-of-the-game-industry-devs-discuss-layoffs-generative-ai-and-more)
- [Cursor Forum - Gaming engines](https://forum.cursor.com/t/anyone-tried-using-cursor-with-gaming-engine-like-godot-unity-unreal/901)
- [itch.io AI discussion](https://itch.io/t/4328801/discussion-about-using-ai-in-game-dev)
- [GitHub godot-cursorrules](https://github.com/BlueBirdBack/godot-cursorrules)
- [GitHub godot-docs llms-full.txt issue](https://github.com/godotengine/godot-docs/issues/10549)
- [Steam Community - Godot + ChatGPT](https://steamcommunity.com/app/404790/discussions/0/601906666649216228/)
- [Digital Trends - First game with ChatGPT](https://www.digitaltrends.com/computing/im-using-chatgpt-make-first-game/)
- [How-To Geek - Coding with ChatGPT](https://www.howtogeek.com/i-tried-coding-a-game-with-chatgpt-heres-how-it-went/)

---

## Technical Pain Points Reference

### Top 10 AI + Godot 4.x Failures (ranked by frequency)

| Rank | Issue | AI Generates | Should Be |
|------|-------|--------------|-----------|
| 1 | Signal syntax | `connect("pressed", self, "_fn")` | `pressed.connect(_fn)` |
| 2 | Yield/Await | `yield(timer, "timeout")` | `await timer.timeout` |
| 3 | Export annotations | `export(float)` | `@export var x: float` |
| 4 | Node renames | `KinematicBody2D` | `CharacterBody2D` |
| 5 | move_and_slide | `move_and_slide(vel, UP)` | `velocity=vel; move_and_slide()` |
| 6 | Tween API | `tween.interpolate_property()` | `create_tween().tween_property()` |
| 7 | File API | `File.new().open()` | `FileAccess.open()` |
| 8 | instantiate() | `scene.instance()` | `scene.instantiate()` |
| 9 | Multiplayer RPC | `remote func` | `@rpc("any_peer")` |
| 10 | Shader hints | `hint_color` | `source_color` |

---

*Research compiled: January 2026*
