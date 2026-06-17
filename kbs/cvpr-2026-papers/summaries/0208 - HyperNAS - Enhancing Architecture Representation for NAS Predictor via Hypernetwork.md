---
doc_type: short
full_text: sources/0208 - HyperNAS - Enhancing Architecture Representation for NAS Predictor via Hypernetwork.md
---

# 0208. HyperNAS: Enhancing Architecture Representation for NAS Predictor via Hypernetwork

**Source type:** CVPR 2026 accepted paper
**Paper title:** HyperNAS: Enhancing Architecture Representation for NAS Predictor via Hypernetwork
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lv_HyperNAS_Enhancing_Architecture_Representation_for_NAS_Predictor_via_Hypernetwork_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lv_HyperNAS_Enhancing_Architecture_Representation_for_NAS_Predictor_via_Hypernetwork_CVPR_2026_paper.pdf

## Abstract-backed summary

Time-intensive performance evaluations significantly impede progress in Neural Architecture Search
(NAS). To address this, neural predictors leverage surrogate models trained on proxy datasets,
allowing for direct performance predictions for new architectures.However, these predictors often
exhibit poor generalization due to their limited ability to capture intricate relationships among
various architectures. In this paper, we propose HyperNAS, a novel neural predictor paradigm for
enhancing architecture representation learning. HyperNAS consists of two primary components: a
global encoding scheme and a shared hypernetwork. The global encoding scheme is devised to capture
the comprehensive macro-structure information, while the shared hypernetwork serves as an auxiliary
task to enhance the investigation of inter-architecture patterns. To ensure training stability, we
further develop a dynamic adaptive multi-task loss to facilitate personalized exploration on the
Pareto front. Extensive experiments across five representative search spaces, including ViTs,
demonstrate the advantages of HyperNAS, particularly in few-shot scenarios. For instance, HyperNAS
strikes new state-of-the-art results, with 97.60% top-1 accuracy on CIFAR-10 and 82.4% top-1
accuracy on ImageNet, using at least 5.0xfewer samples.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]

## Source note

- [[sources/0208 - HyperNAS - Enhancing Architecture Representation for NAS Predictor via Hypernetwork]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lv, Jindi, Zhou, Yuhao, Tian, Yuxin, Ye, Qing, Feng, Wentao, Lv, Jiancheng

