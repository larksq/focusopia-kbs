---
sources: [summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models.md, summaries/0039 - Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements.md]
brief: A representation that jointly models how content occupies space and evolves over time.
---

# Spatiotemporal Representation

## Definition
Spatiotemporal representation is a way of encoding data so that **spatial structure** and **temporal change** are modeled together. Instead of treating each frame or location independently, it captures how objects, features, or attributes evolve over time while remaining anchored in space.

This concept is central to dynamic scene understanding, video modeling, motion-aware rendering, 4D reconstruction, and motion transfer from generated video to 3D assets.

## Why it matters
Many real-world signals are not static. In videos and dynamic 3D scenes, objects move, deform, appear, and disappear across frames. A strong spatiotemporal representation helps a model:

- preserve identity across time,
- handle motion consistently,
- interpolate or reconstruct missing observations,
- remain robust when inter-frame motion is large,
- and transfer motion between different representations, such as from video to a humanoid mesh.

Without a good spatiotemporal representation, models can blur motion, lose fast-moving objects, or fail to align features across time.

## In [[summaries/0039 - Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements]]
The paper on **Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements** motivates this concept directly. It shows that traditional 4D Gaussian splatting methods can fail when motion between frames is large, because Gaussian attributes are difficult to learn reliably from sparse temporal observations.

The proposed SPIN-4DGS approach improves this by learning Gaussian attributes from **explicitly collected spatiotemporal positions**. This shifts the modeling problem from predicting temporal displacement alone to learning a shared representation over space and time.

Key spatiotemporal ideas from the paper include:

- **Explicit spatiotemporal sampling**: attributes are learned from positions in both space and time.
- **Shared representations across Gaussians**: the model generalizes better across dynamic states.
- **Implicit prediction network**: a lightweight feed-forward network predicts attributes instead of storing them everywhere.
- **Robustness to fast motion**: the representation remains stable even under large inter-frame displacements.

## In [[summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models]]
The paper **Animating the Uncaptured: Humanoid Mesh Animation with Video Diffusion Models** extends the idea in a different direction: instead of representing motion only within a 3D reconstruction pipeline, it uses a spatiotemporal bridge between a static humanoid mesh and a generated video.

Given a text prompt and an input mesh, the method first synthesizes a video conditioned on a rendered image of the mesh. The generated video carries a **spatiotemporal motion prior**: the motion is expressed as coherent changes across frames, not as isolated frame-by-frame predictions. That temporal coherence is then transferred back into 3D through an underlying [[concepts/smpl|SMPL]] representation and motion optimization.

This makes spatiotemporal representation important in two distinct spaces at once:

- **in video space**, where a diffusion model produces coherent motion over time;
- **in mesh space**, where that motion must be grounded onto a 3D humanoid body.

Key spatiotemporal ideas from the paper include:

- **Video-conditioned motion synthesis**: motion is generated as a temporally consistent sequence rather than as a single pose.
- **Mesh-to-video-to-mesh transfer**: a static 3D asset is animated by moving through an intermediate spatiotemporal video representation.
- **Motion priors from generative video models**: the model uses learned human motion patterns captured across many frames and actions.
- **SMPL-based alignment**: temporal dynamics from the video are mapped back into a structured 3D body model.

This paper shows that spatiotemporal representation is not limited to reconstruction or scene modeling; it can also serve as the interface between generative video models and 3D animation.

## Core properties
A useful spatiotemporal representation usually has these properties:

### 1. Temporal continuity
It preserves the idea that nearby times should have related states, even when objects move quickly.

### 2. Spatial grounding
Features remain tied to physical locations or scene geometry rather than existing only as abstract frame-level descriptors.

### 3. Motion awareness
The representation can capture movement, deformation, and occlusion changes over time.

### 4. Generalization across frames
It supports interpolation and extrapolation beyond the exact frames seen during training.

### 5. Transferability across modalities
It can move information between video, 3D geometry, and parametric body models, enabling pipelines such as [[concepts/text-to-motion]] and video-to-mesh animation.

## In dynamic rendering and reconstruction
In [[concepts/dynamic-rendering]] and 4D reconstruction, spatiotemporal representation is often the difference between:

- a scene that reconstructs cleanly over time, and
- one that loses fast-moving content or produces unstable artifacts.

This is especially important in challenging scenes such as sports footage, where large object displacement between frames is common.

The same principle also applies to animation workflows: when motion must be transferred from a generated video to a 3D humanoid, the representation has to preserve coherent time-evolving structure well enough to remain usable after the mapping step.

## Related concepts
- [[concepts/4d-gaussian-splatting]]
- [[concepts/dynamic-rendering]]
- [[concepts/4d-reconstruction]]
- [[concepts/implicit-representation]]
- [[concepts/motion-modeling]]
- [[concepts/video-diffusion-models]]
- [[concepts/smpl]]
- [[concepts/text-to-motion]]

## Summary
Spatiotemporal representation is the foundation for modeling dynamic data in a way that respects both space and time. In 4D reconstruction, it enables faithful handling of fast motion. In video diffusion-based animation, it becomes the bridge that carries motion from generated video back into a 3D humanoid mesh, making realistic motion transfer possible.