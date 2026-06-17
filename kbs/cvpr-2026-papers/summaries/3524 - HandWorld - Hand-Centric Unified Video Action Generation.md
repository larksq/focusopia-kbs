---
doc_type: short
full_text: sources/3524 - HandWorld - Hand-Centric Unified Video Action Generation.md
---

# 3524. HandWorld: Hand-Centric Unified Video Action Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** HandWorld: Hand-Centric Unified Video Action Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_HandWorld_Hand-Centric_Unified_Video_Action_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_HandWorld_Hand-Centric_Unified_Video_Action_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Hand-object interaction forms the foundation of how humans interact with the world. Understanding
the connection between hand action and egocentric video is essential for enabling embodied agents to
perceive, simulate, and plan like humans. However, it is challenging to learn and predict across
hand actions and egocentric videos due to their non-linear relationship. In this work, we introduce
HandWorld, a unified generative framework that focuses on hand-object interaction and jointly models
egocentric videos and hand actions. HandWorld learns shared cross-domain conditions through a
dual-branch condition network that integrates information from both video and action domains.
MANO-rendered hand representation is incorporated as an intermediate input to further enhance
cross-domain coherence. Conditioned on the shared representation, two decoupled diffusion
transformers are trained to predict in their respective domain. A flexible training strategy enables
the model to learn across diverse task configurations, including action forecasting and controllable
video generation. Experiments on large-scale egocentric HOI datasets demonstrate that HandWorld
achieves high-fidelity video synthesis and accurate action prediction, outperforming existing
baselines across diverse scenarios.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3524 - HandWorld - Hand-Centric Unified Video Action Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Zhihao, Du, Zhiying, Yang, Xitong, Wu, Zuxuan

