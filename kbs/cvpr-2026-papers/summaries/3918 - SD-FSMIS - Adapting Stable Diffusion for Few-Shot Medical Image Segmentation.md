---
doc_type: short
full_text: sources/3918 - SD-FSMIS - Adapting Stable Diffusion for Few-Shot Medical Image Segmentation.md
---

# 3918. SD-FSMIS: Adapting Stable Diffusion for Few-Shot Medical Image Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SD-FSMIS: Adapting Stable Diffusion for Few-Shot Medical Image Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SD-FSMIS_Adapting_Stable_Diffusion_for_Few-Shot_Medical_Image_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SD-FSMIS_Adapting_Stable_Diffusion_for_Few-Shot_Medical_Image_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Few-Shot Medical Image Segmentation (FSMIS) aims to segment novel object classes in medical images
using only minimal annotated examples, addressing the critical challenges of data scarcity and
domain shifts prevalent in medical imaging. While Diffusion Models (DM) excel in visual tasks, their
potential for FSMIS remains largely unexplored. We propose that the rich visual priors learned by
large-scale DMs offer a powerful foundation for a more robust and data-efficient segmentation
approach. In this paper, we introduce SD-FSMIS, a novel framework designed to effectively adapt the
powerful pre-trained Stable Diffusion (SD) model for the FSMIS task. Our approach repurposes its
conditional generative architecture by introducing two key components: a Support-Query Interaction
(SQI) and a Visual-to-Textual Condition Translator (VTCT). Specifically, SQI provides a
straightforward yet powerful means of adapting SD to the FSMIS paradigm. The VTCT module translates
visual cues from the support set into an implicit textual embedding that guides the diffusion model,
enabling precise conditioning of the generation process. Extensive experiments demonstrate that
SD-FSMIS achieves competitive results compared to state-of-the-art methods in standard settings.
Surprisingly, it also demonstrated excellent generalization ability in more challenging cross-domain
scenarios. These findings highlight the immense potential of adapting large-scale generative models
to advance data-efficient and robust medical image segmentation.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]

## Source note

- [[sources/3918 - SD-FSMIS - Adapting Stable Diffusion for Few-Shot Medical Image Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Meihua, Zhang, Yang, He, Weizhao, Qu, Hu, Li, Yisong

