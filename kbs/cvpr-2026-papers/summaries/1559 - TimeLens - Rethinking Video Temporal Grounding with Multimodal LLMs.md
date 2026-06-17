---
doc_type: short
full_text: sources/1559 - TimeLens - Rethinking Video Temporal Grounding with Multimodal LLMs.md
---

# 1559. TimeLens: Rethinking Video Temporal Grounding with Multimodal LLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** TimeLens: Rethinking Video Temporal Grounding with Multimodal LLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_TimeLens_Rethinking_Video_Temporal_Grounding_with_Multimodal_LLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_TimeLens_Rethinking_Video_Temporal_Grounding_with_Multimodal_LLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper does not introduce a novel method but instead establishes a straightforward, incremental,
yet essential baseline for video temporal grounding (VTG), a core capability in video understanding.
While multimodal large language models (MLLMs) excel at various video understanding tasks, the
recipes for optimizing them for VTG remain under-explored. In this paper, we present TimeLens, a
systematic investigation into building MLLMs with strong VTG ability, along two primary dimensions:
data quality and algorithmic design. We first expose critical quality issues in existing VTG
benchmarks and introduce TimeLens-Bench, comprising meticulously re-annotated versions of three
popular benchmarks with strict quality criteria. Our analysis reveals dramatic model re-rankings
compared to legacy benchmarks, confirming the unreliability of prior evaluation standards. We also
address noisy training data through an automated re-annotation pipeline, yielding TimeLens-100K, a
large-scale, high-quality training dataset. Building on our data foundation, we conduct in-depth
explorations of algorithmic design principles, yielding a series of meaningful insights and
effective yet efficient practices. These include interleaved textual encoding for time
representation, a thinking-free reinforcement learning with verifiable rewards (RLVR) approach as
the training paradigm, and carefully designed recipes for RLVR training. These efforts culminate in
TimeLens models, a family of MLLMs with state-of-the-art VTG performance among open-source models
and even surpass proprietary models such as GPT-5 and Gemini-2.5-Flash. All codes, data, and models
will be released to facilitate future research.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/1559 - TimeLens - Rethinking Video Temporal Grounding with Multimodal LLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Jun, Wang, Teng, Ge, Yuying, Ge, Yixiao, Li, Xinhao, Wang, Limin

