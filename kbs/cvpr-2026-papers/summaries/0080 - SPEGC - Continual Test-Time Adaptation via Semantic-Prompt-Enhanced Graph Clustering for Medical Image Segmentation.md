---
doc_type: short
full_text: sources/0080 - SPEGC - Continual Test-Time Adaptation via Semantic-Prompt-Enhanced Graph Clustering for Medical Image Segmentation.md
---

# 0080. SPEGC: Continual Test-Time Adaptation via Semantic-Prompt-Enhanced Graph Clustering for Medical Image Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SPEGC: Continual Test-Time Adaptation via Semantic-Prompt-Enhanced Graph Clustering for Medical Image Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Du_SPEGC_Continual_Test-Time_Adaptation_via_Semantic-Prompt-Enhanced_Graph_Clustering_for_Medical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Du_SPEGC_Continual_Test-Time_Adaptation_via_Semantic-Prompt-Enhanced_Graph_Clustering_for_Medical_CVPR_2026_paper.pdf

## Abstract-backed summary

In medical image segmentation tasks, the domain gap caused by the difference in data collection
between training and testing data seriously hinders the deployment of pre-trained models in clinical
practice. Continual Test-Time Adaptation (CTTA) aims to enable pre-trained models to adapt to
continuously changing unlabeled domains, providing an effective approach to solving this problem.
However, existing CTTA methods often rely on unreliable supervisory signals, igniting a
self-reinforcing cycle of error accumulation that culminates in catastrophic performance
degradation. To overcome these challenges, we propose a CTTA via Semantic-Prompt-Enhanced Graph
Clustering (SPEGC) for medical image segmentation. First, we design a semantic prompt feature
enhancement mechanism that utilizes decoupled commonality and heterogeneity prompt pools to inject
global contextual information into local features, alleviating their susceptibility to noise
interference under domain shift. Second, based on these enhanced features, we design a
differentiable graph clustering solver. This solver reframes global edge sparsification as an
optimal transport problem, allowing it to distill a raw similarity matrix into a refined and
high-order structural representation in an end-to-end manner. Finally, this robust structural
representation is used to guide model adaptation, ensuring predictions are consistent at a
cluster-level and dynamically adjusting decision boundaries. Extensive experiments demonstrate that
SPEGC outperforms other state-of-the-art CTTA methods on two medical image segmentation benchmarks.
The source code is available at https://github.com/Jwei-Z/SPEGC-for-MIS.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/0080 - SPEGC - Continual Test-Time Adaptation via Semantic-Prompt-Enhanced Graph Clustering for Medical Image Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Du, Xiaogang, Zhang, Jiawei, Liu, Tongfei, Lei, Tao, Wang, Yingbo

