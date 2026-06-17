---
doc_type: source
venue: CVPR 2026
paper_index: 1876
---

# 1876. Reframing Long-Tailed Learning via Loss Landscape Geometry

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Reframing_Long-Tailed_Learning_via_Loss_Landscape_Geometry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Reframing_Long-Tailed_Learning_via_Loss_Landscape_Geometry_CVPR_2026_paper.pdf
- Authors: Chen, Shenghan, Liu, Yiming, Wang, Yanzhen, Wang, Yujia, Lu, Xiankai
- Local PDF: not downloaded

## Linked summary

- [[summaries/1876 - Reframing Long-Tailed Learning via Loss Landscape Geometry]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/continual-learning|Continual Learning]]

## Abstract

Balancing performance trade-off on long-tail data distributions remains a long-standing challenge.
In this paper, we posit that this dilemma stems from a phenomenon called "tail performance
degradation" in continual learning (the model tends to severely overfit on head classes while
quickly forgetting tail classes) and pose a solution from a loss landscape perspective. We observe
that different classes possess divergent convergence points in the loss landscape. Besides, this
divergence is aggravated when the model settles into sharp and non-robust minima, rather than a
shared and flat solution that is beneficial for all classes. In light of this, we propose a
continual learning inspired framework to prevent "tail performance degradation". To avoid
inefficient per-class parameter preservation, a Grouped Knowledge Preservation module is proposed to
memorize group-specific convergence parameters, promoting convergence towards a shared solution.
Concurrently, our framework integrates a Grouped Sharpness Aware module to seek flatter minima by
explicitly addressing the geometry of the loss landscape. Notably, our framework requires neither
external training samples nor pre-trained models, facilitating the broad applicability. Extensive
experiments on four benchmarks demonstrate significant performance gains over state-of-the-art
methods. The code is available at: https://gkp-gsa.github.io/.

