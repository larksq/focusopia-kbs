---
doc_type: source
venue: CVPR 2026
paper_index: 808
---

# 0808. OVI-MAP: Open-Vocabulary Instance-Semantic Mapping

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_OVI-MAP_Open-Vocabulary_Instance-Semantic_Mapping_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_OVI-MAP_Open-Vocabulary_Instance-Semantic_Mapping_CVPR_2026_paper.pdf
- Authors: Deng, Zilong, Tombari, Federico, Pollefeys, Marc, Wald, Johanna, Barath, Daniel
- Local PDF: not downloaded

## Linked summary

- [[summaries/0808 - OVI-MAP - Open-Vocabulary Instance-Semantic Mapping]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Incremental open-vocabulary 3D instance-semantic mapping is essential for autonomous agents
operating in complex everyday environments. However, it remains challenging due to the need for
robust instance segmentation, real-time processing, and flexible open-set reasoning. Existing
methods often rely on the closed-set assumption or dense per-pixel language fusion, which limits
scalability and temporal consistency. We introduce OVI-MAP that decouples instance reconstruction
from semantic inference. We propose to build a class-agnostic 3D instance map that is incrementally
constructed from RGB-D input, while semantic features are extracted only from a small set of
automatically selected views using vision-language models. This design enables stable instance
tracking and zero-shot semantic labeling throughout online exploration. Our system operates in real
time and outperforms state-of-the-art open-vocabulary mapping baselines on standard benchmarks.

