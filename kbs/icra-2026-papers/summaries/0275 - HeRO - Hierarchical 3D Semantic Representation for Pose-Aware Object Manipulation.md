---
doc_type: short
full_text: sources/0275 - HeRO - Hierarchical 3D Semantic Representation for Pose-Aware Object Manipulation.md
---

# 0275. HeRO: Hierarchical 3D Semantic Representation for Pose-Aware Object Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** HeRO: Hierarchical 3D Semantic Representation for Pose-Aware Object Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.18817v1
- PDF: https://arxiv.org/pdf/2602.18817v1

## Abstract-backed summary

Imitation learning for robotic manipulation has progressed from 2D image policies to 3D
representations that explicitly encode geometry. Yet purely geometric policies often lack explicit
part-level semantics, which are critical for pose-aware manipulation (e.g., distinguishing a shoe's
toe from heel). In this paper, we present HeRO, a diffusion-based policy that couples geometry and
semantics via hierarchical semantic fields. HeRO employs dense semantics lifting to fuse
discriminative, geometry-sensitive features from DINOv2 with the smooth, globally coherent
correspondences from Stable Diffusion, yielding dense features that are both fine-grained and
spatially consistent. These features are processed and partitioned to construct a global field and a
set of local fields. A hierarchical conditioning module conditions the generative denoiser on global
and local fields using permutation-invariant network architecture, thereby avoiding order-sensitive
bias and producing a coherent control policy for pose-aware manipulation. In various tests, HeRO
establishes a new state-of-the-art, improving success on Place Dual Shoes by 12.3% and averaging
6.5% gains across six challenging pose-aware tasks. Code is available at
https://github.com/Chongyang-99/HeRO.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0275 - HeRO - Hierarchical 3D Semantic Representation for Pose-Aware Object Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chongyang Xu, Shen Cheng, Haipeng Li, Haoqiang Fan, Ziliang Feng, Shuaicheng Liu

