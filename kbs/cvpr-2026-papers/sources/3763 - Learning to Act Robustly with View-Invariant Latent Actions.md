---
doc_type: source
venue: CVPR 2026
paper_index: 3763
---

# 3763. Learning to Act Robustly with View-Invariant Latent Actions

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_Learning_to_Act_Robustly_with_View-Invariant_Latent_Actions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_Learning_to_Act_Robustly_with_View-Invariant_Latent_Actions_CVPR_2026_paper.pdf
- Authors: Jeong, Youngjoon, Chun, Junha, Kim, Taesup
- Local PDF: not downloaded

## Linked summary

- [[summaries/3763 - Learning to Act Robustly with View-Invariant Latent Actions]]

## Concepts

- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Vision-based robotic policies often struggle with even minor viewpoint changes, underscoring the
need for view-invariant visual representations. This challenge becomes more pronounced in real-world
settings, where viewpoint variability is unavoidable and can significantly disrupt policy
performance. Existing methods typically learn invariance from multi-view observations at the scene
level, but such approaches rely on visual appearance and fail to incorporate the physical dynamics
essential for robust generalization. We propose View-Invariant Latent Action (VILA), which models a
latent action capturing transition patterns across trajectories to learn view-invariant
representations grounded in physical dynamics. VILA aligns these latent actions across viewpoints
using an action-guided objective based on ground-truth action sequences. Experiments in both
simulation and the real world show that VILA-based policies generalize effectively to unseen
viewpoints and transfer well to new tasks, establishing VILA as a strong pretraining framework that
improves resilience to viewpoint shifts and downstream learning performance.

