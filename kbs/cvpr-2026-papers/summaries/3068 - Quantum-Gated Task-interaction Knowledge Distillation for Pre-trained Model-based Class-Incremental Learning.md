---
doc_type: short
full_text: sources/3068 - Quantum-Gated Task-interaction Knowledge Distillation for Pre-trained Model-based Class-Incremental Learning.md
---

# 3068. Quantum-Gated Task-interaction Knowledge Distillation for Pre-trained Model-based Class-Incremental Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Quantum-Gated Task-interaction Knowledge Distillation for Pre-trained Model-based Class-Incremental Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Quantum-Gated_Task-interaction_Knowledge_Distillation_for_Pre-trained_Model-based_Class-Incremental_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Quantum-Gated_Task-interaction_Knowledge_Distillation_for_Pre-trained_Model-based_Class-Incremental_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Class-incremental learning (CIL) aims to continuously accumulate knowledge from a stream of tasks
and construct a unified classifier over all seen classes. Although pretrained models (PTMs) have
shown promising performance in CIL, they still struggle with the entanglement of multi-task
subspaces, leading to catastrophic forgetting when task routing parameters are poorly calibrated or
task-level representations are rigidly fixed. To address this issue, we propose a novel
Quantum-Gated Task-interaction Knowledge Distillation (QKD) framework that leverages quantum gating
to guide inter-task knowledge transfer. Specifically, we introduce a quantum-gated task modulation
gating mechanism to model the relational dependencies among task embedding, dynamically capturing
the sample-to-task relevance for both joint training and inference across streaming tasks. Guided by
the quantum gating outputs, we perform task-interaction knowledge distillation guided by these
task-embedding-level correlation weights from old to new adapters, enabling the model to bridge the
representation gaps between independent task subspaces. Extensive experiments demonstrate that QKD
effectively mitigates forgetting and achieves state-of-the-art performance. Code is available at:
https://github.com/Frank-lilinjie/CVPR26-QKD

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]

## Source note

- [[sources/3068 - Quantum-Gated Task-interaction Knowledge Distillation for Pre-trained Model-based Class-Incremental Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Linjie, Xiao, Huiyu, Cao, Jiarui, Wu, Zhenyu, Ji, Yang

