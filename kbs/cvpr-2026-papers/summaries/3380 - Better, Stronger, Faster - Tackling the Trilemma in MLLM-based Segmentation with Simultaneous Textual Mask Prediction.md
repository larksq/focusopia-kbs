---
doc_type: short
full_text: sources/3380 - Better, Stronger, Faster - Tackling the Trilemma in MLLM-based Segmentation with Simultaneous Textual Mask Prediction.md
---

# 3380. Better, Stronger, Faster: Tackling the Trilemma in MLLM-based Segmentation with Simultaneous Textual Mask Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Better, Stronger, Faster: Tackling the Trilemma in MLLM-based Segmentation with Simultaneous Textual Mask Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Better_Stronger_Faster_Tackling_the_Trilemma_in_MLLM-based_Segmentation_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Better_Stronger_Faster_Tackling_the_Trilemma_in_MLLM-based_Segmentation_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Integrating segmentation into Multimodal Large Language Models (MLLMs) presents a core trilemma:
simultaneously preserving dialogue ability, achieving high segmentation performance, and ensuring
fast inference. Prevailing paradigms are forced into a compromise. Embedding prediction methods
introduce a conflicting pixel-level objective that degrades the MLLM's general dialogue abilities.
The alternative, next-token prediction, reframes segmentation as an autoregressive task, which
preserves dialogue but forces a trade-off between poor segmentation performance with sparse outputs
or prohibitive inference speeds with rich ones. We resolve this trilemma with all-mask prediction, a
novel paradigm that decouples autoregressive dialogue generation from non-autoregressive mask
prediction. We present STAMP: Simultaneous Textual All-Mask Prediction, an MLLM that embodies this
paradigm. After generating a textual response, STAMP predicts an entire segmentation mask in a
single forward pass by treating it as a parallel "fill-in-the-blank" task over image patches. This
design maintains the MLLM's dialogue ability by avoiding conflicting objectives, enables high
segmentation performance by leveraging rich, bidirectional spatial context for all mask tokens, and
achieves exceptional speed. Extensive experiments show that STAMP significantly outperforms
state-of-the-art methods across multiple segmentation benchmarks, providing a solution that excels
in dialogue, segmentation, and speed without compromise.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3380 - Better, Stronger, Faster - Tackling the Trilemma in MLLM-based Segmentation with Simultaneous Textual Mask Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Jiazhen, Feng, Mingkuan, Chen, Long

