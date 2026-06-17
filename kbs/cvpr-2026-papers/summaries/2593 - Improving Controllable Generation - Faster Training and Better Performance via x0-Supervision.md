---
doc_type: short
full_text: sources/2593 - Improving Controllable Generation - Faster Training and Better Performance via x0-Supervision.md
---

# 2593. Improving Controllable Generation: Faster Training and Better Performance via x0-Supervision

**Source type:** CVPR 2026 accepted paper
**Paper title:** Improving Controllable Generation: Faster Training and Better Performance via x0-Supervision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sangare_Improving_Controllable_Generation_Faster_Training_and_Better_Performance_via_x0-Supervision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sangare_Improving_Controllable_Generation_Faster_Training_and_Better_Performance_via_x0-Supervision_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-Image (T2I) diffusion/flow models have recently achieved remarkable progress in visual
fidelity and text alignment. However, they remain limited when users need to precisely control image
layouts, something that natural language alone cannot reliably express. Controllable generation
methods augment the initial T2I model with additional conditions that more easily describe the
scene. Prior works straightforwardly train the augmented network with the same loss as the initial
network. Although natural at first glance, this can lead to very long training times in some cases
before convergence. In this work, we revisit the training objective of controllable diffusion models
through a detailed analysis of their denoising dynamics. We show that direct supervision on the
clean target image, dubbed x_0-supervision, or an equivalent re-weighting of the diffusion loss,
yields faster convergence. Experiments on multiple control settings demonstrate that our formulation
accelerates convergence by up to 2xaccording to our novel metric (mean Area Under the Convergence
Curve - mAUCC), while also improving both visual quality and conditioning accuracy. Our code is
available at https://github.com/CEA-LIST/x0-supervision.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2593 - Improving Controllable Generation - Faster Training and Better Performance via x0-Supervision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sangare, Amadou S., Maglo, Adrien, Chaouch, Mohamed, Luvison, Bertrand

