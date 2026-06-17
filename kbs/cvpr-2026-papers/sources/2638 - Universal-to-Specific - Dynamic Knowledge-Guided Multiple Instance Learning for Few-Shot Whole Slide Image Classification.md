---
doc_type: source
venue: CVPR 2026
paper_index: 2638
---

# 2638. Universal-to-Specific: Dynamic Knowledge-Guided Multiple Instance Learning for Few-Shot Whole Slide Image Classification

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Universal-to-Specific_Dynamic_Knowledge-Guided_Multiple_Instance_Learning_for_Few-Shot_Whole_Slide_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Universal-to-Specific_Dynamic_Knowledge-Guided_Multiple_Instance_Learning_for_Few-Shot_Whole_Slide_CVPR_2026_paper.pdf
- Authors: Li, Junjian, Kuang, Hulin, Liu, Jin, Yue, Hailin, He, Mengshen, Wang, Jianxin
- Local PDF: not downloaded

## Linked summary

- [[summaries/2638 - Universal-to-Specific - Dynamic Knowledge-Guided Multiple Instance Learning for Few-Shot Whole Slide Image Classification]]

## Concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/histopathology-image-analysis|Histopathology Image Analysis]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Multiple Instance Learning (MIL) has emerged as the dominant paradigm for the analysis of
gigapixel-scale Whole Slide Images (WSIs). However, recent methods leveraging guidance from
Vision-Language Models often rely on static and universal pathological descriptions. This
one-size-fits-all strategy fails to account for the vast morphological heterogeneity within
individual WSIs, as its uniform guidance is not tailored to slide-specific visual evidence. To
address this, we propose DyKo, a Dynamic Knowledge-guided MIL framework that adapts universal
knowledge to slide-specific evidence for few-shot WSI classification. The core of DyKo is the
WSI-Adaptive Knowledge Instantiation module (WAKI). WAKI begins by identifying key visual prototypes
within a specific WSI's histology. These slide-specific prototypes then serve as queries to retrieve
relevant concepts from a pathology knowledge base. This retrieved knowledge is then used to
synthesize unique, knowledge-instantiated features for each instance, effectively instantiating
tailored guidance at the patch level. To ensure fidelity and prevent semantic drift, we introduce a
Structural Consistency loss that enforces alignment between knowledge-instantiated and visual
features. Comprehensive experiments on four public real-world cancer datasets demonstrate that DyKo
achieves superior performance over state-of-the-art methods in few-shot pathology diagnosis. Code is
available at https://github.com/junjianli106/DyKo.

