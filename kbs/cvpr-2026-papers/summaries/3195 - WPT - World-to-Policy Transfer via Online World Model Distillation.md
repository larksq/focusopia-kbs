---
doc_type: short
full_text: sources/3195 - WPT - World-to-Policy Transfer via Online World Model Distillation.md
---

# 3195. WPT: World-to-Policy Transfer via Online World Model Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** WPT: World-to-Policy Transfer via Online World Model Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_WPT_World-to-Policy_Transfer_via_Online_World_Model_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_WPT_World-to-Policy_Transfer_via_Online_World_Model_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent years have witnessed remarkable progress in world models, which primarily aim to capture the
spatiotemporal correlations between an agent's actions and the evolving environment. However,
existing approaches often suffer from tight runtime coupling or depend on offline reward signals,
resulting in substantial inference overhead or hindering end-to-end optimization. To overcome these
limitations, we introduce WPT, a World-to-Policy Transfer training paradigm that enables online
distillation under the guidance of an end-to-end world model. Specifically, we develop a trainable
reward model that infuses world knowledge into a teacher policy by aligning candidate trajectories
with the future dynamics predicted by the world model. Subsequently, we propose policy distillation
and world reward distillation to transfer the teacher's reasoning ability into a lightweight student
policy, enhancing planning performance while preserving real-time deployability. Extensive
experiments on both open-loop and closed-loop benchmarks show that WPT achieves state-of-the-art
performance with a simple policy architecture: it attains a 0.11 collision rate (open-loop) and
achieves a 79.23 driving score (closed-loop), surpassing both world-model-based and
imitation-learning methods in accuracy and safety. Moreover, the student sustains up to 4.9xfaster
inference, while retaining most of the gains.

## Key concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3195 - WPT - World-to-Policy Transfer via Online World Model Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Guangfeng, Luo, Yueru, Liu, Jun, Huang, Yi, Zhu, Yiyao, Qu, Zhan, Chen, Dave Zhenyu, Liu, Bingbing, Yan, Xu

