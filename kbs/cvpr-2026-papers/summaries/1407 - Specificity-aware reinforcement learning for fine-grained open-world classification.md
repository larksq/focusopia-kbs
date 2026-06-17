---
doc_type: short
full_text: sources/1407 - Specificity-aware reinforcement learning for fine-grained open-world classification.md
---

# 1407. Specificity-aware reinforcement learning for fine-grained open-world classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Specificity-aware reinforcement learning for fine-grained open-world classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Angheben_Specificity-aware_reinforcement_learning_for_fine-grained_open-world_classification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Angheben_Specificity-aware_reinforcement_learning_for_fine-grained_open-world_classification_CVPR_2026_paper.pdf

## Abstract-backed summary

Classifying fine-grained visual concepts under open-world settings, i.e., without a predefined label
set, demands models to be both accurate and specific. Recent reasoning Large Multimodal Models
(LMMs) exhibit strong visual understanding capability but tend to produce overly generic predictions
when performing fine-grained image classification. Our preliminary analysis reveals that models do
possess the intrinsic fine-grained domain knowledge. However, promoting more specific predictions
(specificity) without compromising correct ones (correctness) remains a non-trivial and understudied
challenge. In this work, we investigate how to steer reasoning LMMs toward predictions that are both
correct and specific. We propose a novel specificity-aware reinforcement learning framework,
SpeciaRL, to fine-tune reasoning LMMs on fine-grained image classification under the open-world
setting. SpeciaRL introduces a dynamic, verifier-based reward signal anchored to the best
predictions within online rollouts, promoting specificity while respecting the model's capabilities
to prevent incorrect predictions. Our out-of-domain experiments show that SpeciaRL delivers the best
trade-off between correctness and specificity across extensive fine-grained benchmarks, surpassing
existing methods and advancing open-world fine-grained image classification. Code and model are
publicly available at https://github.com/s-angheben/SpeciaRL.

## Key concepts

- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]

## Source note

- [[sources/1407 - Specificity-aware reinforcement learning for fine-grained open-world classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Angheben, Samuele, Berasi, Davide, Conti, Alessandro, Ricci, Elisa, Wang, Yiming

