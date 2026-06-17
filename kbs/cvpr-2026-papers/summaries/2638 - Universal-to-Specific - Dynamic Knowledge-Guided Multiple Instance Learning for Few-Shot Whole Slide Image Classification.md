---
doc_type: short
full_text: sources/2638 - Universal-to-Specific - Dynamic Knowledge-Guided Multiple Instance Learning for Few-Shot Whole Slide Image Classification.md
---

# 2638. Universal-to-Specific: Dynamic Knowledge-Guided Multiple Instance Learning for Few-Shot Whole Slide Image Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Universal-to-Specific: Dynamic Knowledge-Guided Multiple Instance Learning for Few-Shot Whole Slide Image Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Universal-to-Specific_Dynamic_Knowledge-Guided_Multiple_Instance_Learning_for_Few-Shot_Whole_Slide_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Universal-to-Specific_Dynamic_Knowledge-Guided_Multiple_Instance_Learning_for_Few-Shot_Whole_Slide_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/histopathology-image-analysis|Histopathology Image Analysis]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2638 - Universal-to-Specific - Dynamic Knowledge-Guided Multiple Instance Learning for Few-Shot Whole Slide Image Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Junjian, Kuang, Hulin, Liu, Jin, Yue, Hailin, He, Mengshen, Wang, Jianxin

