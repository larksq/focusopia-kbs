---
doc_type: short
full_text: sources/0669 - HCL-FF - Hierarchical and Contrastive Learning for Forward-Forward Algorithm.md
---

# 0669. HCL-FF: Hierarchical and Contrastive Learning for Forward-Forward Algorithm

**Source type:** CVPR 2026 accepted paper
**Paper title:** HCL-FF: Hierarchical and Contrastive Learning for Forward-Forward Algorithm
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yao_HCL-FF_Hierarchical_and_Contrastive_Learning_for_Forward-Forward_Algorithm_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yao_HCL-FF_Hierarchical_and_Contrastive_Learning_for_Forward-Forward_Algorithm_CVPR_2026_paper.pdf

## Abstract-backed summary

Deep neural networks trained with backpropagation have achieved outstanding performance in vision
tasks but remain biologically implausible, computationally demanding, and difficult to interpret.
The Forward-Forward (FF) algorithm offers a promising alternative by training each layer
independently through local goodness objectives. However, its purely local optimization lacks
hierarchical coordination across layers, and the decoupling of goodness from features leaves the
representations unconstrained and semantically ambiguous. We propose a Hierarchical and Contrastive
Learning FF framework (HCL-FF) to address these limitations. HCL-FF introduces (1) a coarse-to-fine
hierarchical learning strategy that guides representations from low-level cues to high-level
semantics, and (2) a supervised contrastive objective that enforces class-discriminative alignment
after goodness decoupling. Experiments on CIFAR-10, CIFAR-100, and Tiny-ImageNet demonstrate that
HCL-FF achieves new state-of-the-art performance among FF-based methods, with notable accuracy gains
of +5.46%, +17.00%, and +12.51%, respectively.

## Key concepts

- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]

## Source note

- [[sources/0669 - HCL-FF - Hierarchical and Contrastive Learning for Forward-Forward Algorithm]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yao, Jie-En, Chen, Hong-En, Kuo, C.-C. Jay

