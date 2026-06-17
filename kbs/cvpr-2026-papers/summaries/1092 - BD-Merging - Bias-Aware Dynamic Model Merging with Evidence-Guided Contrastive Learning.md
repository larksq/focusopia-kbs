---
doc_type: short
full_text: sources/1092 - BD-Merging - Bias-Aware Dynamic Model Merging with Evidence-Guided Contrastive Learning.md
---

# 1092. BD-Merging: Bias-Aware Dynamic Model Merging with Evidence-Guided Contrastive Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** BD-Merging: Bias-Aware Dynamic Model Merging with Evidence-Guided Contrastive Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_BD-Merging_Bias-Aware_Dynamic_Model_Merging_with_Evidence-Guided_Contrastive_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_BD-Merging_Bias-Aware_Dynamic_Model_Merging_with_Evidence-Guided_Contrastive_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Model Merging (MM) has emerged as a scalable paradigm for multi-task learning (MTL), enabling
multiple task-specific models to be integrated without revisiting the original training data.
Despite recent progress, the reliability of MM under test-time distribution shift remains
insufficiently understood. Most existing MM methods typically assume that test data are clean and
distributionally aligned with both the training and auxiliary sources. However, this assumption
rarely holds in practice, often resulting in biased predictions with degraded generalization. To
address this issue, we present BD-Merging, a bias-aware unsupervised model merging framework that
explicitly models uncertainty to achieve adaptive reliability under distribution shift. First,
BD-Merging introduces a joint evidential head that learns uncertainty over a unified label space,
capturing cross-task semantic dependencies in MM. Second, building upon this evidential foundation,
we propose an Adjacency Discrepancy Score (ADS) that quantifies evidential alignment among
neighboring samples. Third, guided by ADS, a discrepancy-aware contrastive learning mechanism
refines the merged representation by aligning consistent samples and separating conflicting ones.
Combined with general unsupervised learning, this process trains a debiased router that adaptively
allocates task-specific or layer-specific weights on a per-sample basis, effectively mitigating the
adverse effects of distribution shift. Extensive experiments across diverse tasks demonstrate that
BD-Merging achieves superior effectiveness and robustness compared to state-of-the-art MM baselines.

## Key concepts

- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/1092 - BD-Merging - Bias-Aware Dynamic Model Merging with Evidence-Guided Contrastive Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Yuhan, Lyu, Chen

