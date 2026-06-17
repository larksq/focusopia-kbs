---
doc_type: short
full_text: sources/1680 - Intra-class Distribution-guided Generative Hashing with Neighbor Refinement for Cross-modal Retrieval.md
---

# 1680. Intra-class Distribution-guided Generative Hashing with Neighbor Refinement for Cross-modal Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** Intra-class Distribution-guided Generative Hashing with Neighbor Refinement for Cross-modal Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Intra-class_Distribution-guided_Generative_Hashing_with_Neighbor_Refinement_for_Cross-modal_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Intra-class_Distribution-guided_Generative_Hashing_with_Neighbor_Refinement_for_Cross-modal_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent cross-modal hashing methods have introduced sample generation strategies to enrich training
signals. Despite these advances, sample generation-driven hashing still faces two major challenges:
(1) Interpolation-based methods adopt deterministic and class-independent generation that restricts
synthetic samples to a small region around the original data. Consequently, intra-class diversity is
limited, which weakens the model's ability to learn discriminative binary codes. (2) Generation
network-based methods, which leverage a complex generative model to produce synthetic samples,
leading to extra model complexity. To address these issues, we propose a novel Intra-class
Distribution-guided Generative Hashing (IDGH) that adaptively generates synthetic samples directly
from estimated intra-class distributions. Specifically, we suggest an Intra-class Distribution
Estimation (IDE) scheme to model the characteristic distribution of each class, providing essential
support for adaptive sample generation. Meanwhile, by utilizing the distribution information from
neighboring classes, we design a Neighbor-guided Distribution Refinement (NDR) mechanism to correct
flawed estimations for classes. With refined intra-class distributions, we propose a
Distribution-aware Adaptive Generation (DAG) strategy that synthesizes informative training samples
by shifting features along diverse directions guided by intra-class distribution patterns. The
proposed approach is plug-and-play and can be seamlessly integrated into various objective
functions, providing semantically diverse training samples, thus enhancing similarity learning.
Extensive experiments on benchmark datasets demonstrate that IDGH outperforms existing methods. Code
is available at https://github.com/QinLab-WFU/IDGH.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/video-text-retrieval|Video-Text Retrieval]]

## Source note

- [[sources/1680 - Intra-class Distribution-guided Generative Hashing with Neighbor Refinement for Cross-modal Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Hao, Huo, Yadong, Qin, Qibing, Zhang, Wenfeng, Huang, Lei

