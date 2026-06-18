---
doc_type: short
full_text: sources/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models.md
---

# Animating the Uncaptured: Humanoid Mesh Animation with Video Diffusion Models

## Summary
This paper presents a method for synthesizing 4D animated sequences from a static 3D humanoid mesh using motion priors learned by [[concepts/video-diffusion-models|video diffusion models]]. Given an input mesh and a text prompt describing the desired action, the method first generates a video conditioned on a rendered image of the mesh. It then extracts the implied motion and transfers it back to the 3D character through an underlying [[concepts/smpl|SMPL]] representation and motion optimization, producing an animated mesh sequence.

## Core idea
The key insight is that large generative video models contain strong general-purpose motion knowledge across many human actions. Instead of directly authoring mesh animation, the system uses the video model as a motion prior and adapts its output to a humanoid 3D asset.

## Method overview
1. **Input**: a static 3D humanoid mesh and a text prompt.
2. **Video synthesis**: render the mesh to an image and condition a video diffusion model on that image plus the prompt.
3. **Motion transfer**: infer motion from the generated video.
4. **3D animation**: fit the motion to the mesh through [[concepts/motion-optimization|motion optimization]] with an SMPL-based body representation.
5. **Output**: a realistic 4D animated sequence for the original mesh.

## Key contributions
- Introduces a pipeline for animating unseen humanoid meshes using text-driven video generation.
- Reuses motion priors from [[concepts/generative-video-models|generative video models]] instead of training a dedicated animation model from scratch.
- Bridges 2D video generation and 3D character animation through a body-model-based transfer step.
- Provides a cost-effective and accessible approach to generating diverse humanoid animations.

## Why it matters
This work is notable for connecting [[concepts/text-to-motion|text-to-motion]] generation with 3D character animation. It suggests that video diffusion models can serve as a practical motion source for graphics workflows, reducing the need for manual keyframing or large animation datasets.

## Keywords
Motion generation, Motion tracking and transfer, [[concepts/humanoid-animation|humanoid animation]], [[concepts/4d-animation|4D animation]], [[concepts/video-diffusion-models|video diffusion models]]

## Source
- Paper title: Animating the Uncaptured: Humanoid Mesh Animation with Video Diffusion Models
- OpenReview: https://openreview.net/forum?id=DIPeQTxpe7
- PDF: https://openreview.net/pdf/9f528ee8d6165d6fa414826b64e905c265dc5936.pdf
- Venue: ICLR 2026 Poster

## Related Concepts
- [[concepts/motion-transfer]]
- [[concepts/text-to-motion]]
- [[concepts/transfer-learning]]
- [[concepts/multi-modal-learning]]
- [[concepts/spatiotemporal-representation]]
- [[concepts/prompt-conditioned-control]]
- [[concepts/physics-based-simulation]]
- [[concepts/video-diffusion-models]]
- [[concepts/humanoid-animation]]
