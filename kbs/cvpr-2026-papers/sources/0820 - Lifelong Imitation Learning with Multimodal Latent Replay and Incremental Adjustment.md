---
doc_type: source
venue: CVPR 2026
paper_index: 820
---

# 0820. Lifelong Imitation Learning with Multimodal Latent Replay and Incremental Adjustment

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Lifelong_Imitation_Learning_with_Multimodal_Latent_Replay_and_Incremental_Adjustment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Lifelong_Imitation_Learning_with_Multimodal_Latent_Replay_and_Incremental_Adjustment_CVPR_2026_paper.pdf
- Authors: Yu, Fanqi, Tiezzi, Matteo, Apicella, Tommaso, Beyan, Cigdem, Murino, Vittorio
- Local PDF: not downloaded

## Linked summary

- [[summaries/0820 - Lifelong Imitation Learning with Multimodal Latent Replay and Incremental Adjustment]]

## Concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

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

