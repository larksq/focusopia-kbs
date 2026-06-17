---
doc_type: short
full_text: sources/3346 - MRD - Multi-resolution Retrieval-Detection Fusion for High-Resolution Image Understanding.md
---

# 3346. MRD: Multi-resolution Retrieval-Detection Fusion for High-Resolution Image Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** MRD: Multi-resolution Retrieval-Detection Fusion for High-Resolution Image Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_MRD_Multi-resolution_Retrieval-Detection_Fusion_for_High-Resolution_Image_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_MRD_Multi-resolution_Retrieval-Detection_Fusion_for_High-Resolution_Image_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding high-resolution (HR) images remains a critical challenge for multimodal large language
models (MLLMs). Recent approaches leverage vision-based retrieval-augmented generation (RAG) to
retrieve query-relevant crops from HR images, improving understanding capacity of MLLMs. However,
this paradigm often leads to object fragmentation, resulting in semantic bias and incomplete
retrieval, while also introducing false positives from irrelevant background patches. To address
these issues, we propose Multi-resolution Retrieval-Detection (MRD), a training-free framework that
enhances HR image understanding from both local and global perspectives. Locally, MRD enforces
cross-scale semantic consistency via multi-resolution semantic fusion to mitigate single-resolution
bias and alleviate object fragmentation. Globally, it integrates open-vocabulary object detection
(OVD) as localization priors within a unified framework. Extensive experiments across multiple MLLMs
on HR image benchmarks demonstrate that MRD achieves state-of-the-art (SOTA) performance on both
single-object and multi-object understanding tasks. Code will be available at:
https://github.com/yf0412/MRD.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/3346 - MRD - Multi-resolution Retrieval-Detection Fusion for High-Resolution Image Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Fan, Dong, Xingping, Yu, Xin, Luo, Wenhan, Liu, Wei, Zhang, Kaihao

