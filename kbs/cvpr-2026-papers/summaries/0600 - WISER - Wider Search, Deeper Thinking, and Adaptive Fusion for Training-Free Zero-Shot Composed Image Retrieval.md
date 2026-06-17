---
doc_type: short
full_text: sources/0600 - WISER - Wider Search, Deeper Thinking, and Adaptive Fusion for Training-Free Zero-Shot Composed Image Retrieval.md
---

# 0600. WISER: Wider Search, Deeper Thinking, and Adaptive Fusion for Training-Free Zero-Shot Composed Image Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** WISER: Wider Search, Deeper Thinking, and Adaptive Fusion for Training-Free Zero-Shot Composed Image Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_WISER_Wider_Search_Deeper_Thinking_and_Adaptive_Fusion_for_Training-Free_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_WISER_Wider_Search_Deeper_Thinking_and_Adaptive_Fusion_for_Training-Free_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-Shot Composed Image Retrieval (ZS-CIR) aims to retrieve target images given a multimodal query
(comprising a reference image and a modification text), without training on annotated triplets.
Existing methods typically convert the multimodal query into a single modality--either as an edited
caption for Text-to-Image retrieval (T2I) or as an edited image for Image-to-Image retrieval (I2I).
However, T2I often loses fine-grained visual details, while I2I struggles with complex semantic
modifications. To effectively leverage their complementary strengths under diverse query intents, we
propose WISER, a training-free framework that unifies T2I and I2I via a "retrieve-verify-refine"
pipeline, explicitly modeling intent awareness and uncertainty awareness. Specifically, WISER first
performs Wider Search by generating both edited captions and images for parallel retrieval to
broaden the candidate pool. Then, it conducts Adaptive Fusion with a verifier to assess retrieval
confidence, triggering refinement for uncertain retrievals, and dynamically fusing the dual-path for
reliable ones. For uncertain retrievals, WISER generates refinement suggestions through structured
self-reflection to guide the next retrieval round toward Deeper Thinking. Extensive experiments show
the superior performance of WISER across multiple benchmarks, achieving relative improvements of 45%
on CIRCO (mAP@5) and 57% on CIRR (Recall@1) over existing training-free methods. Code is released at
https://github.com/Physicsmile/WISER.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0600 - WISER - Wider Search, Deeper Thinking, and Adaptive Fusion for Training-Free Zero-Shot Composed Image Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Tianyue, Qu, Leigang, Yang, Tianyu, Hao, Xiangzhao, Xu, Yifan, Guo, Haiyun, Wang, Jinqiao

