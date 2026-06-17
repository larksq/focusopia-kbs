---
doc_type: source
venue: CVPR 2026
paper_index: 1109
---

# 1109. REVISOR: Beyond Textual Reflection, Towards Multimodal Introspective Reasoning in Long-Form Video Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_REVISOR_Beyond_Textual_Reflection_Towards_Multimodal_Introspective_Reasoning_in_Long-Form_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_REVISOR_Beyond_Textual_Reflection_Towards_Multimodal_Introspective_Reasoning_in_Long-Form_CVPR_2026_paper.pdf
- Authors: Li, Jiaze, Yin, Hao, Tan, Wenhui, Chen, Jingyang, Xu, Boshen, Qu, Yuxun, Chen, Yijing, Ju, Jianzhong, Luo, Zhenbo, Luan, Jian
- Local PDF: not downloaded

## Linked summary

- [[summaries/1109 - REVISOR - Beyond Textual Reflection, Towards Multimodal Introspective Reasoning in Long-Form Video Understanding]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

Self-reflection mechanisms that rely on purely text-based rethinking processes perform well in most
multimodal tasks. However, when directly applied to long-form video understanding scenarios, they
exhibit clear limitations. The fundamental reasons for this lie in two points: (1) long-form video
understanding involves richer and more dynamic visual input, meaning rethinking only the text
information is insufficient and necessitates a further rethinking process specifically targeting
visual information; (2) purely text-based reflection mechanisms lack cross-modal interaction
capabilities, preventing them from fully integrating visual information during reflection. Motivated
by these insights, we propose REVISOR (REflective VIsual Segment Oriented Reasoning), a novel
framework for tool-augmented multimodal reflection. REVISOR enables MLLMs to collaboratively
construct introspective reflection processes across textual and visual modalities, significantly
enhancing their reasoning capability for long-form video understanding. To ensure that REVISOR can
learn to accurately review video segments highly relevant to the question during reinforcement
learning, we designed the Dual Attribution Decoupled Reward (DADR) mechanism. Integrated into the
GRPO training strategy, this mechanism enforces causal alignment between the model's reasoning and
the selected video evidence. Notably, the REVISOR framework significantly enhances long-form video
understanding capability of MLLMs without requiring supplementary supervised fine-tuning or external
models, achieving impressive results on four benchmarks including VideoMME, LongVideoBench, MLVU,
and LVBench.

