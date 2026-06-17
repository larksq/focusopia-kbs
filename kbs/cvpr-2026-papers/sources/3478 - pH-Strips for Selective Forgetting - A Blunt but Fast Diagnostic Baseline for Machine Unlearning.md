---
doc_type: source
venue: CVPR 2026
paper_index: 3478
---

# 3478. pH-Strips for Selective Forgetting: A Blunt but Fast Diagnostic Baseline for Machine Unlearning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qian_pH-Strips_for_Selective_Forgetting_A_Blunt_but_Fast_Diagnostic_Baseline_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qian_pH-Strips_for_Selective_Forgetting_A_Blunt_but_Fast_Diagnostic_Baseline_CVPR_2026_paper.pdf
- Authors: Qian, Chengyao, Wu, Jing, Le, Trung, Phung, Dinh, Harandi, Mehrtash
- Local PDF: not downloaded

## Linked summary

- [[summaries/3478 - pH-Strips for Selective Forgetting - A Blunt but Fast Diagnostic Baseline for Machine Unlearning]]

## Concepts

- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/continual-learning|Continual Learning]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Abstract

Machine Unlearning (MU), erasing undesirable content from Artificial Intelligence (AI) models, plays
an essential role in developing safe and trustworthy AI systems.Despite notable advances, the
baseline MU methods rely on retraining from scratch without the data to be removed, which is
computationally expensive and financially prohibitive.To address this challenge, we propose a simple
yet efficient training-free and retain-set-free MU algorithm designed explicitly as a diagnostic
baseline: Machine Unlearning pH-Test (MUpHT).It is designed to serve as a practical evaluation
reference for future MU methods.Our method eliminates the low dimensional subspaces associated with
undesirable concepts from the space spanned by the model's weight vectors, thereby rendering the
model "blind" to these undesirable contents. Additionally, we extend our retain-aware variant to
handle entangled features by leveraging a generalized Rayleigh quotient over the undesirable and
retain sets, enabling an efficient tradeoff between preserving retained knowledge and suppressing
undesirable knowledge.Our method enables evaluation of MU across diverse visual tasks, including
concept erasure for classification, image generation, and multimodal applications.By producing an
unlearned model instantly from only a few samples, our method serves as a quick litmus test for MU.

