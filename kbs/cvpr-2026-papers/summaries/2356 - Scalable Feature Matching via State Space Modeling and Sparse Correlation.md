---
doc_type: short
full_text: sources/2356 - Scalable Feature Matching via State Space Modeling and Sparse Correlation.md
---

# 2356. Scalable Feature Matching via State Space Modeling and Sparse Correlation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scalable Feature Matching via State Space Modeling and Sparse Correlation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choo_Scalable_Feature_Matching_via_State_Space_Modeling_and_Sparse_Correlation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choo_Scalable_Feature_Matching_via_State_Space_Modeling_and_Sparse_Correlation_CVPR_2026_paper.pdf

## Abstract-backed summary

Efficient and robust feature matching is crucial for latency-sensitive and resource-constrained
applications. However, many current semi-dense feature matching methods scale quadratically with
spatial resolution, either due to transformer-based long-range context modeling or from redundant
full correlation computations. To overcome these limitations, we present SLiM (Salient Lightweight
Matching), a novel scalable feature matching method that delivers reliable matches with low memory
footprint and latency, especially at high resolutions. Our approach introduces three key
innovations: (1) a hybrid Conv-Mamba backbone for efficient cross-scale and cross-view feature
extraction with linear complexity, (2) a training-free norm-based feature filtering mechanism,
enabling sparse correlation that significantly reduces computation overhead during inference, and
(3) a lightweight recurrent coordinate refinement that surpasses expectation-based regression in
subpixel accuracy. Experimental results show that SLiM consistently achieves a strong
accuracy-efficiency trade-off across indoor and outdoor benchmarks, with clear advantages in memory
usage, inference speed, and high-resolution scalability. These results demonstrate the practical
efficiency and strong scalability of SLiM. Project page: https://github.com/Band-127/SLiM

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/2356 - Scalable Feature Matching via State Space Modeling and Sparse Correlation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choo, Sin Wai, Li, Bo

