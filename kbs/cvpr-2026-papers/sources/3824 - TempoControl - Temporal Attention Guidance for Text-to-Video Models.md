---
doc_type: source
venue: CVPR 2026
paper_index: 3824
---

# 3824. TempoControl: Temporal Attention Guidance for Text-to-Video Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Schiber_TempoControl_Temporal_Attention_Guidance_for_Text-to-Video_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Schiber_TempoControl_Temporal_Attention_Guidance_for_Text-to-Video_Models_CVPR_2026_paper.pdf
- Authors: Schiber, Shira, Lindenbaum, Ofir, Schwartz, Idan
- Local PDF: not downloaded

## Linked summary

- [[summaries/3824 - TempoControl - Temporal Attention Guidance for Text-to-Video Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Recent advances in generative video models have enabled the creation of high-quality videos based on
natural language prompts. However, these models frequently lack fine-grained temporal control,
meaning they do not allow users to specify when particular visual elements should appear within a
generated sequence. In this work, we introduce TempoControl, a method that allows for temporal
alignment of visual concepts during inference, without requiring retraining or additional
supervision. TempoControl utilizes cross-attention maps, a key component of text-to-video diffusion
models, to guide the timing of concepts through a novel optimization approach. Our method steers
attention using three complementary principles: aligning its temporal pattern with a control signal
(correlation), adjusting its strength where visibility is required (magnitude), and preserving
semantic consistency (entropy). TempoControl provides precise temporal control while maintaining
high video quality and diversity. We demonstrate its effectiveness across various applications,
including temporal reordering of single and multiple objects, action timing, and audio-aligned video
generation.

