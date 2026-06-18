---
sources: [summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models.md]
brief: Transferring motion from one representation to another, often via optimization.
---

# Motion Transfer

Motion transfer is the process of taking motion inferred from one source and applying it to another target representation, such as a 3D character, mesh, or articulated body model. The goal is to preserve the dynamics, timing, and intent of the original movement while adapting it to the constraints of the target asset.

## What it does

Motion transfer bridges a gap between motion generation and usable animation. A source may be:

- a generated video
- a captured performance
- a reference animation
- a pose sequence

The target may be:

- a humanoid mesh
- a rigged character
- an SMPL body model
- a specific avatar with different proportions

The transfer step typically involves estimating pose, trajectory, or skeletal motion from the source and then fitting or retargeting that motion to the destination.

## Why it matters

Motion transfer is important because motion is often easier to observe or generate in one modality than to author directly in the final 3D format. In graphics and animation workflows, it enables:

- reuse of motion priors
- faster character animation
- adaptation across different body shapes or meshes
- conversion from 2D motion cues to 3D animation

## In [[summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models]]

The paper uses motion transfer as the core link between generated video and the final animated humanoid mesh. Its workflow is:

1. start with a static 3D humanoid mesh and a text prompt
2. generate a video conditioned on the rendered mesh image
3. infer motion from the generated video
4. transfer that motion to the 3D mesh through an underlying [[concepts/smpl|SMPL]] representation and motion optimization

In this setting, motion transfer is what makes video diffusion models useful for 3D character animation. The generated video is not the end product; it serves as a motion source that is mapped back into a deformable 3D body representation.

## Common ingredients

Motion transfer systems often combine several ideas:

- [[concepts/motion-optimization|motion optimization]] to align estimated motion with a target model
- body-model priors such as [[concepts/smpl|SMPL]]
- pose estimation or tracking from images or video
- retargeting to handle differences in body proportion or topology

## Related concepts

- [[concepts/text-to-motion|text-to-motion]]
- [[concepts/humanoid-animation|humanoid animation]]
- [[concepts/video-diffusion-models|video diffusion models]]
- [[concepts/4d-animation|4D animation]]
- [[concepts/generative-video-models|generative video models]]
- [[summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models]]

## Short definition

Motion transfer converts motion from a source signal into a form that can drive a target character or model.