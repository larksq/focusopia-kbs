---
sources: [summaries/0039 - Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements.md]
brief: Reconstructing dynamic 3D scenes across time from multi-view observations.
---

# 4D Reconstruction

## Overview
4D reconstruction refers to building a scene representation that changes over time, capturing not only **3D geometry** but also **temporal dynamics**. It is used for dynamic scenes where objects move, deform, appear, or disappear across frames.

In practice, 4D reconstruction aims to model a **time-varying scene** so that it can be rendered consistently from novel viewpoints and at different moments in time. This makes it a core concept for [[concepts/dynamic-rendering]], [[concepts/spatiotemporal-representation]], and related dynamic scene modeling methods.

## What makes it different from 3D reconstruction
A static 3D reconstruction represents a scene at one moment. 4D reconstruction extends this by adding time as an additional dimension, so the model must account for:

- Motion of rigid and non-rigid objects
- Large changes between neighboring frames
- Occlusion and reappearance over time
- Temporal consistency across the reconstructed scene

This additional temporal dimension makes the task substantially harder than static reconstruction, especially when motion is fast or frame spacing is large.

## Key challenges
4D reconstruction is difficult because the model must preserve both spatial detail and temporal coherence. Common challenges include:

- **Large inter-frame displacements**: objects may move far between frames, making correspondence difficult
- **Fast motion blur or loss of detail**: dynamic regions can be underrepresented
- **Memory and optimization cost**: dense time-dependent representations can be expensive
- **Stability of scene attributes**: attributes learned separately at many time points may not generalize well across time

These challenges are especially visible in sports and other high-motion scenes.

## Relevance in the source paper
The paper [[summaries/0039 - Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements]] addresses a common failure mode in 4D reconstruction: methods based on 4D Gaussian splatting can struggle when motion between frames is large. In such settings, Gaussians may be poorly learned, and fast-moving objects can disappear from the reconstruction.

The paper's proposed SPIN-4DGS approach improves 4D reconstruction by:

- Learning Gaussian attributes from **explicit spatiotemporal positions**
- Using an **implicit feed-forward network** rather than optimizing attributes independently everywhere in time
- Improving robustness to **fast motion** and **large inter-frame displacements**
- Better preserving dynamic content in challenging scenes

This makes the paper a concrete example of how 4D reconstruction methods can be adapted for high-motion environments.

## Related ideas
- [[concepts/4d-gaussian-splatting]]
- [[concepts/dynamic-rendering]]
- [[concepts/spatiotemporal-representation]]
- [[summaries/0039 - Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements]]

## Practical takeaway
4D reconstruction is the foundation for representing and rendering dynamic scenes over time, and its success depends heavily on how well a method handles temporal motion, especially in fast-changing scenes.