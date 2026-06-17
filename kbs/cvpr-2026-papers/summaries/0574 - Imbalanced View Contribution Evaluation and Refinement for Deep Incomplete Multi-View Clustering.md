---
doc_type: short
full_text: sources/0574 - Imbalanced View Contribution Evaluation and Refinement for Deep Incomplete Multi-View Clustering.md
---

# 0574. Imbalanced View Contribution Evaluation and Refinement for Deep Incomplete Multi-View Clustering

**Source type:** CVPR 2026 accepted paper
**Paper title:** Imbalanced View Contribution Evaluation and Refinement for Deep Incomplete Multi-View Clustering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Imbalanced_View_Contribution_Evaluation_and_Refinement_for_Deep_Incomplete_Multi-View_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Imbalanced_View_Contribution_Evaluation_and_Refinement_for_Deep_Incomplete_Multi-View_CVPR_2026_paper.pdf

## Abstract-backed summary

In real-world applications, multi-view data often suffer from missing situations due to privacy
protection and sensor failures. Such incomplete scenarios not only reduce information availability
but also cause significant imbalance among views: certain "strong views" dominate the fusion
process, while "weak views" contribute marginally, undermining cross-view collaboration. Existing
incomplete multi-view clustering methods mainly focus on handling missing data, but overlook the
view contribution imbalance induced by incompleteness and its impact on representation learning and
clustering performance. To address this issue, we first analyze the data imbalance caused by missing
views and the resulting disparities in view learning quality. Then, we propose an Imbalanced
Contribution Evaluation and Refinement framework (ICER) for imbalanced incomplete multi-view
clustering. Specifically, we employ Shapley values to quantify each view's marginal contribution,
and incorporate unbalanced optimal transport to characterize distributional deviations across views.
On this basis, we construct the view contribution imbalance metric to comprehensively evaluate
cross-view collaboration and fusion quality, and design a collaboration enhancement module to
explicitly reinforce inter-view cooperative optimization. Extensive experiments on multiple datasets
demonstrate that the proposed method outperforms existing incomplete multi-view clustering
approaches, validating the effectiveness and necessity of explicitly modeling and mitigating view
imbalance in imbalanced incomplete scenarios. Code is released at
https://github.com/Evelyn-zhou24/ICER.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/0574 - Imbalanced View Contribution Evaluation and Refinement for Deep Incomplete Multi-View Clustering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Taichun, Dong, Zhibin, Tan, Hao, Wang, Siwei, Liu, Xinwang, Zhu, En, Hu, Di, Liu, Tianrui, Li, Chuankun, He, Kunlun

