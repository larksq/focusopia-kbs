---
doc_type: short
full_text: sources/0787 - Thinking with Drafts - Speculative Temporal Reasoning for Efficient Long Video Understanding.md
---

# 0787. Thinking with Drafts: Speculative Temporal Reasoning for Efficient Long Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Thinking with Drafts: Speculative Temporal Reasoning for Efficient Long Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_Thinking_with_Drafts_Speculative_Temporal_Reasoning_for_Efficient_Long_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_Thinking_with_Drafts_Speculative_Temporal_Reasoning_for_Efficient_Long_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Long video understanding is essential for human-like intelligence, enabling coherent perception and
reasoning over extended temporal contexts. While the emerging thinking-with-frames paradigm--which
alternates between global temporal reasoning and local frame examination--has advanced the reasoning
capabilities of video multi-modal large language models (MLLMs), it suffers from a significant
efficiency bottleneck due to the progressively growing and redundant multi-modal context. To address
this, we propose SpecTemp, a reinforcement learning-based Speculative Temporal reasoning framework
that decouples temporal perception from reasoning via a cooperative dual-model design. In SpecTemp,
a lightweight draft MLLM rapidly explores and proposes salient frames from densely sampled temporal
regions, while a powerful target MLLM focuses on temporal reasoning and verifies the draft's
proposals, iteratively refining its attention until convergence. This design mirrors the
collaborative pathways of the human brain, balancing efficiency with accuracy. To support training,
we construct the SpecTemp-80K dataset, featuring synchronized dual-level annotations for coarse
evidence spans and fine-grained frame-level evidence. Experiments across multiple video
understanding benchmarks demonstrate that SpecTemp not only maintains competitive accuracy but also
significantly accelerates inference compared with existing thinking-with-frames methods.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Source note

- [[sources/0787 - Thinking with Drafts - Speculative Temporal Reasoning for Efficient Long Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Pengfei, Cao, Meng, Wang, Yingyao, Wang, Yi, Dong, Jiahua, Song, Jun, Cheng, Yu, Zheng, Bo, Liang, Xiaodan

