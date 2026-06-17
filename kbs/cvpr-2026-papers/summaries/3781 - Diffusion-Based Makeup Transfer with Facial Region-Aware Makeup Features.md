---
doc_type: short
full_text: sources/3781 - Diffusion-Based Makeup Transfer with Facial Region-Aware Makeup Features.md
---

# 3781. Diffusion-Based Makeup Transfer with Facial Region-Aware Makeup Features

**Source type:** CVPR 2026 accepted paper
**Paper title:** Diffusion-Based Makeup Transfer with Facial Region-Aware Makeup Features
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_Diffusion-Based_Makeup_Transfer_with_Facial_Region-Aware_Makeup_Features_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_Diffusion-Based_Makeup_Transfer_with_Facial_Region-Aware_Makeup_Features_CVPR_2026_paper.pdf

## Abstract-backed summary

Current diffusion-based makeup transfer methods commonly use the makeup information encoded by
off-the-shelf foundation models (e.g., CLIP) as condition to preserve the makeup style of reference
image in the generation. Although effective, these works mainly have two limitations: (1) foundation
models pre-trained for generic tasks struggle to capture makeup styles; (2) the makeup features of
reference image are injected to the diffusion denoising model as a whole for global makeup transfer,
overlooking the facial region-aware makeup features (i.e., eyes, mouth, etc) and limiting the
regional controllability for region-specific makeup transfer. To address these, in this work, we
propose Facial Region-Aware Makeup features (FRAM), which has two stages: (1) makeup CLIP
fine-tuning; (2) identity and facial region-aware makeup injection. For makeup CLIP fine-tuning,
unlike prior works using off-the-shelf CLIP, we synthesize annotated makeup style data using GPT-o3
and text-driven image editing model, and then use the data to train a makeup CLIP encoder through
self-supervised and image-text contrastive learning. For identity and facial region-aware makeup
injection, we construct before-and-after makeup image pairs from the edited images in stage 1 and
then use them to learn to inject identity of source image and makeup of reference image to the
diffusion denoising model for makeup transfer. Specifically, we use learnable tokens to query the
makeup CLIP encoder to extract facial region-aware makeup features for makeup injection, which is
learned via an attention loss to enable regional control. As for identity injection, we use a
ControlNet Union to encode source image and its 3D mesh simultaneously. The experimental results
verify the superiority of our regional controllability and our makeup transfer performance.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3781 - Diffusion-Based Makeup Transfer with Facial Region-Aware Makeup Features]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Zheng, Meng, Debin, Miao, Yunqi, Zhang, Zhensong, Xu, Songcen, Patras, Ioannis, Song, Jifei

