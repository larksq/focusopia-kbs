---
doc_type: source
venue: CVPR 2026
paper_index: 2684
---

# 2684. ReCALL: Recalibrating Capability Degradation for MLLM-based Composed Image Retrieval

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_ReCALL_Recalibrating_Capability_Degradation_for_MLLM-based_Composed_Image_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_ReCALL_Recalibrating_Capability_Degradation_for_MLLM-based_Composed_Image_Retrieval_CVPR_2026_paper.pdf
- Authors: Yang, Tianyu, He, ChenWei, Hao, Xiangzhao, Wang, Tianyue, Guo, Jiarui, Guo, Haiyun, Qu, Leigang, Wang, Jinqiao, Chua, Tat-Seng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2684 - ReCALL - Recalibrating Capability Degradation for MLLM-based Composed Image Retrieval]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Composed Image Retrieval (CIR) aims to retrieve target images based on a hybrid query comprising a
reference image and a modification text. Early dual-tower Vision-Language Models (VLMs) struggle
with cross-modality compositional reasoning required for this task. While adapting generative
Multimodal Large Language Models (MLLMs) for retrieval offers a promising direction, we identify
that this strategy overlooks a fundamental issue: compressing a generative MLLM into a
single-embedding discriminative retriever triggers a paradigm conflict, which leads to Capability
Degradation--the deterioration of native fine-grained reasoning after retrieval adaptation. To
address this challenge, we propose ReCALL, a model-agnostic framework that follows a
diagnose-generate-refine pipeline: First, we diagnose cognitive blind spots of the retriever via
self-guided informative instance mining. Next, we generate corrective instructions and triplets by
prompting the foundation MLLM and conduct quality control with VQA-based consistency filtering.
Finally, we refine the retriever through continual training on these triplets with a grouped
contrastive scheme, thereby internalizing fine-grained visual-semantic distinctions and realigning
the discriminative embedding space of retriever with intrinsic compositional reasoning within the
MLLM. Extensive experiments on CIRR and FashionIQ show that ReCALL consistently recalibrates
degraded capabilities and achieves state-of-the-art performance. Code is available at
https://github.com/RemRico/Recall.

