---
doc_type: source
venue: CVPR 2026
paper_index: 3731
---

# 3731. Can a Second-View Image Be a Language? Geometric and Semantic Cross-Modal Reasoning for X-ray Prohibited Item Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_Can_a_Second-View_Image_Be_a_Language_Geometric_and_Semantic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_Can_a_Second-View_Image_Be_a_Language_Geometric_and_Semantic_CVPR_2026_paper.pdf
- Authors: Peng, Chuang, Tao, Renshuai, Ren, Zhongwei, Liu, Xianglong, Wei, Yunchao
- Local PDF: not downloaded

## Linked summary

- [[summaries/3731 - Can a Second-View Image Be a Language? Geometric and Semantic Cross-Modal Reasoning for X-ray Prohibited Item Detection]]

## Concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-anomaly-detection|Video Anomaly Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Automatic X-ray prohibited items detection is vital for security inspection and has been widely
studied. Traditional methods rely on visual modal, often struggling with complex threats. While
recent studies incorporate language to guide single-view images, human inspectors typically use
dual-view images in practice. This raises the question: can the second view provide constraints
similar to a language modality? In this work, we introduce DualXrayBench, the first comprehensive
benchmark for X-ray inspection that includes multiple views and modalities. It supports eight tasks
designed to test cross-view reasoning. In DualXrayBench, we introduce a dual-view caption corpus
consisting of 45,613 dual-view images across 12 categories with corresponding captions. Building
upon these data, we propose the Geometric (cross-view)-Semantic (cross-modality) Reasoner (GSR), a
multimodal model that jointly learns correspondences between cross-view geometry and cross-modal
semantics, treating the second-view images as a "language-like modality". To enale this, we
construct the GSXray dataset, with structured Chain-of-Thought sequences: top , side, conclusion.
Comprehensive evaluations on DualXrayBench demonstrate that GSR achieves significant improvements
across all X-ray tasks, offering a new sight for real-world X-ray inspection.

