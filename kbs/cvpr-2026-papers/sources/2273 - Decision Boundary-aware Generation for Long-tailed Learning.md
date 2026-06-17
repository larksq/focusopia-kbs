---
doc_type: source
venue: CVPR 2026
paper_index: 2273
---

# 2273. Decision Boundary-aware Generation for Long-tailed Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Decision_Boundary-aware_Generation_for_Long-tailed_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Decision_Boundary-aware_Generation_for_Long-tailed_Learning_CVPR_2026_paper.pdf
- Authors: Yang, Jiacheng, Zhang, Ruichi, Shang, Chikai, Li, Mengke, Shang, Xinyi, Gao, Junlong, Zhang, Yonggang, Lu, Yang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2273 - Decision Boundary-aware Generation for Long-tailed Learning]]

## Concepts

- [[concepts/video-generation|Video Generation]]

## Abstract

Long-tailed data bias decision boundaries toward head classes and degrade tail class accuracy.
Diffusion-based generative augmentation address this problem by generating additional data, while
head-to-tail transfer further mitigate the generator bias inherit from long-tailed dataset. However,
we show that while head-to-tail transfer helps balance the decision space of the classifier, it also
induces latent non-local feature mixing that entangles inter-class features, causing decision
boundary overlap and tail class distribution shift. To address this, we first identify the problem
of boundary ambiguity and then propose Decision Boundary-aware Generation (DBG) framework, which
promotes near-boundary representation learning by generating informative near-boundary samples.
Overall, DBG rebalances the long-tailed dataset while yielding more separable decision space for
long-tailed learning. Across standard long-tailed benchmarks, DBG consistently improves tail class
and overall accuracy with less inter-class overlap. The code of DBG is available at
https://github.com/keepdigitalabc-svg/DBG.

