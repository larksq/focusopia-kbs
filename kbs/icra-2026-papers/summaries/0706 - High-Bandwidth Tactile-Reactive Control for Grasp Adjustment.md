---
doc_type: short
full_text: sources/0706 - High-Bandwidth Tactile-Reactive Control for Grasp Adjustment.md
---

# 0706. High-Bandwidth Tactile-Reactive Control for Grasp Adjustment

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** High-Bandwidth Tactile-Reactive Control for Grasp Adjustment
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.15876v1
- PDF: https://arxiv.org/pdf/2509.15876v1

## Abstract-backed summary

Vision-only grasping systems are fundamentally constrained by calibration errors, sensor noise, and
grasp pose prediction inaccuracies, leading to unavoidable contact uncertainty in the final stage of
grasping. High-bandwidth tactile feedback, when paired with a well-designed tactile-reactive
controller, can significantly improve robustness in the presence of perception errors. This paper
contributes to controller design by proposing a purely tactile-feedback grasp-adjustment algorithm.
The proposed controller requires neither prior knowledge of the object's geometry nor an accurate
grasp pose, and is capable of refining a grasp even when starting from a crude, imprecise initial
configuration and uncertain contact points. Through simulation studies and real-world experiments on
a 15-DoF arm-hand system (featuring an 8-DoF hand) equipped with fingertip tactile sensors operating
at 200 Hz, we demonstrate that our tactile-reactive grasping framework effectively improves grasp
stability.

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/perception-control|Perception Control]]

## Source note

- [[sources/0706 - High-Bandwidth Tactile-Reactive Control for Grasp Adjustment]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yonghyeon Lee, Tzu-Yuan Lin, Alexander Alexiev, Sangbae Kim

