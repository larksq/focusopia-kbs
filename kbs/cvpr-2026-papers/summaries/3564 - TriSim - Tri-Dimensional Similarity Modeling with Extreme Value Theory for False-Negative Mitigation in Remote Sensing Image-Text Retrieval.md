---
doc_type: short
full_text: sources/3564 - TriSim - Tri-Dimensional Similarity Modeling with Extreme Value Theory for False-Negative Mitigation in Remote Sensing Image-Text Retrieval.md
---

# 3564. TriSim: Tri-Dimensional Similarity Modeling with Extreme Value Theory for False-Negative Mitigation in Remote Sensing Image-Text Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** TriSim: Tri-Dimensional Similarity Modeling with Extreme Value Theory for False-Negative Mitigation in Remote Sensing Image-Text Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_TriSim_Tri-Dimensional_Similarity_Modeling_with_Extreme_Value_Theory_for_False-Negative_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_TriSim_Tri-Dimensional_Similarity_Modeling_with_Extreme_Value_Theory_for_False-Negative_CVPR_2026_paper.pdf

## Abstract-backed summary

In remote sensing (RS) cross-modal retrieval, most existing methods employ contrastive learning as
their primary optimization objective, aligning anchors with positive counterparts and distinguishing
them from negative samples. To improve negative sampling, these approaches typically set thresholds
on cross-modal similarity scores, designating negatives that exceed the threshold as false negative
samples (FNS). However, dependence on a single cross-modal similarity threshold is fragile because
it fails to account for the cross-modal semantic overlaps and gaps. To address these challenges, we
introduce TriSim, a novel image-text retrieval framework that constructs a tri-dimensional negative
similarity space <img-img, img-txt, txt-txt> to mitigate the influence of FNS issue. Specifically,
considering that FNS appear as anomalies in this space, Extreme Value Theory (EVT) is applied to
model the statistical behavior of the tail distribution for FNS selection. Two complementary tail
selection strategies are developed: one identifies samples distant from the dense ellipsoidal
center, and the other targets upper-right high-similarity extremes. The selected tail samples are
regarded as FNS and modeled using a generalized Pareto distribution, with probabilistic weights
assigned in the triplet loss. To further refine the selected FNS, intra-modal saliency differences
are computed to generate masks that guide the learning of a gain matrix, which amplifies highly
discriminative regions and suppresses ambiguous ones. Extensive experiments on two benchmarks
demonstrate the superiority of the proposed TriSim framework in mitigating the influence of false
negatives in RS image-text retrieval.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/3564 - TriSim - Tri-Dimensional Similarity Modeling with Extreme Value Theory for False-Negative Mitigation in Remote Sensing Image-Text Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Chengyu, Lu, Hanzhang, Nie, Jie, Du, Shan

