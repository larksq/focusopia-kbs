---
doc_type: short
full_text: sources/videomdm-2d-supervision.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2415
focusopia_cluster_tags:
  - focusopia/cluster/videomdm-towards-3d-human-motion-generation-from-2d-supervision-2415
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/videomdm-towards-3d-human-motion-generation-from-2d-supervision-2415
---

# VideoMDM: Towards 3D Human Motion Generation From 2D Supervision

## Overview
VideoMDM is a diffusion-based framework for training a [[concepts/3d-human-motion-generation]] model using only accurate 2D pose supervision extracted from monocular videos. The key idea is to avoid requiring any 3D ground-truth motion annotations while still learning a coherent 3D motion manifold.

## Main idea
The method uses a pretrained 2D-to-3D lifter as a noisy teacher to produce approximate 3D pose sequences. These pseudo-3D sequences are then diffused and denoised by the model in 3D, while the training signal comes from projecting the prediction back into 2D and comparing it against accurate keypoints.

This makes VideoMDM a form of [[concepts/weak-supervision]] for 3D motion generation, where high-quality 2D annotations stand in for expensive 3D labels.

## Core contributions
- Trains 3D human motion priors directly from 2D pose supervision.
- Uses a noisy teacher strategy based on a pretrained 2D-to-3D lifter.
- Supervises training through 2D reprojection instead of 3D ground truth.
- Adapts standard 3D motion regularizers to the 2D-supervision setting.
- Learns a structured 3D motion manifold during training rather than only lifting motions at inference.

## Technical approach
### 1. Noisy teacher initialization
A pretrained lifter generates approximate 3D pose sequences from monocular video poses. These predictions are not treated as ground truth; instead, they serve as imperfect but useful supervision signals.

### 2. Diffusion in 3D motion space
VideoMDM applies a diffusion model to these approximate 3D motions and denoises them in latent 3D motion space. This encourages the model to learn realistic motion structure rather than merely reconstructing lifted poses.

### 3. 2D reprojection supervision
The model's 3D output is reprojected into image space and matched against accurate 2D keypoints. The paper argues that, under mild assumptions, a depth-weighted 2D reprojection loss is equivalent in expectation to direct 3D supervision.

### 4. Motion regularization
The method adapts regularizers commonly used in 3D motion modeling, especially:
- velocity consistency
- over-parameterized representation alignment

These help stabilize motion dynamics and preserve temporal coherence.

## Findings
VideoMDM performs strongly despite using only 2D supervision:
- On [[concepts/HumanML3D]], it nearly closes the gap to fully 3D-supervised MDM.
- Reported FID improves from 0.88 for VideoMDM versus 0.54 for fully 3D-supervised MDM.
- On real-world datasets such as Fit3D and NBA, the generated motions are preferred by humans and show strong quantitative performance.

## Why it matters
The paper shows that accurate 2D pose annotations can be enough to learn useful 3D motion priors, reducing dependence on costly 3D motion capture data. This is relevant to [[concepts/robot-vla]], simulation-to-real transfer, and broader efforts toward [[concepts/physical-general-intelligence]] where learning from weak supervision and videos is valuable.

## Takeaway
VideoMDM demonstrates that 3D human motion generation can be trained from 2D supervision alone, while still approaching the quality of fully supervised systems.

## Related Concepts
- [[concepts/2d-supervision-for-3d-motion-generation]]
- [[concepts/weak-supervision-for-video-understanding]]
- [[concepts/motion-grounding]]
- [[concepts/egocentric-motion-priors]]
- [[concepts/synthetic-imitation-learning]]
- [[concepts/video-foundation-models]]
- [[concepts/embodied-trajectory-coupled-data]]
- [[concepts/spatial-visual-imitation]]
