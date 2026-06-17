---
doc_type: short
full_text: sources/2843 - RobustVisRAG - Causality-Aware Vision-Based Retrieval-Augmented Generation under Visual Degradations.md
---

# 2843. RobustVisRAG: Causality-Aware Vision-Based Retrieval-Augmented Generation under Visual Degradations

**Source type:** CVPR 2026 accepted paper
**Paper title:** RobustVisRAG: Causality-Aware Vision-Based Retrieval-Augmented Generation under Visual Degradations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_RobustVisRAG_Causality-Aware_Vision-Based_Retrieval-Augmented_Generation_under_Visual_Degradations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_RobustVisRAG_Causality-Aware_Vision-Based_Retrieval-Augmented_Generation_under_Visual_Degradations_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-based Retrieval-Augmented Generation (VisRAG) leverages vision-language models (VLMs) to
jointly retrieve relevant visual documents and generate grounded answers based on multimodal
evidence. However, existing VisRAG models degrade in performance when visual inputs suffer from
distortions such as blur, noise, low light, or shadow, where semantic and degradation factors become
entangled within pretrained visual encoders, leading to errors in both retrieval and generation
stages. To address this limitation, we introduce RobustVisRAG, a causality-guided dual-path
framework that improves VisRAG robustness while preserving efficiency and zero-shot generalization.
RobustVisRAG uses a non-causal path to capture degradation signals through unidirectional attention
and a causal path to learn purified semantics guided by these signals. Together with the proposed
Non-Causal Distortion Modeling and Causal Semantic Alignment objectives, the framework enforces a
clear separation between semantics and degradations, enabling stable retrieval and generation under
challenging visual conditions. To evaluate robustness under realistic conditions, we introduce the
Distortion-VisRAG dataset, a large-scale benchmark containing both synthetic and real-world degraded
documents across seven domains, with 12 synthetic and 5 real distortion types that comprehensively
reflect practical visual degradations. Experimental results show that RobustVisRAG improves
retrieval, generation, and end-to-end performance by 7.35%, 6.35%, and 12.40%, respectively, on
real-world degradations, while maintaining comparable accuracy on clean inputs.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2843 - RobustVisRAG - Causality-Aware Vision-Based Retrieval-Augmented Generation under Visual Degradations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, I-Hsiang, Liu, Yu-Wei, Wu, Tse-Yu, Chiang, Yu-Chien, Yang, Jen-Chieh, Chen, Wei-Ting

