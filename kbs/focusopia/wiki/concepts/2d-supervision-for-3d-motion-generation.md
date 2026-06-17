---
sources: [summaries/videomdm-2d-supervision.md]
brief: Training 3D motion models from accurate 2D pose signals instead of 3D labels
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2297
focusopia_cluster_tags:
  - focusopia/cluster/2d-supervision-for-3d-motion-generation-2297
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/2d-supervision-for-3d-motion-generation-2297
---

# 2D Supervision for 3D Motion Generation

## Overview
2D supervision for 3D motion generation is a training paradigm where a model learns realistic 3D human motion without direct 3D ground-truth annotations. Instead, it relies on accurate 2D keypoints extracted from monocular video, often combined with a learned lifting model and projection-based losses. A key example is [[summaries/videomdm-2d-supervision]], which shows that this setup can approach the performance of fully 3D-supervised motion generators.

## Core idea
The central insight is that 2D pose observations contain enough information to constrain many aspects of human motion, especially when used at scale and paired with a strong prior. Rather than supervising a model in 3D directly, the system:

1. starts from approximate 3D poses produced by a pretrained 2D-to-3D lifter,
2. denoises or refines motion in 3D space,
3. projects the predicted motion back into 2D,
4. compares the result to accurate keypoints.

This makes the learning signal cheaper and easier to obtain than 3D motion capture data, while still allowing the model to learn a coherent 3D motion manifold.

## Why it matters
3D motion generation has traditionally depended on expensive and limited 3D supervision. 2D supervision reduces that dependency and opens the door to training from large collections of ordinary video. This is especially valuable for:

- [[concepts/weak-supervision]] in motion learning
- scalable motion prior training
- video-based motion capture alternatives
- downstream use in [[concepts/robot-vla]] and [[concepts/physical-general-intelligence]]

## How it works in practice
A typical 2D-supervised 3D motion pipeline includes:

### 1. Accurate 2D pose extraction
Pose keypoints are detected from monocular videos. These keypoints serve as the main supervision source.

### 2. Noisy 3D pseudo-labels
A pretrained lifter converts 2D poses into approximate 3D poses. These pseudo-labels are useful but imperfect, so they are treated as noisy teacher signals rather than ground truth.

### 3. 3D generative modeling
A diffusion-based or similarly expressive model learns to denoise or generate plausible 3D motion sequences.

### 4. Reprojection-based training loss
The model's 3D output is projected back into 2D, and the reprojection is matched against the observed keypoints. In VideoMDM, this is presented as a depth-weighted 2D loss that approximates 3D supervision under mild assumptions.

### 5. Motion regularization
Temporal and structural priors, such as velocity consistency and representation alignment, help preserve smoothness and realism.

## Key properties
### Advantages
- Removes the need for dense 3D annotations
- Enables learning from real video footage
- Can still produce high-quality 3D motion priors
- Supports training at larger scale than mocap-based approaches

### Limitations
- 2D observations are inherently ambiguous about depth
- Performance depends on the quality of 2D keypoints and the lifter
- Strong priors are needed to resolve 3D ambiguity robustly

## Example from the literature
[[summaries/videomdm-2d-supervision]] shows that this approach can nearly close the gap to fully 3D-supervised motion generation on HumanML3D and produce motions on real video datasets that humans prefer.

## Related concepts
- [[concepts/weak-supervision]]
- [[concepts/3d-human-motion-generation]]
- [[concepts/human-pose-estimation]]
- [[concepts/video-based-motion-learning]]
- [[concepts/robot-vla]]
- [[concepts/physical-general-intelligence]]

## Takeaway
2D supervision is a practical and powerful alternative to 3D labels for learning 3D motion generators, especially when combined with diffusion models, lifting priors, and reprojection losses.