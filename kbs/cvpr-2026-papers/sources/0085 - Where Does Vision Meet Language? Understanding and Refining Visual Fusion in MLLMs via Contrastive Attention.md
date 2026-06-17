---
doc_type: source
venue: CVPR 2026
paper_index: 85
---

# 0085. Where Does Vision Meet Language? Understanding and Refining Visual Fusion in MLLMs via Contrastive Attention

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_Where_Does_Vision_Meet_Language_Understanding_and_Refining_Visual_Fusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_Where_Does_Vision_Meet_Language_Understanding_and_Refining_Visual_Fusion_CVPR_2026_paper.pdf
- Authors: Song, Shezheng, Li, Shasha, Zhao, Shan, Li, Xiaopeng, Wan, Qian, Wang, Chengyu, Yan, Tianwei, Jun, Ma, Yu, Jie
- Local PDF: not downloaded

## Linked summary

- [[summaries/0085 - Where Does Vision Meet Language? Understanding and Refining Visual Fusion in MLLMs via Contrastive Attention]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Multimodal Large Language Models (MLLMs) have achieved remarkable progress in vision-language
understanding, yet how they internally integrate visual and textual information remains poorly
understood. To bridge this gap, we perform a systematic layer-wise masking analysis across multiple
architectures, revealing how visual-text fusion evolves within MLLMs. The results show that fusion
emerges at several specific layers rather than being uniformly distributed across the network, and
certain models exhibit a late-stage "review" phenomenon where visual signals are reactivated before
output generation. Besides, we further analyze layer-wise attention evolution and observe persistent
high-attention noise on irrelevant regions, along with gradually increasing attention on
text-aligned areas. Guided by these insights, we introduce a training-free contrastive attention
framework that models the transformation between early fusion and final layers to highlight
meaningful attention shifts. Extensive experiments across various MLLMs and benchmarks validate our
analysis and demonstrate that the proposed approach improves multimodal reasoning performance.Code
will be released.

