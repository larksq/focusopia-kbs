---
doc_type: source
venue: CVPR 2026
paper_index: 3492
---

# 3492. UniGenDet: A Unified Generative-Discriminative Framework for Co-Evolutionary Image Generation and Generated Image Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_UniGenDet_A_Unified_Generative-Discriminative_Framework_for_Co-Evolutionary_Image_Generation_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_UniGenDet_A_Unified_Generative-Discriminative_Framework_for_Co-Evolutionary_Image_Generation_and_CVPR_2026_paper.pdf
- Authors: Zhang, Yanran, Zheng, Wenzhao, Li, Yifei, Yu, Bingyao, Zheng, Yu, Chen, Lei, Lu, Jiwen, Zhou, Jie
- Local PDF: not downloaded

## Linked summary

- [[summaries/3492 - UniGenDet - A Unified Generative-Discriminative Framework for Co-Evolutionary Image Generation and Generated Image Detection]]

## Concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]
- [[concepts/video-generation|Video Generation]]

## Abstract

In recent years, significant progress has been made in both image generation and generated image
detection. Despite their rapid, yet largely independent, development, these two fields have evolved
distinct architectural paradigms: the former predominantly relies on generative networks, while the
latter favors discriminative frameworks. A recent trend in both domains is the use of adversarial
information to enhance performance, revealing potential for synergy. However, the significant
architectural divergence between them presents considerable challenges. Departing from previous
approaches, we propose **UniGenDet**: a **Uni**fied generative-discriminative framework for
co-evolutionary image **Gen**eration and generated image **Det**ection. To bridge the task gap, we
design a symbiotic multimodal self-attention mechanism and a unified fine-tuning algorithm. This
synergy allows the generation task to improve the interpretability of authenticity identification,
while authenticity criteria guide the creation of higher-fidelity images. Furthermore, we introduce
a detector-informed generative alignment mechanism to facilitate seamless information exchange.
Extensive experiments on multiple datasets demonstrate that our method achieves state-of-the-art
performance. Code: https://github.com/Zhangyr2022/UniGenDet.

