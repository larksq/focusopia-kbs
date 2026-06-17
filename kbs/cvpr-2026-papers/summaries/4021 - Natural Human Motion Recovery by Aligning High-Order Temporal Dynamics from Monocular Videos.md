---
doc_type: short
full_text: sources/4021 - Natural Human Motion Recovery by Aligning High-Order Temporal Dynamics from Monocular Videos.md
---

# 4021. Natural Human Motion Recovery by Aligning High-Order Temporal Dynamics from Monocular Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Natural Human Motion Recovery by Aligning High-Order Temporal Dynamics from Monocular Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wei_Natural_Human_Motion_Recovery_by_Aligning_High-Order_Temporal_Dynamics_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wei_Natural_Human_Motion_Recovery_by_Aligning_High-Order_Temporal_Dynamics_from_CVPR_2026_paper.pdf

## Abstract-backed summary

Human motion recovered from monocular videos often appears overly smooth or dynamically
inconsistent, even when joint positions are numerically accurate. We observe that this limitation
stems from the absence of reliable high-order temporal cues--velocity and acceleration--which are
essential for reconstructing motion that exhibits realistic momentum, timing, and high-frequency
detail. We introduce HTD-Refine, a post-processing framework that augments existing Human Motion
Recovery (HMR) pipelines using explicitly estimated high-order temporal dynamics. At the core of our
system is PVA-Net, a temporal transformer that infers per-joint 2D positions, 3D velocities, and 3D
accelerations directly from a monocular video. These predicted dynamics serve as soft yet
informative constraints in a global optimization procedure that refines world-space trajectories,
significantly reducing jitter, suppressing oversmoothing, and restoring physically plausible motion.
Extensive experiments on challenging in-the-wild benchmarks show that HTD-Refine consistently
improves state-of-the-art HMR methods, yielding more accurate global trajectories and substantially
more natural motion dynamics. Our results highlight the critical role of high-order temporal
modeling in advancing monocular human motion recovery.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/4021 - Natural Human Motion Recovery by Aligning High-Order Temporal Dynamics from Monocular Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wei, Dingkun, Shen, Zehong, Xia, Yan, Pavlakos, Georgios, Shen, Yujun, Zhou, Xiaowei

