---
doc_type: short
full_text: sources/2942 - FedAlign - Differentially Private Distribution Alignment for Non-IID Federated Learning.md
---

# 2942. FedAlign: Differentially Private Distribution Alignment for Non-IID Federated Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** FedAlign: Differentially Private Distribution Alignment for Non-IID Federated Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_FedAlign_Differentially_Private_Distribution_Alignment_for_Non-IID_Federated_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_FedAlign_Differentially_Private_Distribution_Alignment_for_Non-IID_Federated_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated Learning (FL) enables collaborative model training without sharing raw data, but client
data are often Non-Independent and Identically Distributed (Non-IID), which often slow convergence
and degrade global performance. Meanwhile, privacy preservation is also a critical concern in FL. To
address these two issues, we propose FedAlign, a differentially private framework that aligns local
data distributions via client-side statistical moment alignment. Clients upload perturbed
distribution statistics, which the server aggregates to infer global distribution characteristics
and guide local alignment, thereby reducing inter-client discrepancies. Experiments and theoretical
analysis show that FedAlign accelerates convergence and improves accuracy under Non-IID settings
while preserving rigorous privacy guarantees.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/2942 - FedAlign - Differentially Private Distribution Alignment for Non-IID Federated Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Peng, Zhang, Jiapeng, Song, Yingjie, Xiao, Xiong, Tang, Zhuo

