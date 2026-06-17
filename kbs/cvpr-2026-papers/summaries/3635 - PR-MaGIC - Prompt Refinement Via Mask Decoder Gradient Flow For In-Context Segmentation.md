---
doc_type: short
full_text: sources/3635 - PR-MaGIC - Prompt Refinement Via Mask Decoder Gradient Flow For In-Context Segmentation.md
---

# 3635. PR-MaGIC: Prompt Refinement Via Mask Decoder Gradient Flow For In-Context Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PR-MaGIC: Prompt Refinement Via Mask Decoder Gradient Flow For In-Context Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_PR-MaGIC_Prompt_Refinement_Via_Mask_Decoder_Gradient_Flow_For_In-Context_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_PR-MaGIC_Prompt_Refinement_Via_Mask_Decoder_Gradient_Flow_For_In-Context_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual Foundation Models (VFMs) such as the Segment Anything Model (SAM) have significantly advanced
broad use of image segmentation. However, SAM and its variants necessitate substantial manual effort
for prompt generation and additional training for specific applications. Recent approaches address
these limitations by integrating SAM into in-context (one/few shot) segmentation, enabling
auto-prompting through semantic alignment between query and support images. Despite these efforts,
they still generate sub-optimal prompts that degrade segmentation quality due to visual
inconsistencies between support and query images. To tackle this limitation, we introduce PR-MaGIC
(Prompt Refinement via Mask Decoder Gradient Flow for In-Context Segmentation), a training-free
test-time framework that refines prompts via gradient flow derived from SAM's mask decoder. PR-MaGIC
seamlessly integrates into in-context segmentation frameworks, being theoretically grounded yet
practically stabilized through a simple top-1 selection strategy that ensures robust performance
across samples. Extensive evaluations demonstrate that PR-MaGIC consistently improves segmentation
quality across various benchmarks, effectively mitigating inadequate prompts without requiring
additional training or architectural modifications.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3635 - PR-MaGIC - Prompt Refinement Via Mask Decoder Gradient Flow For In-Context Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Minjae, Hur, Sungwoo, Hwang, Soojin, Kim, Won Hwa

