---
doc_type: short
full_text: sources/3112 - Align Once to Explain - Feature Alignment for Scalable B-cosification of Foundational Vision Transformers.md
---

# 3112. Align Once to Explain: Feature Alignment for Scalable B-cosification of Foundational Vision Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Align Once to Explain: Feature Alignment for Scalable B-cosification of Foundational Vision Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Maser_Align_Once_to_Explain_Feature_Alignment_for_Scalable_B-cosification_of_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Maser_Align_Once_to_Explain_Feature_Alignment_for_Scalable_B-cosification_of_CVPR_2026_paper.pdf

## Abstract-backed summary

Foundational vision models have become the de facto standard for many vision tasks due to their
strong performance. However, they are notoriously opaque and remain hard to interpret. We present
ALOE (ALign Once to Explain), a one-time, label-free feature alignment based approach that
efficiently converts foundational vision models into inherently interpretable B-cos variants. Once
aligned, the B-cos backbone is used as a drop-in replacement across several downstream
tasks--amortizing the cost of interpretability. ALOE is robust across pre-training paradigms
(supervised, self-supervised, vision-language) and is 100-1000x more data-efficient than training
from scratch. On classification, it outperforms fully-supervised B-cos models (e.g., +9.2 p.p. top-1
on ImageNet for ViT-B/16), retains strong linear probing, k-NN, and zero-shot transfer performance
competitive with foundational backbones (DINOv3, SigLIP2) across diverse datasets. It also preserves
spatially structured features useful for dense prediction, while yielding well-localized and highly
human-interpretable explanations by design. Code link https://github.com/rmaser/aloe.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3112 - Align Once to Explain - Feature Alignment for Scalable B-cosification of Foundational Vision Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Maser, Raphael, Gairola, Siddhartha, Rao, Sukrut, Schiele, Bernt

