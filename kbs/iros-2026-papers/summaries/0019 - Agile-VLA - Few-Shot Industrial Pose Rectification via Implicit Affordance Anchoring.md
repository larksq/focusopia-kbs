---
doc_type: short
full_text: sources/0019 - Agile-VLA - Few-Shot Industrial Pose Rectification via Implicit Affordance Anchoring.md
---

# 0019. Agile-VLA: Few-Shot Industrial Pose Rectification via Implicit Affordance Anchoring

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Agile-VLA: Few-Shot Industrial Pose Rectification via Implicit Affordance Anchoring
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.22899v1
- PDF: https://arxiv.org/pdf/2603.22899v1

## Abstract-backed summary

Deploying Vision-Language-Action (VLA) models on resource-constrained edge platforms encounters a
fundamental conflict between high-latency semantic inference and the high-frequency control required
for dynamic manipulation. To address the challenge, this paper presents Agile-VLA, a hierarchical
framework designed for industrial pose reorientation tasks on edge devices such as the NVIDIA Jetson
Orin Nano. The core innovation is an Implicit Affordance Anchoring mechanism that directly maps
geometric visual cues, specifically centroid and rim keypoint anchors, into structured parametric
action primitives, thereby substantially reducing reliance on high-latency semantic inference during
closed-loop control. By decoupling perception (10 Hz) from control (50 Hz) via an asynchronous
dual-stream architecture, the system effectively mitigates the frequency mismatch inherent in
edge-based robot learning. Experimental results on a standard 6-DoF manipulator demonstrate that
Agile-VLA achieves robust rectification of complex, irregular workpieces using only 5-shot
demonstrations through extrinsic dexterity.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/affordance-anchoring|Affordance Anchoring]]
- [[concepts/affordance-anchoring-deploying|Affordance Anchoring Deploying]]
- [[concepts/agile-vla|Agile VLA]]

## Source note

- [[sources/0019 - Agile-VLA - Few-Shot Industrial Pose Rectification via Implicit Affordance Anchoring]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Teng Yan, Zhengyang Pei, Chengyu Shi, Yue Yu, Yikun Chen, Zilong Zhu, Zelin Fang, Kaile Guo, Zihang Wang, Peigen Tian, Bingzhuo Zhong

