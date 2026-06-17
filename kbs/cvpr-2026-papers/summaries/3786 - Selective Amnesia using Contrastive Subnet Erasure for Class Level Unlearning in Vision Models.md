---
doc_type: short
full_text: sources/3786 - Selective Amnesia using Contrastive Subnet Erasure for Class Level Unlearning in Vision Models.md
---

# 3786. Selective Amnesia using Contrastive Subnet Erasure for Class Level Unlearning in Vision Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Selective Amnesia using Contrastive Subnet Erasure for Class Level Unlearning in Vision Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pramanik_Selective_Amnesia_using_Contrastive_Subnet_Erasure_for_Class_Level_Unlearning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pramanik_Selective_Amnesia_using_Contrastive_Subnet_Erasure_for_Class_Level_Unlearning_CVPR_2026_paper.pdf

## Abstract-backed summary

We study concept-level forgetting in pretrained vision models: removing an entire semantic category
so the system no longer recognizes that object in unseen images and contexts, rather than merely
forgetting specific training examples. Prior work either applies blunt global projections or
fine-tunes parameters, which can introduce collateral damage to unrelated features, add compute, and
become unstable as forgetting strength increases. We introduce Contrastive Subnet Erasure (CSE), a
training-free, encoder-centric edit that targets a compact set of channels most responsible for the
class and attenuates them in a calibrated manner. The modification is algebraically folded into the
subsequent layer, yielding no inference-time overhead and leaving task heads unchanged. To evaluate
whether forgetting generalizes beyond the data used to specify the class, we introduce a cross
dataset protocol in which the class is defined on a source dataset and performance is measured on a
disjoint target dataset drawn from a different distribution with no shared images. This setup tests
whether the model still fails to recognize the object when it looks different or appears in new
scenes, and it helps avoid overfitting to patterns in the source dataset. Across CIFAR 10, CIFAR
100, and ImageNet under this protocol, CSE achieves stronger forgetting of the target class while
better preserving non target utility than existing baselines in both single class and multi class
settings. Overall, CSE provides a simple, stable, and deployment-ready mechanism for class-level
unlearning in vision.

## Key concepts

- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/safety-alignment|Safety Alignment]]

## Source note

- [[sources/3786 - Selective Amnesia using Contrastive Subnet Erasure for Class Level Unlearning in Vision Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pramanik, Vishal, Maliha, Maisha, Jha, Susmit, Velasquez, Alvaro, Kotevska, Olivera, Jha, Sumit Kumar

