---
doc_type: short
full_text: sources/3845 - NESTOR - A Nested MOE-based Neural Operator for Large-Scale PDE Pre-Training.md
---

# 3845. NESTOR: A Nested MOE-based Neural Operator for Large-Scale PDE Pre-Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** NESTOR: A Nested MOE-based Neural Operator for Large-Scale PDE Pre-Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_NESTOR_A_Nested_MOE-based_Neural_Operator_for_Large-Scale_PDE_Pre-Training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_NESTOR_A_Nested_MOE-based_Neural_Operator_for_Large-Scale_PDE_Pre-Training_CVPR_2026_paper.pdf

## Abstract-backed summary

Neural operators have emerged as an efficient paradigm for solving PDEs, overcoming the limitations
of traditional numerical methods and significantly improving computational efficiency. However, due
to the diversity and complexity of PDE systems, existing neural operators typically rely on a single
network architecture, which limits their capacity to fully capture heterogeneous features and
complex system dependencies. This constraint poses a bottleneck for large-scale PDE pre-training
based on neural operators. To address these challenges, we propose a large-scale PDE pre-trained
neural operator based on a nested Mixture-of-Experts (MoE) framework. In particular, the image-level
MoE is designed to capture global dependencies, while the token-level Sub-MoE focuses on local
dependencies. Our model can selectively activate the most suitable expert networks for a given
input, thereby enhancing generalization and transferability. We conduct large-scale pre-training on
twelve PDE datasets from diverse sources and successfully transfer the model to downstream tasks.
Extensive experiments demonstrate the effectiveness of our approach. The code is publicly available
at: https://github.com/Event-AHU/OpenFusion/tree/main/NESTOR.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]

## Source note

- [[sources/3845 - NESTOR - A Nested MOE-based Neural Operator for Large-Scale PDE Pre-Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Dengdi, Zhou, Xiaoya, Wang, Xiao, Si, Hao, Lyu, Wanli, Tang, Jin, Luo, Bin

