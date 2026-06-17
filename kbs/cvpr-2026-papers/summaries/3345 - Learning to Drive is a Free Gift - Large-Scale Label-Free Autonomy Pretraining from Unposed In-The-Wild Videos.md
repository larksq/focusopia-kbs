---
doc_type: short
full_text: sources/3345 - Learning to Drive is a Free Gift - Large-Scale Label-Free Autonomy Pretraining from Unposed In-The-Wild Videos.md
---

# 3345. Learning to Drive is a Free Gift: Large-Scale Label-Free Autonomy Pretraining from Unposed In-The-Wild Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Drive is a Free Gift: Large-Scale Label-Free Autonomy Pretraining from Unposed In-The-Wild Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Strong_Learning_to_Drive_is_a_Free_Gift_Large-Scale_Label-Free_Autonomy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Strong_Learning_to_Drive_is_a_Free_Gift_Large-Scale_Label-Free_Autonomy_CVPR_2026_paper.pdf

## Abstract-backed summary

Ego-centric driving videos available online provide an abundant source of visual data for autonomous
driving, yet their lack of annotations makes it difficult to learn representations that capture both
semantic structure and 3D geometry. Recent advances in large feedforward spatial models demonstrate
that point maps and ego-motion can be inferred in a single forward pass, suggesting a promising
direction for scalable driving perception. We therefore propose a label-free, teacher-guided
framework for learning autonomous driving representations directly from unposed videos. Unlike prior
self-supervised approaches that focus primarily on frame-to-frame consistency, we posit that safe
and reactive driving depends critically on temporal context. To this end, we leverage a feedforward
architecture equipped with a lightweight autoregressive module, trained using multi-modal
supervisory signals that guide the model to jointly predict current and future point maps, camera
poses, semantic layouts, and motion masks. Multi-modal teachers provide sequence-level
pseudo-supervision, enabling LFG to learn a unified pseudo-4D representation from raw YouTube videos
without poses, labels, or LiDAR. The resulting encoder not only transfers effectively to downstream
autonomous driving planning on the NAVSIM benchmark, surpassing multi-camera and LiDAR baselines
with only a single monocular camera, but also yields strong performance when evaluated on a range of
semantic, geometric, and motion prediction tasks. These geometry- and motion-aware features position
LFG as a compelling video-centric foundation model for autonomous driving.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3345 - Learning to Drive is a Free Gift - Large-Scale Label-Free Autonomy Pretraining from Unposed In-The-Wild Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Strong, Matthew, Chang, Wei-Jer, Herau, Quentin, Yang, Jiezhi, Hu, Yihan, Peng, Chensheng, Zhan, Wei

