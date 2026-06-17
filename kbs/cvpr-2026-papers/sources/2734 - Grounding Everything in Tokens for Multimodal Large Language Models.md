---
doc_type: source
venue: CVPR 2026
paper_index: 2734
---

# 2734. Grounding Everything in Tokens for Multimodal Large Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ren_Grounding_Everything_in_Tokens_for_Multimodal_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ren_Grounding_Everything_in_Tokens_for_Multimodal_Large_Language_Models_CVPR_2026_paper.pdf
- Authors: Ren, Xiangxuan, Wang, Zhongdao, Hou, Liping, Tang, Pin, Wang, Guoqing, Ma, Chao
- Local PDF: not downloaded

## Linked summary

- [[summaries/2734 - Grounding Everything in Tokens for Multimodal Large Language Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Multimodal large language models (MLLMs) have made significant advancements in vision understanding
and reasoning. However, the autoregressive Transformer architecture used by MLLMs requires
tokenization on input images, which limits their ability to accurately ground objects within the 2D
image space. This raises an important question: how can sequential language tokens be improved to
better ground objects in 2D spatial space for MLLMs? To address this, we present a spatial
representation method for grounding objects, namely GETok, that integrates a specialized vocabulary
of learnable tokens into MLLMs. GETok first uses grid tokens to partition the image plane into
structured spatial anchors, and then exploits offset tokens to enable precise and iterative
refinement of localization predictions. By embedding spatial relationships directly into tokens,
GETok significantly advances MLLMs in native 2D space reasoning without modifying the autoregressive
architecture. Extensive experiments demonstrate that GETok achieves superior performance over the
state-of-the-art methods across various referring tasks in both supervised fine-tuning and
reinforcement learning settings.

