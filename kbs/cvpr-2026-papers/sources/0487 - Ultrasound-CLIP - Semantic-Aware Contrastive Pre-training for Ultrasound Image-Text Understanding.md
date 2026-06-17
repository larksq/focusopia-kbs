---
doc_type: source
venue: CVPR 2026
paper_index: 487
---

# 0487. Ultrasound-CLIP: Semantic-Aware Contrastive Pre-training for Ultrasound Image-Text Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jin_Ultrasound-CLIP_Semantic-Aware_Contrastive_Pre-training_for_Ultrasound_Image-Text_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jin_Ultrasound-CLIP_Semantic-Aware_Contrastive_Pre-training_for_Ultrasound_Image-Text_Understanding_CVPR_2026_paper.pdf
- Authors: Jin, Jiayun, Chai, Haolong, Huang, Xueying, Guo, Xiaoqing, Zheng, Zengwei, Zhou, Zhan, Wang, Junmei, Wang, Xinyu, Liu, Jie, Zhou, Binbin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0487 - Ultrasound-CLIP - Semantic-Aware Contrastive Pre-training for Ultrasound Image-Text Understanding]]

## Concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Ultrasound imaging is widely used in clinical diagnostics due to its real-time capability and
radiation-free nature. However, existing vision-language pre-training models, such as CLIP, are
primarily designed for other modalities, and are difficult to directly apply to ultrasound data,
which exhibit heterogeneous anatomical structures and diverse diagnostic attributes. To bridge this
gap, we construct US-365K, a large-scale ultrasound image-text dataset containing 365k paired
samples across 52 anatomical categories. We establish Ultrasonographic Diagnostic Taxonomy (UDT)
containing two hierarchical knowledge frameworks. Ultrasonographic Hierarchical Anatomical Taxonomy
standardizes anatomical organization, and Ultrasonographic Diagnostic Attribute Framework formalizes
nine diagnostic dimensions, including body system, organ, diagnosis, shape, margins, echogenicity,
internal characteristics, posterior acoustic phenomena, and vascularity. Building upon these
foundations, we propose Ultrasound-CLIP, a semantic-aware contrastive learning framework that
introduces semantic soft labels and semantic loss to refine sample discrimination. Moreover, we
construct a heterogeneous graph modality derived from UDAF's textual representations, enabling
structured reasoning over lesion-attribute relations. Extensive experiments with patient-level data
splitting demonstrate that our approach achieves state-of-the-art performance on classification and
retrieval benchmarks, while also delivering strong generalization to zero-shot, linear probing, and
fine-tuning tasks.

