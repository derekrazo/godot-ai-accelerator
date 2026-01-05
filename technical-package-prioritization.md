# Technical Package Prioritization: What to Include

## Executive Summary

Based on comprehensive research across forums, templates, and user pain points, here's the evidence-based prioritization for your technical offering.

---

## The Decision Framework

**Three categories of deliverables:**

| Type | When to Use | Format |
|------|-------------|--------|
| **Code Templates** | Complex systems where working code saves 10+ hours | .gd files, complete scenes |
| **AI Context Files** | Teaching AI correct patterns, preventing hallucinations | CLAUDE.md, .cursorrules |
| **Instruction Guides** | Conceptual understanding, customization, troubleshooting | .md documentation |

---

## TIER 1: CRITICAL (Must Include)

### 1. State Machine Framework
**Priority: CRITICAL** | **Format: Code Template + AI Context**

**Evidence:**
- [GDQuest](https://www.gdquest.com/tutorial/godot/design-patterns/finite-state-machine/): "The node-based state machine remains one of the community's favorite implementations"
- [Godot Forum](https://forum.godotengine.org/t/state-machine-best-practice/108704): Users "overwhelmed after reading many docs and watching tutorials"
- AI fails: Consistently generates non-Godot patterns (Unity-style, procedural code)

**What to include:**
```
state_machine/
├── state.gd                    # Base State class
├── state_machine.gd            # Manager with typed signals
├── states/                     # Example implementations
│   ├── idle_state.gd
│   ├── move_state.gd
│   └── attack_state.gd
├── examples/
│   ├── player_states.tscn      # Complete player example
│   └── enemy_ai_states.tscn    # AI example with behavior
└── CLAUDE.md                   # AI context for state patterns
```

**AI Context must cover:**
- Node-based approach (not just enums)
- Signal syntax for transitions
- `_physics_process` vs `_process` usage
- When to use hierarchical states

---

### 2. Save/Load System with Resources
**Priority: CRITICAL** | **Format: Code Template + AI Context**

**Evidence:**
- [GDQuest](https://www.gdquest.com/library/save_game_godot4/): "Resources are GDQuest's preferred method for structured save data"
- [KidsCanCode](https://kidscancode.org/godot_recipes/4.x/basics/file_io/index.html): "Don't use JSON for your save files!" - yet AI constantly suggests JSON
- AI fails: Suggests `File.new()` (3.x), JSON serialization, missing security considerations

**What to include:**
```
save_system/
├── save_game.gd                # SaveGame Resource class
├── save_manager.gd             # Autoload singleton
├── saveable.gd                 # Interface for saveable objects
├── examples/
│   ├── player_data.gd          # Player stats resource
│   ├── inventory_data.gd       # Inventory save format
│   └── settings_data.gd        # Options/preferences
└── CLAUDE.md                   # AI context for serialization
```

**AI Context must cover:**
- `FileAccess` not `File` (Godot 4)
- `ResourceSaver.save()` patterns
- Security with untrusted resources
- `.tres` vs `.res` format decisions
- Nested resource serialization

---

### 3. Scene Transition / Loading Manager
**Priority: CRITICAL** | **Format: Code Template + AI Context**

**Evidence:**
- Multiple addons exist: [AsyncScene](https://github.com/EiTaNBaRiBoA/AsyncScene), [Interactive Scene Changer](https://godotengine.org/asset-library/asset/1190)
- Common pain points: Freezing on large scenes, progress bar accuracy, transition animations

**What to include:**
```
scene_manager/
├── scene_manager.gd            # Autoload with async loading
├── loading_screen.tscn         # Configurable loading UI
├── transitions/
│   ├── fade_transition.gd
│   ├── wipe_transition.gd
│   └── custom_transition.gd    # Base class for custom
└── CLAUDE.md                   # AI context for ResourceLoader
```

**AI Context must cover:**
- `ResourceLoader.load_threaded_request()` pattern
- `load_threaded_get_status()` checking
- `THREAD_LOAD_LOADED` vs other states
- When to use `change_scene_to_file()` vs `change_scene_to_packed()`

---

### 4. Audio Manager with Pooling
**Priority: CRITICAL** | **Format: Code Template**

**Evidence:**
- [NightQuest Games](https://www.nightquestgames.com/building-a-simple-audio-system-in-godot/): "When you destroy objects with `queue_free()`, it prevents audio from processing properly"
- [Nathan Hoad's Sound Manager](https://github.com/nathanhoad/godot_sound_manager): Popular addon proving demand
- Forum quote: "I added an audio bus to control volume... nothing happens"

**What to include:**
```
audio_manager/
├── audio_manager.gd            # Autoload singleton
├── sfx_pool.gd                 # Object pool for SFX
├── music_player.gd             # Crossfade support
├── bus_layout.tres             # Master/Music/SFX/UI preset
└── CLAUDE.md                   # AI context for audio patterns
```

**AI Context must cover:**
- Awaiting `finished` signal before `queue_free()`
- Bus assignment at runtime
- MP3 vs WAV loop settings
- Pooling pattern for frequent sounds

---

### 5. Comprehensive CLAUDE.md / .cursorrules
**Priority: CRITICAL** | **Format: AI Context File**

**Evidence:**
- [BlueBirdBack's godot-cursorrules](https://github.com/BlueBirdBack/godot-cursorrules): 1600+ stars shows massive demand
- [GitHub Issue #10549](https://github.com/godotengine/godot-docs/issues/10549): Request for llms-full.txt format
- Previous research: Top 10 AI failures are all preventable with good context

**Structure (based on research):**

```markdown
# CLAUDE.md - Godot 4.x AI Context

## CRITICAL: Version Awareness
- This project uses Godot 4.4+
- NEVER use Godot 3.x syntax
[Table of 3.x → 4.x migrations]

## Signal Syntax (Most Common Error)
[Examples of correct callable-based connections]

## Project Architecture
[Scene tree patterns, autoloads, resources]

## Naming Conventions
- Files: snake_case (player_character.gd)
- Classes: PascalCase with class_name
- Signals: snake_case past tense (health_depleted)

## Node Lifecycle
[_ready, _enter_tree, _process order]

## Anti-Patterns to Avoid
[Wrong → Right examples for each]

## This Project's Systems
[How state machine, save system, etc. work]
```

---

## TIER 2: HIGH VALUE (Should Include)

### 6. UI: Grid Inventory System
**Priority: HIGH** | **Format: Code Template + Instruction Guide**

**Evidence:**
- [Godot Forum](https://forum.godotengine.org/t/the-ui-system-of-godot-is-too-difficult-to-use/107080): "Making UIs almost takes up 80% of my time"
- [Medium Tutorial](https://medium.com/@thrivevolt/making-a-grid-inventory-system-with-godot-727efedb71f7): High engagement shows demand
- Touch support, drag-drop, Tetris-style rotation are major pain points

**What to include:**
```
inventory_ui/
├── inventory_grid.tscn         # GridContainer-based inventory
├── inventory_slot.gd           # Individual slot logic
├── item_data.gd                # Item Resource class
├── drag_preview.gd             # Drag visualization
├── CLAUDE.md                   # AI context for UI patterns
└── GUIDE.md                    # Customization instructions
```

---

### 7. UI: Menu System with State Management
**Priority: HIGH** | **Format: Code Template**

**Evidence:**
- [Maaack's Game Template](https://github.com/Maaack/Godot-Game-Template): 1,200+ stars - menus are primary feature
- Common needs: Main menu, pause menu, settings, focus navigation

**What to include:**
```
menu_system/
├── menu_manager.gd             # Menu state stack
├── menus/
│   ├── main_menu.tscn
│   ├── pause_menu.tscn
│   ├── settings_menu.tscn      # With audio/video controls
│   └── credits.tscn
├── components/
│   ├── button_focus.gd         # Controller navigation
│   └── slider_setting.gd       # Reusable slider control
└── CLAUDE.md
```

---

### 8. Input Remapping System
**Priority: HIGH** | **Format: Code Template**

**Evidence:**
- [KoBeWi's Godot-Input-Remap](https://github.com/KoBeWi/Godot-Input-Remap): Purpose-built addon exists
- [Toxigon](https://toxigon.com/godot-input-mapping-tutorial): "Scripts can turn into a nightmare of nested if-statements checking for both keyboard and gamepad"

**What to include:**
```
input_system/
├── input_manager.gd            # Remap storage/application
├── controls_remap.gd           # Resource for saving bindings
├── remap_ui.tscn               # Settings screen for rebinding
├── default_bindings.tres       # Default input map
└── CLAUDE.md
```

---

### 9. Character Controller (2D Platformer)
**Priority: HIGH** | **Format: Code Template**

**Evidence:**
- Most common indie genre
- AI fails: `move_and_slide()` parameter confusion, CharacterBody2D vs KinematicBody2D
- Key features: Coyote time, input buffering, variable jump height

**What to include:**
```
player_2d_platformer/
├── player.tscn                 # Complete player scene
├── player_controller.gd        # Movement with polish
├── player_state_machine.gd     # States integration
├── components/
│   ├── coyote_timer.gd
│   ├── jump_buffer.gd
│   └── animation_controller.gd
└── CLAUDE.md
```

---

### 10. Shader Library (Essential Effects)
**Priority: HIGH** | **Format: Code Templates + Instruction Guide**

**Evidence:**
- [GodotShaders.com](https://godotshaders.com/): Community demand for ready-to-use shaders
- [GDQuest Shaders](https://github.com/gdquest-demos/godot-shaders): Still being ported to Godot 4
- Shader migration between versions is major pain point

**What to include (prioritized by demand):**
```
shaders/
├── post_processing/
│   ├── vignette.gdshader
│   ├── chromatic_aberration.gdshader
│   ├── screen_shake.gd         # Camera shake system
│   └── crt_effect.gdshader
├── 2d_effects/
│   ├── dissolve.gdshader       # "Hello World of visual shaders"
│   ├── outline.gdshader        # With proper AA
│   └── glow_pulse.gdshader
├── 3d_effects/
│   ├── toon_shader.gdshader
│   └── water_simple.gdshader
├── CLAUDE.md                   # Shader syntax for AI
└── MIGRATION_GUIDE.md          # 4.2→4.3→4.4 changes
```

---

## TIER 3: VALUABLE (Include if Scope Allows)

### 11. Settings/Options System
**Priority: MEDIUM** | **Format: Code Template**

Audio volume, resolution, fullscreen, vsync - common needs with bus/display integration.

### 12. Object Pooling System
**Priority: MEDIUM** | **Format: Code Template**

For bullets, particles, enemies - performance pattern AI struggles with.

### 13. Event Bus / Signal Bus
**Priority: MEDIUM** | **Format: Code Template**

Global event system for decoupled communication - autoload singleton pattern.

### 14. Camera System (2D)
**Priority: MEDIUM** | **Format: Code Template**

Smooth follow, screen shake, zoom, room transitions.

### 15. Dialogue System (Lightweight)
**Priority: MEDIUM** | **Format: Instruction Guide**

Note: Dialogic exists and is mature. Better to document integration than compete.

---

## TIER 4: NICHE (Consider for Expansion)

| System | Rationale |
|--------|-----------|
| Multiplayer Template | HIGH value but HIGH complexity - separate product potential |
| Procedural Generation | Genre-specific, better as advanced module |
| Combat System | Too genre-dependent |
| Mobile Monetization | Requires engine recompilation for AdMob |

---

## Delivery Format Summary

| Component | Code Template | AI Context (.md) | Instruction Guide |
|-----------|:-------------:|:----------------:|:-----------------:|
| State Machine | ✅ | ✅ | |
| Save/Load System | ✅ | ✅ | |
| Scene Manager | ✅ | ✅ | |
| Audio Manager | ✅ | ✅ | |
| Master CLAUDE.md | | ✅ | |
| Inventory UI | ✅ | ✅ | ✅ |
| Menu System | ✅ | ✅ | |
| Input Remapping | ✅ | ✅ | |
| Character Controller | ✅ | ✅ | |
| Shader Library | ✅ | ✅ | ✅ |
| Settings System | ✅ | | |
| Object Pooling | ✅ | ✅ | |
| Event Bus | ✅ | ✅ | |
| Camera System | ✅ | | |

---

## The AI Context File Strategy

### Master CLAUDE.md Structure

Based on [BlueBirdBack's cursorrules](https://github.com/BlueBirdBack/godot-cursorrules) and research:

```markdown
# CLAUDE.md - Godot 4.4 AI Coding Context

## 1. CRITICAL VERSION RULES
[Godot 4.x syntax, never 3.x]
[Migration table: wrong → right]

## 2. PROJECT ARCHITECTURE
[This template's structure]
[Autoload singletons and their purposes]
[Scene organization patterns]

## 3. NAMING CONVENTIONS
[Files, classes, variables, signals, nodes]

## 4. CODE STYLE
[Type hints, docstrings, method length]

## 5. SIGNAL PATTERNS
[Callable connections, typed signals, EventBus usage]

## 6. RESOURCE MANAGEMENT
[preload vs load, cleanup, pooling]

## 7. LIFECYCLE METHODS
[_ready, _enter_tree, _process order]
[When to use each]

## 8. PERFORMANCE PATTERNS
[Object pooling, physics layers, packed arrays]

## 9. SYSTEM-SPECIFIC GUIDES
[One section per included system]
[How to extend/customize each]

## 10. ANTI-PATTERNS
[Common AI mistakes with corrections]
[Version-specific gotchas]
```

### Per-System CLAUDE.md Files

Each system folder should have its own context file teaching AI how that specific system works:

```markdown
# audio_manager/CLAUDE.md

## How This Audio System Works
[Architecture overview]

## Key Classes
- AudioManager: Autoload at /root/AudioManager
- SFXPool: Object pool for sound effects
- MusicPlayer: Handles crossfade

## Usage Patterns
[Code examples for common tasks]

## DO NOT
[Anti-patterns specific to this system]
```

---

## Answers to Key Questions

### Should we give a code-first audio boilerplate?
**YES - HIGH PRIORITY**

Evidence: "queue_free() destroys audio" is a universal pain point. Pooling pattern saves hours of debugging. Crossfade is commonly needed but not trivial. Include complete AudioManager autoload with SFX pooling and music crossfade.

### Should we give UI instruction guides?
**YES - FOR COMPLEX UI, CODE + GUIDES**

Evidence: "UI takes 80% of my time" quote. The Theme/StyleBox system is conceptually complex - needs explanation. But inventory UI needs working code, not just guides. Include:
- Code templates for inventory, menus
- Instruction guides for theme customization, responsive layouts

### Should we include a library of implemented shaders?
**YES - BUT TARGETED**

Evidence: Demand is for specific effects (dissolve, outline, post-processing), not exhaustive library. Include 8-12 most-requested shaders with migration notes. The shader CLAUDE.md is valuable for AI to understand Godot's shader syntax.

### High level or low level?
**BOTH - LAYERED APPROACH**

1. **High-level systems** (state machine, save/load, audio) - complete, working code
2. **Mid-level components** (pooling, event bus) - building blocks developers can combine
3. **Low-level guidance** (in CLAUDE.md) - teaching AI the syntax and patterns

The CLAUDE.md files are "low level" in that they teach fundamentals, but they enable "high level" productivity when developers use AI to extend the templates.

---

## Quick Reference: The MVP Technical Package

### Must Ship (Tier 1)
1. **State Machine** - Code + AI Context
2. **Save/Load System** - Code + AI Context
3. **Scene Manager** - Code + AI Context
4. **Audio Manager** - Code + AI Context
5. **Master CLAUDE.md** - Comprehensive AI context file

### Should Ship (Tier 2)
6. **Inventory UI** - Code + Guide
7. **Menu System** - Code
8. **Input Remapping** - Code
9. **2D Platformer Controller** - Code
10. **Shader Library** (8-12 effects) - Code + Migration Guide

### Total Estimated Files
- ~25-30 GDScript files
- ~10-15 scene files (.tscn)
- ~5-8 .md documentation files
- 1 comprehensive CLAUDE.md (~2000+ lines)
- 1 .cursorrules (symlink to CLAUDE.md)

---

## Sources

### State Machine
- [GDQuest FSM Tutorial](https://www.gdquest.com/tutorial/godot/design-patterns/finite-state-machine/)
- [Godot Forum - State Machine Best Practice](https://forum.godotengine.org/t/state-machine-best-practice/108704)
- [The Shaggy Dev - Starter State Machines](https://shaggydev.com/2023/10/08/godot-4-state-machines/)
- [NightQuest Games - Adaptive FSM](https://www.nightquestgames.com/how-to-build-state-machines-in-godot-4/)

### Save/Load System
- [GDQuest - Save System with Resources](https://www.gdquest.com/library/save_game_godot4/)
- [KidsCanCode - File I/O](https://kidscancode.org/godot_recipes/4.x/basics/file_io/index.html)
- [NightQuest Games - Robust Save System](https://www.nightquestgames.com/godot-4-save-and-load-games-how-to-build-a-robust-system/)
- [GDQuest - Save Game Formats](https://www.gdquest.com/tutorial/godot/best-practices/save-game-formats/)

### Scene Manager
- [Godot Docs - Background Loading](https://docs.godotengine.org/en/stable/tutorials/io/background_loading.html)
- [AsyncScene Plugin](https://github.com/EiTaNBaRiBoA/AsyncScene)
- [GoTut - Loading Screen Tutorial](https://www.gotut.net/loading-screen-in-godot-4/)
- [GDQuest - Scene Transitions](https://www.gdquest.com/tutorial/godot/2d/scene-transition-rect/)

### Audio Manager
- [NightQuest Games - Audio System](https://www.nightquestgames.com/building-a-simple-audio-system-in-godot/)
- [Nathan Hoad's Sound Manager](https://github.com/nathanhoad/godot_sound_manager)
- [KidsCanCode - Audio Manager](https://kidscancode.org/godot_recipes/4.x/audio/audio_manager/index.html)
- [GDQuest - Music Crossfade](https://www.gdquest.com/tutorial/godot/audio/background-music-transition/)

### UI Systems
- [Godot Forum - UI Difficulty](https://forum.godotengine.org/t/the-ui-system-of-godot-is-too-difficult-to-use/107080)
- [Medium - Grid Inventory System](https://medium.com/@thrivevolt/making-a-grid-inventory-system-with-godot-727efedb71f7)
- [Maaack's Game Template](https://github.com/Maaack/Godot-Game-Template)
- [Chickensoft - Display Scaling](https://chickensoft.games/blog/display-scaling)

### Input System
- [KoBeWi's Godot-Input-Remap](https://github.com/KoBeWi/Godot-Input-Remap)
- [GoTut - Custom Key Bindings](https://www.gotut.net/custom-key-bindings-in-godot-4/)
- [GDQuest - Input Remapping](https://www.gdquest.com/tutorial/godot/ui/user-interface-tutorials/chapter/08-input-remapping/)
- [Toxigon - Input Mapping](https://toxigon.com/godot-input-mapping-tutorial)

### Shaders
- [GodotShaders.com](https://godotshaders.com/)
- [GDQuest Shaders Repository](https://github.com/gdquest-demos/godot-shaders)
- [Shaggy Dev - UI Post-Processing](https://shaggydev.com/2025/04/09/godot-ui-postprocessing-shaders/)
- [Godot Docs - GLSL Conversion](https://docs.godotengine.org/en/stable/tutorials/shaders/converting_glsl_to_godot_shaders.html)

### AI Context Files
- [BlueBirdBack godot-cursorrules](https://github.com/BlueBirdBack/godot-cursorrules)
- [awesome-cursor-rules-mdc](https://github.com/sanjeed5/awesome-cursor-rules-mdc)
- [GitHub Issue - llms-full.txt](https://github.com/godotengine/godot-docs/issues/10549)

### Templates & Market Analysis
- [Maaack's Game Template](https://github.com/Maaack/Godot-Game-Template) - 1,200+ stars
- [Crystal Bit GGT](https://github.com/crystal-bit/godot-game-template) - 849 stars
- [itch.io Godot Templates](https://itch.io/game-assets/tag-godot/tag-template)
- [Godot Asset Library](https://godotengine.org/asset-library/asset)

---

*Research compiled: January 2026*
