---
doc_type: short
full_text: sources/1013 - MR-RAG - Multimodal Relevance-Aware Retrieval-Augmented Generation for Medical Visual Question Answering.md
---

# 1013. MR-RAG: Multimodal Relevance-Aware Retrieval-Augmented Generation for Medical Visual Question Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** MR-RAG: Multimodal Relevance-Aware Retrieval-Augmented Generation for Medical Visual Question Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_MR-RAG_Multimodal_Relevance-Aware_Retrieval-Augmented_Generation_for_Medical_Visual_Question_Answering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MR-RAG_Multimodal_Relevance-Aware_Retrieval-Augmented_Generation_for_Medical_Visual_Question_Answering_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision Language Models (LVLMs) with retrieval-augmented generation (RAG) are emerging as a
main paradigm for processing vision-language medical tasks due to their promising achievements.
However, existing approaches exhibit two significant limitations in both retrieval and generation
stage: First, during the retrieval stage, most methods typically rely on a single similarity signal
to estimate document relevance, ignoring the rich information available in multimodal data, which
may fail to accurately retrieve matching content. Second, in the generation stage, retrieved
documents are integrated directly and uniformly into the input for LVLMs, without taking into
account their varying relevance to the question, which may result in the dilution of crucial
information and exacerbate the negative impact of irrelevant content. To address these limitations,
we propose MR-RAG, a dual-stage RAG enhancement framework by considering multimodal relevance in
both retrieval and generation phases. Specifically, a Multimodal Cooperative Retrieval (MCR) module
leverages intra- and cross-modal signals for precise document alignment. Subsequently, an
Importance-Aware Information Flow Augmentation (IFA) mechanism adjusts attention paths based on
fused relevance to refine answer generation. By bridging retrieval and generation via multimodal
signals, MR-RAG significantly improves factual accuracy. Experiments on three medical datasets show
our method outperforms state-of-the-art baselines, achieving up to a 6.4% accuracy gain.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/1013 - MR-RAG - Multimodal Relevance-Aware Retrieval-Augmented Generation for Medical Visual Question Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Xuze, Wang, Haozhao, Huang, Zhenyu, Wang, Zhongxu, Zhang, Jinghua, Li, Ruixuan

