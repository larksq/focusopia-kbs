---
doc_type: short
full_text: sources/0693 - Performance-Guided Refinement for Visual Aerial Navigation Using Editable Gaussian Splatting in FalconGym 2.0.md
---

# 0693. Performance-Guided Refinement for Visual Aerial Navigation Using Editable Gaussian Splatting in FalconGym 2.0

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Performance-Guided Refinement for Visual Aerial Navigation Using Editable Gaussian Splatting in FalconGym 2.0
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.02248v1
- PDF: https://arxiv.org/pdf/2510.02248v1

## Abstract-backed summary

Visual policy design is crucial for aerial navigation. However, state-of-the-art visual policies
often overfit to a single track and their performance degrades when track geometry changes. We
develop FalconGym 2.0, a photorealistic simulation framework built on Gaussian Splatting (GSplat)
with an Edit API that programmatically generates diverse static and dynamic tracks in milliseconds.
Leveraging FalconGym 2.0's editability, we propose a Performance-Guided Refinement (PGR) algorithm,
which concentrates visual policy's training on challenging tracks while iteratively improving its
performance. Across two case studies (fixed-wing UAVs and quadrotors) with distinct dynamics and
environments, we show that a single visual policy trained with PGR in FalconGym 2.0 outperforms
state-of-the-art baselines in generalization and robustness: it generalizes to three unseen tracks
with 100% success without per-track retraining and maintains higher success rates under gate-pose
perturbations. Finally, we demonstrate that the visual policy trained with PGR in FalconGym 2.0 can
be zero-shot sim-to-real transferred to a quadrotor hardware, achieving a 98.6% success rate (69 /
70 gates) over 30 trials spanning two three-gate tracks and a moving-gate track.

## Key concepts

- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0693 - Performance-Guided Refinement for Visual Aerial Navigation Using Editable Gaussian Splatting in FalconGym 2.0]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yan Miao, Ege Yuceel, Georgios Fainekos, Bardh Hoxha, Hideki Okamoto, Sayan Mitra

