---
doc_type: source
venue: CVPR 2026
paper_index: 3632
---

# 3632. UniPercept: A Unified Diffusion Model for Generalizable Visual Perception

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_UniPercept_A_Unified_Diffusion_Model_for_Generalizable_Visual_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_UniPercept_A_Unified_Diffusion_Model_for_Generalizable_Visual_Perception_CVPR_2026_paper.pdf
- Authors: Zhao, Zuyan, He, Zhenliang, Kan, Meina, Shan, Shiguang, Chen, Xilin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3632 - UniPercept - A Unified Diffusion Model for Generalizable Visual Perception]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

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

