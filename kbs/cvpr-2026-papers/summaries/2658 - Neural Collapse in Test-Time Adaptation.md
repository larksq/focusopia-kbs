---
doc_type: short
full_text: sources/2658 - Neural Collapse in Test-Time Adaptation.md
---

# 2658. Neural Collapse in Test-Time Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Neural Collapse in Test-Time Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Neural_Collapse_in_Test-Time_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Neural_Collapse_in_Test-Time_Adaptation_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-Time Adaptation (TTA) enhances model robustness to out-of-distribution (OOD) data by updating
the model online during inference, yet existing methods lack theoretical insights into the
fundamental causes of performance degradation under domain shifts. Recently, Neural Collapse (NC)
has been proposed as an emergent geometric property of deep neural networks (DNNs), providing
valuable insights for TTA. In this work, we extend NC to the sample-wise level and discover a novel
phenomenon termed Sample-wise Alignment Collapse (NC3+), demonstrating that a sample's feature
embedding, obtained by a trained model, aligns closely with the corresponding classifier weight.
Building on NC3+, we identify that the performance degradation stems from sample-wise misalignment
in adaptation which exacerbates under larger distribution shifts. This indicates the necessity of
realigning the feature embeddings with their corresponding classifier weights. However, the
misalignment makes pseudo-labels unreliable under domain shifts. To address this challenge, we
propose NCTTA, a novel feature-classifier alignment method with hybrid targets to mitigate the
impact of unreliable pseudo-labels, which blends geometric proximity with predictive confidence.
Extensive experiments demonstrate the effectiveness of NCTTA in enhancing robustness to domain
shifts. For example, NCTTA outperforms Tent by 14.52% on ImageNet-C. Project page is publicly
available at https://github.com/Cevaaa/NCTTA.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2658 - Neural Collapse in Test-Time Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Xiao, Du, Zhongjing, Huang, Jiazhen, Jiang, Xu, Lu, Li, Jiang, Jingyan, Wang, Zhi

