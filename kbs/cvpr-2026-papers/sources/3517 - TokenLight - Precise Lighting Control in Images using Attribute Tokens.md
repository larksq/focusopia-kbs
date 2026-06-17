---
doc_type: source
venue: CVPR 2026
paper_index: 3517
---

# 3517. TokenLight: Precise Lighting Control in Images using Attribute Tokens

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chaturvedi_TokenLight_Precise_Lighting_Control_in_Images_using_Attribute_Tokens_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chaturvedi_TokenLight_Precise_Lighting_Control_in_Images_using_Attribute_Tokens_CVPR_2026_paper.pdf
- Authors: Chaturvedi, Sumit, Hold-Geoffroy, Yannick, Ren, Mengwei, Liu, Jingyuan, Zhang, He, Mei, Yiqun, Dorsey, Julie, Shu, Zhixin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3517 - TokenLight - Precise Lighting Control in Images using Attribute Tokens]]

## Concepts

- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Abstract

This paper presents a method for image relighting that enables precise and continuous control over
multiple illumination attributes in a photograph. We formulate relighting as a conditional image
generation task and introduce attribute tokens to encode distinct lighting factors such as
intensity, color, ambient illumination, diffuse level, and 3D light positions. The model is trained
on a large-scale synthetic dataset with ground-truth lighting annotations, supplemented by a small
set of real captures to enhance realism and generalization. We validate our approach across a
variety of relighting tasks, including controlling in-scene lighting fixtures and editing
environment illumination using virtual light sources, on synthetic and real images. Our method
achieves state-of-the-art quantitative and qualitative performance compared to prior work.
Remarkably, without explicit inverse rendering supervision, the model exhibits an inherent
understanding of how light interacts with scene geometry, occlusion, and materials, yielding
convincing lighting effects even in traditionally challenging scenarios such as placing lights
within objects or relighting transparent materials plausibly.

