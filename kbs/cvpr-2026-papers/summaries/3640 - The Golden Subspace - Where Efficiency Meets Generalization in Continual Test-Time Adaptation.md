---
doc_type: short
full_text: sources/3640 - The Golden Subspace - Where Efficiency Meets Generalization in Continual Test-Time Adaptation.md
---

# 3640. The Golden Subspace: Where Efficiency Meets Generalization in Continual Test-Time Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Golden Subspace: Where Efficiency Meets Generalization in Continual Test-Time Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lai_The_Golden_Subspace_Where_Efficiency_Meets_Generalization_in_Continual_Test-Time_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lai_The_Golden_Subspace_Where_Efficiency_Meets_Generalization_in_Continual_Test-Time_CVPR_2026_paper.pdf

## Abstract-backed summary

Continual Test-Time Adaptation (CTTA) aims to enable models to adapt online to unlabeled data
streams under distribution shift without accessing source data. Existing CTTA methods face an
efficiency-generalization trade-off: updating more parameters improves adaptation but severely
reduces online inference efficiency. An ideal solution is to achieve comparable adaptation with
minimal feature updates; we call this minimal subspace the golden subspace. We prove its existence
in a single-step adaptation setting and show that it coincides with the row space of the pretrained
classifier. To enable online maintenance of this subspace, we introduce the sample-wise Average
Gradient Outer Product (AGOP) as an efficient proxy for estimating the classifier weights without
retraining. Building on these insights, we propose Guided Online Low-rank Directional adaptation
(GOLD), which uses a lightweight adapter to project features onto the golden subspace and learns a
compact scaling vector while the subspace is dynamically updated via AGOP. Extensive experiments on
classification and segmentation benchmarks, including autonomous-driving scenarios, demonstrate that
GOLD attains superior efficiency, stability, and overall performance. Our code is available at
https://github.com/AIGNLAI/GOLD.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/3640 - The Golden Subspace - Where Efficiency Meets Generalization in Continual Test-Time Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lai, Guannan, Zhou, Da-Wei, Li, Zhenguo, Ye, Han-Jia

