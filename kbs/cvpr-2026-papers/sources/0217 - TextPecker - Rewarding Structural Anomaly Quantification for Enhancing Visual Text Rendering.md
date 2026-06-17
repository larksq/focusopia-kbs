---
doc_type: source
venue: CVPR 2026
paper_index: 217
---

# 0217. TextPecker: Rewarding Structural Anomaly Quantification for Enhancing Visual Text Rendering

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_TextPecker_Rewarding_Structural_Anomaly_Quantification_for_Enhancing_Visual_Text_Rendering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_TextPecker_Rewarding_Structural_Anomaly_Quantification_for_Enhancing_Visual_Text_Rendering_CVPR_2026_paper.pdf
- Authors: Zhu, Hanshen, Liu, Yuliang, Wu, Xuecheng, Wang, An-Lan, Feng, Hao, Yang, Dingkang, Feng, Chao, Huang, Can, Tang, Jingqun, Bai, Xiang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0217 - TextPecker - Rewarding Structural Anomaly Quantification for Enhancing Visual Text Rendering]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Visual Text Rendering (VTR) remains a critical challenge in text-to-image generation, where even
advanced models frequently produce text with structural anomalies such as distortion, blurriness,
and misalignment. However, we find that leading MLLMs and specialist OCR models largely fail to
perceive these structural anomalies, creating a critical bottleneck for both VTR evaluation and
RL-based optimization. As a result, even state-of-the-art generators (e.g., SeedDream4.0,
Qwen-Image) still struggle to render structurally faithful text. To address this, we propose
TextPecker, a plug-and-play structural anomaly perceptive RL strategy that mitigates noisy reward
signals and works with any text-to-image generator. To enable this capability, we construct a
recognition dataset with character-level structural-anomaly annotations and develop a stroke-editing
synthesis engine to expand structural-error coverage. Experiments show that TextPecker consistently
improves diverse text-to-image models; even on the well-optimized Qwen-Image, it significantly
yields average gains of 4% in structural fidelity and 8.7% in semantic alignment for Chinese text
rendering, establishing a new state-of-the-art in high-fidelity VTR. Our work fills a gap in VTR
optimization, providing a foundational step towards reliable and structural faithful visual text
generation.

