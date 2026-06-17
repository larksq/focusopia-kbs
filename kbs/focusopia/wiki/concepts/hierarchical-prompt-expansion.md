---
sources: [summaries/omnidirector-camera-cloning.md]
brief: A layered prompt method that merges camera and content control signals.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2314
focusopia_cluster_tags:
  - focusopia/cluster/hierarchical-prompt-expansion-2314
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/hierarchical-prompt-expansion-2314
---

# Hierarchical Prompt Expansion

## Overview
Hierarchical Prompt Expansion is a control strategy that expands user or system guidance into a more detailed, structured prompt description before generation. In the context of [[summaries/omnidirector-camera-cloning]], it is used to harmonize multiple control signals—especially camera motion, characters, and actions—so a multimodal diffusion model can follow them together more reliably.

## Core idea
Instead of passing a short prompt directly into the model, the system first decomposes and enriches it in layers:

1. **Interpret the control signals** — identify the roles of camera motion, visual content, and scene behavior.
2. **Describe them systematically** — translate each signal into a more explicit natural-language form.
3. **Resolve relationships** — align camera instructions with content instructions so they do not conflict.
4. **Feed the expanded prompt to generation** — provide a clearer, more complete conditioning signal to the model.

This makes the prompt act less like a single instruction and more like a structured plan for generation.

## Why it matters
Hierarchical prompt expansion helps with one of the hardest problems in controlled video generation: combining multiple forms of guidance without losing consistency. In OmniDirector, this is important because the model must coordinate:

- camera trajectories
- characters
- actions
- multi-shot scene structure

A hierarchical expansion step improves controllability by making the final prompt more explicit and better aligned with the intended motion sequence.

## In OmniDirector
The source document describes a **novel hierarchical prompt expansion agent** that “harmoniously integrates different control signals” by systematically describing camera motion and visual content through understanding signal relationships. In practice, this means the agent:

- expands sparse camera instructions into richer motion descriptions
- adds scene-level detail needed for robust generation
- helps the model keep camera and content aligned across shots

This is part of OmniDirector’s broader effort to enable [[concepts/camera-control]] for [[concepts/multi-shot-generation]] using [[concepts/multimodal-diffusion-transformers]].

## Key characteristics
- **Hierarchical**: works in stages rather than a single rewrite
- **Expansion-oriented**: turns compact control into more explicit guidance
- **Relationship-aware**: considers how camera, action, and content interact
- **Control-preserving**: aims to improve clarity without losing the original intent

## Related concepts
- [[summaries/omnidirector-camera-cloning]]
- [[concepts/camera-control]]
- [[concepts/prompt-expansion]]
- [[concepts/video-generation]]
- [[concepts/multimodal-diffusion-transformers]]
- [[concepts/multi-shot-generation]]
