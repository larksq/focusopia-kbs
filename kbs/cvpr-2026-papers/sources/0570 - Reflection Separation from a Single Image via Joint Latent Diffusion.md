---
doc_type: source
venue: CVPR 2026
paper_index: 570
---

# 0570. Reflection Separation from a Single Image via Joint Latent Diffusion

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Reflection_Separation_from_a_Single_Image_via_Joint_Latent_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Reflection_Separation_from_a_Single_Image_via_Joint_Latent_Diffusion_CVPR_2026_paper.pdf
- Authors: Huang, Zheng-Hui, Wang, Zhixiang, Liu, Yu-Lun, Chuang, Yung-Yu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0570 - Reflection Separation from a Single Image via Joint Latent Diffusion]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Single-image reflection separation is highly challenging under extreme conditions like glare or weak
reflections. Existing methods often struggle to recover both layers in glare or weak-reflection
scenarios because of insufficient information. This paper presents a diffusion model explicitly
fine-tuned for this task, leveraging generative diffusion priors for robust separation. Our method
simultaneously generates transmission and reflection layers through a unified diffusion model,
incorporating a novel cross-layer self-attention mechanism for better feature disentanglement. We
further introduce a disjoint sampling strategy to iteratively reduce interference between the layers
during diffusion and a latent optimization step with a learned composition function for improved
results in complex real-world scenarios. Extensive experiments demonstrate that our approach
surpasses state-of-the-art methods on multiple real-world benchmarks. Project page:
https://brian90709.github.io/diff-reflection-separation/

