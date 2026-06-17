---
doc_type: source
venue: CVPR 2026
paper_index: 2180
---

# 2180. GeoTikzBridge: Advancing Multimodal Code Generation for Geometric Perception and Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_GeoTikzBridge_Advancing_Multimodal_Code_Generation_for_Geometric_Perception_and_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_GeoTikzBridge_Advancing_Multimodal_Code_Generation_for_Geometric_Perception_and_Reasoning_CVPR_2026_paper.pdf
- Authors: Sun, Jiayin, Sun, Caixia, Yang, Boyu, Li, Hailin, Chen, Xiao, Zhang, Yi, Ding, Errui, Li, Liang, Deng, Chao, Feng, Junlan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2180 - GeoTikzBridge - Advancing Multimodal Code Generation for Geometric Perception and Reasoning]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Abstract

Multimodal Large Language Models (MLLMs) have recently demonstrated remarkable perceptual and
reasoning abilities. However, they struggle to perceive fine-grained geometric structures,
constraining their ability of geometric understanding and visual reasoning. To address this, we
propose GeoTikzBridge, a framework that enhances local geometric perception and visual reasoning
through tikz-based code generation. Within this framework, we build two models supported by two
complementary datasets. The GeoTikzBridge-Base model is trained on GeoTikz-Base dataset, the largest
image-to-tikz dataset to date with 2.5M pairs (16 xlarger than existing open-sourced datasets). This
process is achieved via iterative data expansion and a localized geometric transformation strategy.
Subsequently, GeoTikzBridge-Instruct is fine-tuned on GeoTikz-Instruct dataset which is the first
instruction-augmented tikz dataset supporting visual reasoning. Extensive experimental results
demonstrate that our models achieve state-of-the-art performance among open-sourced MLLMs.
Furthermore, GeoTikzBridge models can serve as plug-and-play reasoning modules for any MLLM(LLM),
enhancing reasoning performance in geometric problem-solving.

