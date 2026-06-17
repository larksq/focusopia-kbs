---
doc_type: short
full_text: sources/2684 - ReCALL - Recalibrating Capability Degradation for MLLM-based Composed Image Retrieval.md
---

# 2684. ReCALL: Recalibrating Capability Degradation for MLLM-based Composed Image Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReCALL: Recalibrating Capability Degradation for MLLM-based Composed Image Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_ReCALL_Recalibrating_Capability_Degradation_for_MLLM-based_Composed_Image_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_ReCALL_Recalibrating_Capability_Degradation_for_MLLM-based_Composed_Image_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2684 - ReCALL - Recalibrating Capability Degradation for MLLM-based Composed Image Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Tianyu, He, ChenWei, Hao, Xiangzhao, Wang, Tianyue, Guo, Jiarui, Guo, Haiyun, Qu, Leigang, Wang, Jinqiao, Chua, Tat-Seng

