---
doc_type: source
venue: CVPR 2026
paper_index: 777
---

# 0777. OpenVision 2: A Family of Generative Pretrained Visual Encoders for Multimodal Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_OpenVision_2_A_Family_of_Generative_Pretrained_Visual_Encoders_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_OpenVision_2_A_Family_of_Generative_Pretrained_Visual_Encoders_for_CVPR_2026_paper.pdf
- Authors: Liu, Yanqing, Li, Xianhang, Zhang, Letian, Wang, Zirui, Zheng, Zeyu, Zhou, Yuyin, Xie, Cihang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0777 - OpenVision 2 - A Family of Generative Pretrained Visual Encoders for Multimodal Learning]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

This paper provides a simplification on OpenVision's architecture and loss design for enhancing its
training efficiency. Following the prior vision-language pretraining works CapPa and AIMv2, as well
as modern multimodal designs like LLaVA, our changes are straightforward: we remove the text encoder
(and therefore the contrastive loss), retaining only the captioning loss as a purely generative
training signal. We name this new version OpenVision 2. The initial results are promising: despite
this simplification, OpenVision 2 competitively matches the original model's performance on a broad
set of multimodal benchmarks while substantially cutting both training time and memory consumption.
For example, with ViT-L/14, it reduces training time by about 1.5x (from 83h to 57h), and memory
usage by about 1.8x (from 24.5GB to 13.8GB, equivalently allowing the maximum batch size to grow
from 2k to 8k). This superior training efficiency also allows us to scale far beyond the largest
vision encoder used in OpenVision, reaching more than 1 billion parameters. We hold a strong belief
that this lightweight, generative-only paradigm is compelling for future vision encoder development
in multimodal foundation models.

