---
doc_type: source
venue: CVPR 2026
paper_index: 3592
---

# 3592. Narrative Weaver: Towards Controllable Long-Range Visual Consistency with Multi-Modal Conditioning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yao_Narrative_Weaver_Towards_Controllable_Long-Range_Visual_Consistency_with_Multi-Modal_Conditioning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yao_Narrative_Weaver_Towards_Controllable_Long-Range_Visual_Consistency_with_Multi-Modal_Conditioning_CVPR_2026_paper.pdf
- Authors: Yao, Zhengjian, Li, Yongzhi, Gao, Xinyuan, Chen, Quan, Jiang, Peng, Lu, Yanye
- Local PDF: not downloaded

## Linked summary

- [[summaries/3592 - Narrative Weaver - Towards Controllable Long-Range Visual Consistency with Multi-Modal Conditioning]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

We present Narrative Weaver, a novel framework that addresses a fundamental challenge in generative
AI: achieving controllable, long-range, and consistent visual content generation. While existing
models excel at generating high-fidelity short-form visual content, they struggle to maintain
narrative coherence and visual consistency across extended sequences--a critical limitation for
real-world applications such as filmmaking and e-commerce advertising.Narrative Weaver introduces
the first holistic solution that seamlessly integrates three essential capabilities: fine-grained
control, automatic narrative planning, and long-range coherence. Our architecture combines a
Multimodal Large Language Model (MLLM) for high-level narrative planning with a novel fine-grained
control module featuring a dynamic Memory Bank that prevents visual drift.To enable practical
deployment, we develop a progressive, multi-stage training strategy that efficiently leverages
existing pre-trained models, achieving state-of-the-art performance even with limited training data.
Recognizing the absence of suitable evaluation benchmarks, we construct and release the E-commerce
Advertising Video Storyboard Dataset (EAVSD)--the first comprehensive dataset for this task,
containing over 330K high-quality images with rich narrative annotations.Through extensive
experiments across three distinct scenarios (controllable multi-scene generation, autonomous
storytelling, and e-commerce advertising), we demonstrate our method's superiority while opening new
possibilities for AI-driven content creation.

