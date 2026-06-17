---
doc_type: source
venue: CVPR 2026
paper_index: 454
---

# 0454. OnlineHMR: Video-based Online World-Grounded Human Mesh Recovery

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_OnlineHMR_Video-based_Online_World-Grounded_Human_Mesh_Recovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_OnlineHMR_Video-based_Online_World-Grounded_Human_Mesh_Recovery_CVPR_2026_paper.pdf
- Authors: Zhao, Yiwen, Zheng, Ce, Wang, Yufu, Yang, Hsueh-Han Daniel, Wen, Liting, Jeni, László A.
- Local PDF: not downloaded

## Linked summary

- [[summaries/0454 - OnlineHMR - Video-based Online World-Grounded Human Mesh Recovery]]

## Concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/human-mesh-recovery|Human Mesh Recovery]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]

## Abstract

Human mesh recovery (HMR) models 3D human body from monocular videos, with recent works extending it
to world-coordinate human trajectory and motion reconstruction. However, most existing methods
remain offline, relying on future frames or global optimization, which limits their applicability in
interactive feedback and perception-action loop scenarios such as AR/VR and telepresence. To address
this, we propose OnlineHMR, a fully online framework that jointly satisfies four essential criteria
of online processing, including system-level causality, faithfulness, temporal consistency, and
efficiency. Built upon a two-branch architecture, OnlineHMR enables streaming inference via a causal
key-value cache design and a curated sliding-window learning strategy. Meanwhile, a human-centric
incremental SLAM provides online world-grounded alignment under physically plausible trajectory
correction. Experimental results show that our method achieves performance comparable to existing
chunk-based approaches on the standard EMDB benchmark and highly dynamic custom videos, while
uniquely supporting online processing. Page and code are available at
https://tsukasane.github.io/Video-OnlineHMR/.

