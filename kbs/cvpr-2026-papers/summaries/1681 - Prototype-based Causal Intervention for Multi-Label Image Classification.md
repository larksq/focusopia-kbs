---
doc_type: short
full_text: sources/1681 - Prototype-based Causal Intervention for Multi-Label Image Classification.md
---

# 1681. Prototype-based Causal Intervention for Multi-Label Image Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Prototype-based Causal Intervention for Multi-Label Image Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Prototype-based_Causal_Intervention_for_Multi-Label_Image_Classification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Prototype-based_Causal_Intervention_for_Multi-Label_Image_Classification_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern multi-label image classification models suffer from a critical reliance on spurious
correlations, failing to learn the underlying causal mechanisms. Many causality-inspired methods are
impractical, demanding box-level supervision that is rarely available in real-world datasets. Others
rely on static confounder dictionaries, which are inherently inflexible and fail to capture complex
biases or adapt to feature space changes during training. To address this, we present
prototype-based causal intervention (ProCI), a novel framework that approximates the backdoor
adjustment using only image-level supervision. It models confounders as learnable contextual
prototypes engineered to represent class-wise co-occurring bias. These prototypes are learned
dynamically within a stable memory and leveraged to construct sample-specific bias vectors for an
adaptive feature adjustment, effectively counteracting spurious correlations. Experiments on
MS-COCO, Pascal VOC, COCO-Stuff, and the challenging Sewer-ML dataset validate our approach. ProCI
achieves competitive performance on standard benchmarks while setting a new state-of-the-art on the
highly-confounded Sewer-ML. It outperforms the previous best model by a remarkable +5.44 points on
the F2-CIW metric. These results demonstrate the effectiveness of our approach in mitigating complex
real-world biases using only image-level supervision.

## Key concepts

- [[concepts/concept-based-interpretability|Concept-Based Interpretability]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]

## Source note

- [[sources/1681 - Prototype-based Causal Intervention for Multi-Label Image Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yanmin, Mao, Zhilong, Wang, Mao, Liu, Lihua, Wu, Jibing, Bao, Weidong

