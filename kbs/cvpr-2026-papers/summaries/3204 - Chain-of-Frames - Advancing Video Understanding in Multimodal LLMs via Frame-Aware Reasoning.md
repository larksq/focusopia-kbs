---
doc_type: short
full_text: sources/3204 - Chain-of-Frames - Advancing Video Understanding in Multimodal LLMs via Frame-Aware Reasoning.md
---

# 3204. Chain-of-Frames: Advancing Video Understanding in Multimodal LLMs via Frame-Aware Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Chain-of-Frames: Advancing Video Understanding in Multimodal LLMs via Frame-Aware Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ghazanfari_Chain-of-Frames_Advancing_Video_Understanding_in_Multimodal_LLMs_via_Frame-Aware_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ghazanfari_Chain-of-Frames_Advancing_Video_Understanding_in_Multimodal_LLMs_via_Frame-Aware_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent work has shown that eliciting Large Language Models (LLMs) to generate reasoning traces in
natural language before answering the user's request can significantly improve their performance
across tasks. This approach has been extended to multimodal LLMs, where the models can produce
chains-of-thoughts (CoT) about the content of input images and videos. For video inputs, prior works
use complex multi-step pipelines that extract and include relevant frames from videos in the CoT, or
produce simpler single-stage reasoning traces at the expense of poor temporal grounding. Here, we
propose the first video LLMs with single-stage reasoning that includes explicit references to
relevant frames, thereby reducing temporal inconsistencies in the reasoning process. Our approach is
simple, unified, and self-contained, employing a single-stage inference to handle complex video
understanding tasks without relying on auxiliary modules for frame selection or caption generation.
For this, we first create CoF-Data, a large dataset of diverse questions, answers, and corresponding
frame-grounded reasoning traces from both natural and synthetic videos, spanning various topics and
tasks. Our models, obtained by fine-tuning video LLMs on this chain-of-frames (CoF) data, generate
reasoning traces that accurately identify key frames to answer given questions. In turn, this
consistently improves performance across multiple video understanding benchmarks. Surprisingly, we
find that synthetic data alone, despite being out-of-distribution with respect to these real-world
benchmarks, provides a significant boost in model accuracy.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/3204 - Chain-of-Frames - Advancing Video Understanding in Multimodal LLMs via Frame-Aware Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ghazanfari, Sara, Croce, Francesco, Flammarion, Nicolas, Krishnamurthy, Prashanth, Khorrami, Farshad, Garg, Siddharth

