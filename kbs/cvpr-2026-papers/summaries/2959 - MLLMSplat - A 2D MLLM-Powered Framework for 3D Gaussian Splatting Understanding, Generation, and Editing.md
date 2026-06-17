---
doc_type: short
full_text: sources/2959 - MLLMSplat - A 2D MLLM-Powered Framework for 3D Gaussian Splatting Understanding, Generation, and Editing.md
---

# 2959. MLLMSplat: A 2D MLLM-Powered Framework for 3D Gaussian Splatting Understanding, Generation, and Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** MLLMSplat: A 2D MLLM-Powered Framework for 3D Gaussian Splatting Understanding, Generation, and Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiu_MLLMSplat_A_2D_MLLM-Powered_Framework_for_3D_Gaussian_Splatting_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiu_MLLMSplat_A_2D_MLLM-Powered_Framework_for_3D_Gaussian_Splatting_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has emerged as a mainstream representation for 3D scenes, drawing
increasing research attention to its understanding, generation, and editing. However, existing
studies remain limited to low-level perception, low-quality generation, and low-efficiency editing,
lagging far behind their image counterparts in the era of Multimodal Large Language Models (MLLMs).
To bridge this gap, we propose MLLMSplat, a novel framework that adapts 2D MLLMs to achieve
high-level understanding, high-quality generation, and high-efficiency editing of 3DGS scenes.
Specifically, our comprehensive framework consists of three core designs: (1) a 3DGS tokenizer that
can be seamlessly integrated into MLLMs in a training-free manner; (2) a 3DGS de-tokenizer that
non-intrusively extends the 2D latent diffusion model in MLLMs using a dual rotary positional
encoding space, while augmenting it with a jointly trained and sampled 3DGS decoder; and (3) a
surrogate task that enhances feed-forward editing capabilities. Extensive experiments demonstrate
that MLLMSplat delivers state-of-the-art performance across 3DGS understanding, generation, and
editing.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2959 - MLLMSplat - A 2D MLLM-Powered Framework for 3D Gaussian Splatting Understanding, Generation, and Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiu, Jingqiao, Wang, Can, Xu, Dong

