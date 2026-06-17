---
doc_type: short
full_text: sources/3632 - UniPercept - A Unified Diffusion Model for Generalizable Visual Perception.md
---

# 3632. UniPercept: A Unified Diffusion Model for Generalizable Visual Perception

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniPercept: A Unified Diffusion Model for Generalizable Visual Perception
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_UniPercept_A_Unified_Diffusion_Model_for_Generalizable_Visual_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_UniPercept_A_Unified_Diffusion_Model_for_Generalizable_Visual_Perception_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have shown impressive performance in generative tasks, demonstrating their ability
to capture detailed structural and semantic information. Recently, these capabilities have been
extended to visual understanding, with studies employing diffusion models as the backbone for
various perception tasks. However, existing diffusion-based perception models are generally
restricted to a single task or a fixed set of predefined tasks, lacking an efficient mechanism to
generalize to novel tasks. To overcome this limitation, we propose a unified DiT-based perception
framework called UniPercept, which introduces a novel foundation-adapter paradigm for general visual
perception. In this framework, a shared diffusion-based foundation model is trained to capture
common and generalizable visual knowledge across diverse perception tasks, with task-specific
adapters integrated for each individual task. Leveraging its superior generalization ability, the
foundation model can be efficiently adapted to novel domains through lightweight adapters, requiring
as few as **1,000** training samples and less than **1%** of trainable parameters. Furthermore,
UniPercept demonstrates strong performance across various perception tasks, outperforming
state-of-the-art generalist models in most cases and achieving accuracy comparable to specialist
models. Project page: https://VIPL-GENUN.github.io/Project-UniPercept.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3632 - UniPercept - A Unified Diffusion Model for Generalizable Visual Perception]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Zuyan, He, Zhenliang, Kan, Meina, Shan, Shiguang, Chen, Xilin

