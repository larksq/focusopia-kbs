---
doc_type: short
full_text: sources/3941 - Exemplar-Free Class Incremental Learning via Preserving Class-Discriminative Structure.md
---

# 3941. Exemplar-Free Class Incremental Learning via Preserving Class-Discriminative Structure

**Source type:** CVPR 2026 accepted paper
**Paper title:** Exemplar-Free Class Incremental Learning via Preserving Class-Discriminative Structure
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Exemplar-Free_Class_Incremental_Learning_via_Preserving_Class-Discriminative_Structure_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Exemplar-Free_Class_Incremental_Learning_via_Preserving_Class-Discriminative_Structure_CVPR_2026_paper.pdf

## Abstract-backed summary

Exemplar-Free Class Incremental Learning (EFCIL) aims to enable models to learn new classes
sequentially without retaining samples from previous tasks. While recent approaches leverage
pre-trained models with parameter-efficient tuning to mitigate forgetting, they often overlook a
crucial cause of forgetting: the collapse of the class-discriminative structure. This structure
comprises two interdependent components: intra-class structure, which characterizes the shape of
individual classes, and inter-class structure, which characterizes the global geometric
relationships among class prototypes. We reveal that catastrophic forgetting stems from the
simultaneous deterioration of both intra-class and inter-class structures. To address this, we
propose a unified framework that preserves the class-discriminative structure. It preserves the
intra-class structure by reshaping class means and covariances to preserve each class's shape during
migration, and maintains inter-class structure by stabilizing angular relationships between samples
and old prototypes. Extensive experiments demonstrate that our framework outperforms existing
leading methods on multiple EFCIL benchmarks, validating that preserving the class-discriminative
structure is crucial for mitigating catastrophic forgetting.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]

## Source note

- [[sources/3941 - Exemplar-Free Class Incremental Learning via Preserving Class-Discriminative Structure]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Xin, Bai, Liang, Wang, Guanchao, Yang, Xian

