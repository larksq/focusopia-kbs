---
doc_type: short
full_text: sources/0487 - Ultrasound-CLIP - Semantic-Aware Contrastive Pre-training for Ultrasound Image-Text Understanding.md
---

# 0487. Ultrasound-CLIP: Semantic-Aware Contrastive Pre-training for Ultrasound Image-Text Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Ultrasound-CLIP: Semantic-Aware Contrastive Pre-training for Ultrasound Image-Text Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jin_Ultrasound-CLIP_Semantic-Aware_Contrastive_Pre-training_for_Ultrasound_Image-Text_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jin_Ultrasound-CLIP_Semantic-Aware_Contrastive_Pre-training_for_Ultrasound_Image-Text_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0487 - Ultrasound-CLIP - Semantic-Aware Contrastive Pre-training for Ultrasound Image-Text Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jin, Jiayun, Chai, Haolong, Huang, Xueying, Guo, Xiaoqing, Zheng, Zengwei, Zhou, Zhan, Wang, Junmei, Wang, Xinyu, Liu, Jie, Zhou, Binbin

