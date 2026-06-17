---
doc_type: short
full_text: sources/0631 - Guiding a Diffusion Transformer with the Internal Dynamics of Itself.md
---

# 0631. Guiding a Diffusion Transformer with the Internal Dynamics of Itself

**Source type:** CVPR 2026 accepted paper
**Paper title:** Guiding a Diffusion Transformer with the Internal Dynamics of Itself
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Guiding_a_Diffusion_Transformer_with_the_Internal_Dynamics_of_Itself_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Guiding_a_Diffusion_Transformer_with_the_Internal_Dynamics_of_Itself_CVPR_2026_paper.pdf

## Abstract-backed summary

The diffusion model presents a powerful ability to capture the entire (conditional) data
distribution. However, due to the lack of sufficient training and data to learn to cover
low-probability areas, the model will be penalized for failing to generate high-quality images
corresponding to these areas. To achieve better generation quality, guidance strategies such as
classifier free guidance (CFG) can guide the samples to the high-probability areas during the
sampling stage. However, the standard CFG often leads to over-simplified or distorted samples. On
the other hand, the alternative line of guiding diffusion model with its bad version is limited by
carefully designed degradation strategies, extra training and additional sampling steps. In this
paper, we proposed a simple yet effective strategy Internal Guidance (IG), which introduces an
auxiliary supervision on the intermediate layer during training process and extrapolates the
intermediate and deep layer's outputs to obtain generative results during sampling process. This
simple strategy yields significant improvements in both training efficiency and generation quality
on various baselines. On ImageNet 256x256, SiT-XL/2+IG achieves FID=5.31 and FID=1.75 at 80 and 800
epochs. More impressively, LightningDiT-XL/1+IG achieves FID=1.34 which achieves a large margin
between all of these methods. Combined with CFG, LightningDiT-XL/1+IG achieves the current
state-of-the-art FID of 1.19.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0631 - Guiding a Diffusion Transformer with the Internal Dynamics of Itself]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Xingyu, Li, Qifan, Hu, Xiaobin, Chen, Hai, Gu, Shuhang

