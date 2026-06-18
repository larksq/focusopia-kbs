---
sources: [summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models.md]
brief: Generating motion sequences from text prompts for animated characters.
---

# Text-to-Motion Generation

Text-to-motion generation is the task of synthesizing a motion sequence from a natural-language description. The goal is to translate semantic intent such as *walking casually*, *jumping excitedly*, or *dancing energetically* into temporally coherent movement that can drive a character, avatar, or humanoid mesh.

## What it captures

Text-to-motion systems map language to motion structure, including:
- **Action type**: what the character is doing
- **Style or intensity**: e.g. slow, energetic, careful
- **Temporal dynamics**: rhythm, pacing, and transitions
- **Pose and body coordination**: how limbs, torso, and balance evolve over time

This makes the concept useful for animation, graphics, robotics-inspired simulation, and content generation workflows.

## Why it matters

Text is a compact and flexible control signal. Compared with manual keyframing, text-to-motion can:
- speed up animation creation
- enable rapid iteration over many movement variants
- support non-expert users
- provide a bridge between language understanding and physical movement

## Relation to the source document

In [[summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models]], text-to-motion is used indirectly: a text prompt guides a video diffusion model to generate a motion-rich video, and that motion is then transferred to a static 3D humanoid mesh. The paper shows how [[concepts/video-diffusion-models]] can act as a strong motion prior for [[concepts/humanoid-animation]] and [[concepts/motion-optimization]].

## Key ideas in practice

A text-to-motion pipeline often includes:
1. **Prompt interpretation** — understanding the action described in language.
2. **Motion synthesis** — generating a plausible motion trajectory.
3. **Temporal refinement** — ensuring smooth transitions and stable timing.
4. **Character binding** — attaching the motion to a skeleton, rig, or mesh.

In the cited paper, the novel twist is that motion is not generated directly as a skeleton sequence. Instead, language controls a video generator, and the resulting video is used to infer motion for the 3D model.

## Related concepts

- [[concepts/generative-video-models]]
- [[concepts/video-diffusion-models]]
- [[concepts/humanoid-animation]]
- [[concepts/motion-optimization]]
- [[concepts/4d-animation]]

## Summary

Text-to-motion generation converts language into animate movement. In modern systems, it may produce motion directly or serve as the planning layer for downstream transfer into 3D character animation, as demonstrated by [[summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models]].