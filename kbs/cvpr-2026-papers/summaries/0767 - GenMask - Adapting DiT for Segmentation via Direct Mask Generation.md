---
doc_type: short
full_text: sources/0767 - GenMask - Adapting DiT for Segmentation via Direct Mask Generation.md
---

# 0767. GenMask: Adapting DiT for Segmentation via Direct Mask Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GenMask: Adapting DiT for Segmentation via Direct Mask Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_GenMask_Adapting_DiT_for_Segmentation_via_Direct_Mask_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_GenMask_Adapting_DiT_for_Segmentation_via_Direct_Mask_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent approaches for segmentation have leveraged pretrained generative models as feature
extractors, treating segmentation as a downstream adaptation task via indirect feature retrieval.
This implicit use suffers from a fundamental misalignment in representation.It also depends heavily
on indirect feature extraction pipelines, which complicate the workflow and limit adaptation.In this
paper, we argue that instead of indirect adaptation, segmentation tasks should be trained directly
in a generative manner.We identify a key obstacle to this unified formulation: VAE latents of binary
masks are sharply distributed, noise robust, and linearly separable, distinct from natural image
latents.To bridge this gap, we introduce timesteps sampling strategy for binary masks that
emphasizes extreme noise levels for segmentation and moderate noise for image generation, enabling
harmonious joint training.We present GenMask, a DiT trains to generate black-and-white segmentation
masks as well as colorful images in RGB space under the original generative objective. GenMask
preserves the original DiT architecture while removing the need of feature extraction pipelines
tailored for segmentation tasks. Empirically, GenMask attains state-of-the-art performance on
referring and reasoning segmentation benchmarks and ablations quantify the contribution of each
component.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0767 - GenMask - Adapting DiT for Segmentation via Direct Mask Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yuhuan, Zhuang, Xianwei, Cai, Yuxuan, Ma, Chaofan, Bai, Shuai, Yao, Jiangchao, Zhang, Ya, Lin, Junyang, Wang, Yanfeng

