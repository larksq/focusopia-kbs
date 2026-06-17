---
doc_type: short
full_text: sources/0155 - Color-Pair Guided Robust Zero-Shot 6D Pose Estimation and Tracking of Cluttered Objects on Edge Devices.md
---

# 0155. Color-Pair Guided Robust Zero-Shot 6D Pose Estimation and Tracking of Cluttered Objects on Edge Devices

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Color-Pair Guided Robust Zero-Shot 6D Pose Estimation and Tracking of Cluttered Objects on Edge Devices
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.23647v1
- PDF: https://arxiv.org/pdf/2509.23647v1

## Abstract-backed summary

Robust 6D pose estimation of novel objects under challenging illumination remains a significant
challenge, often requiring a trade-off between accurate initial pose estimation and efficient
real-time tracking. We present a unified framework explicitly designed for efficient execution on
edge devices, which synergizes a robust initial estimation module with a fast motion-based tracker.
The key to our approach is a shared, lighting-invariant color-pair feature representation that forms
a consistent foundation for both stages. For initial estimation, this feature facilitates robust
registration between the live RGB-D view and the object's 3D mesh. For tracking, the same feature
logic validates temporal correspondences, enabling a lightweight model to reliably regress the
object's motion. Extensive experiments on benchmark datasets demonstrate that our integrated
approach is both effective and robust, providing competitive pose estimation accuracy while
maintaining high-fidelity tracking even through abrupt pose changes.

## Key concepts

- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/significant-challenge|Significant Challenge]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0155 - Color-Pair Guided Robust Zero-Shot 6D Pose Estimation and Tracking of Cluttered Objects on Edge Devices]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xingjian Yang, Ashis G. Banerjee

