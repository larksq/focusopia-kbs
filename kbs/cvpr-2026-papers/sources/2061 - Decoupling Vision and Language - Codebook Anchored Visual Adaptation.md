---
doc_type: source
venue: CVPR 2026
paper_index: 2061
---

# 2061. Decoupling Vision and Language: Codebook Anchored Visual Adaptation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Decoupling_Vision_and_Language_Codebook_Anchored_Visual_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Decoupling_Vision_and_Language_Codebook_Anchored_Visual_Adaptation_CVPR_2026_paper.pdf
- Authors: Wu, Jason, Zhao, Tianchen, Liu, Chang, Cai, Jiarui, Zhang, Zheng, Li, Zhuowei, Singh, Aaditya, Xu, Xiang, Srivastava, Mani, Wu, Jonathan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2061 - Decoupling Vision and Language - Codebook Anchored Visual Adaptation]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Large Vision-Language Models (LVLMs) use their vision encoders to translate images into
representations for downstream reasoning, but the encoders often underperform in domain-specific
visual tasks such as medical image diagnosis or fine-grained classification, where representation
errors can cascade through the language model, leading to incorrect responses. Existing adaptation
methods modify the continuous feature interface between encoder and language model through projector
tuning or other parameter-efficient updates, which still couples the two components and requires
re-alignment whenever the encoder changes. We introduce CRAFT (Codebook RegulAted Fine-Tuning), a
lightweight method that fine-tunes the encoder using a discrete codebook that anchors visual
representations to a stable token space, achieving domain adaptation without modifying other parts
of the model. This decoupled design allows the adapted encoder to seamlessly boost the performance
of LVLMs with different language architectures, as long as they share the same codebook.
Empirically, CRAFT achieves an average gain of 13.51% across 10 domain-specific benchmarks such as
VQARAD and PlantVillage, while preserving the LLM's linguistic capabilities and outperforming peer
methods that operate on continuous tokens.

