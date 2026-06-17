---
doc_type: short
full_text: sources/0820 - Lifelong Imitation Learning with Multimodal Latent Replay and Incremental Adjustment.md
---

# 0820. Lifelong Imitation Learning with Multimodal Latent Replay and Incremental Adjustment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Lifelong Imitation Learning with Multimodal Latent Replay and Incremental Adjustment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Lifelong_Imitation_Learning_with_Multimodal_Latent_Replay_and_Incremental_Adjustment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Lifelong_Imitation_Learning_with_Multimodal_Latent_Replay_and_Incremental_Adjustment_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce a lifelong imitation learning framework that enables continual policy refinement across
sequential tasks under realistic memory and data constraints. Our approach departs from conventional
experience replay by operating entirely in a multimodal latent space, where compact representations
of visual, linguistic, and robot's state information are stored and reused to support future
learning. To further stabilize adaptation, we introduce an incremental feature adjustment mechanism
that regularizes the evolution of task embeddings through an angular margin constraint, preserving
inter-task distinctiveness. Our method establishes a new state of the art in the LIBERO benchmarks,
achieving 10-17 point gains in AUC and up to 65% less forgetting compared to previous leading
methods. Ablation studies confirm the effectiveness of each component, showing consistent gains over
alternative strategies. The code is available at: https://github.com/yfqi/lifelong_mlr_ifa.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0820 - Lifelong Imitation Learning with Multimodal Latent Replay and Incremental Adjustment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Fanqi, Tiezzi, Matteo, Apicella, Tommaso, Beyan, Cigdem, Murino, Vittorio

