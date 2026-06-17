---
doc_type: short
full_text: sources/0884 - Layer-wise Instance Binding for Regional and Occlusion Control in Text-to-Image Diffusion Transformers.md
---

# 0884. Layer-wise Instance Binding for Regional and Occlusion Control in Text-to-Image Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Layer-wise Instance Binding for Regional and Occlusion Control in Text-to-Image Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Layer-wise_Instance_Binding_for_Regional_and_Occlusion_Control_in_Text-to-Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Layer-wise_Instance_Binding_for_Regional_and_Occlusion_Control_in_Text-to-Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Region-instructed layout control in text-to-image generation is highly practical, yet existing
methods suffer from limitations: (i) training-based approaches inherit data bias and often degrade
image quality, and (ii) current techniques struggle with occlusion order, limiting real-world
usability. To address these issues, we propose LayerBind. By modeling regional generation as
distinct layers and binding them during the generation, our method enables precise regional and
occlusion controllability. Our motivation stems from the observation that spatial layout and
occlusion are established at a very early denoising stage, suggesting that rearranging the early
latent structure is sufficient to modify the final output. Building on this, we structure the scheme
into two phases: instance initialization and subsequent semantic nursing. (1) First, leveraging the
contextual sharing mechanism in multimodal joint attention, Layer-wise Instance Initialization
creates per-instance branches that attend to their own regions while anchoring to the shared
background. At a designated early step, these branches are fused according to the layer order to
form a unified latent with a pre-established layout. (2) Then, Layer-wise Semantic Nursing
reinforces regional details and maintains the occlusion order via a layer-wise attention
enhancement. Specifically, a sequential layered attention path operates alongside the standard
global path, with updates composited under a layer-transparency scheduler. LayerBind is
training-free and plug-and-play, serving as a regional and occlusion controller across Diffusion
Transformers. It also supports editable workflows, allowing for flexible modifications like changing
instances or rearranging visible orders. Experimental results demonstrate LayerBind's effectiveness,
highlighting its potential for creative applications. Project page:
https://littlefatshiba.github.io/layerbind-page

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0884 - Layer-wise Instance Binding for Regional and Occlusion Control in Text-to-Image Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Ruidong, Bai, Yancheng, Zhang, Xuanpu, Zeng, Jianhao, Wang, Lanjun, Song, Dan, Sun, Lei, Chu, Xiangxiang, Liu, Anan

