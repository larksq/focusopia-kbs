---
doc_type: short
full_text: sources/0169 - A Bayesian Modeling Framework for Estimation and Ground Segmentation of Cluttered Staircases.md
---

# 0169. A Bayesian Modeling Framework for Estimation and Ground Segmentation of Cluttered Staircases

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** A Bayesian Modeling Framework for Estimation and Ground Segmentation of Cluttered Staircases
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2501.04170v2
- PDF: https://arxiv.org/pdf/2501.04170v2

## Abstract-backed summary

Autonomous robot navigation in complex environments requires robust perception as well as high-level
scene understanding due to perceptual challenges, such as occlusions, and uncertainty introduced by
robot movement. For example, a robot climbing a cluttered staircase can misinterpret clutter as a
step, misrepresenting the state and compromising safety. This requires robust state estimation
methods capable of inferring the underlying structure of the environment even from incomplete sensor
data. In this paper, we introduce a novel method for robust state estimation of staircases. To
address the challenge of perceiving occluded staircases extending beyond the robot's field-of-view,
our approach combines an infinite-width staircase representation with a finite endpoint state to
capture the overall staircase structure. This representation is integrated into a Bayesian inference
framework to fuse noisy measurements enabling accurate estimation of staircase location even with
partial observations and occlusions. Additionally, we present a segmentation algorithm that works in
conjunction with the staircase estimation pipeline to accurately identify clutter-free regions on a
staircase. Our method is extensively evaluated on real robot across diverse staircases,
demonstrating significant improvements in estimation accuracy and segmentation performance compared
to baseline approaches.

## Key concepts

- [[concepts/challenges-such|Challenges Such]]
- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/complex-environments|Complex Environments]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0169 - A Bayesian Modeling Framework for Estimation and Ground Segmentation of Cluttered Staircases]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Prasanna Sriganesh, Burhanuddin Shirose, Matthew Travers

