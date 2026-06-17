---
doc_type: source
venue: CVPR 2026
paper_index: 2292
---

# 2292. VideoARM: Agentic Reasoning over Hierarchical Memory for Long-Form Video Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_VideoARM_Agentic_Reasoning_over_Hierarchical_Memory_for_Long-Form_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_VideoARM_Agentic_Reasoning_over_Hierarchical_Memory_for_Long-Form_Video_Understanding_CVPR_2026_paper.pdf
- Authors: Yin, Yufei, Meng, Qianke, Chen, Minghao, Ding, Jiajun, Shao, Zhenwei, Yu, Zhou
- Local PDF: not downloaded

## Linked summary

- [[summaries/2292 - VideoARM - Agentic Reasoning over Hierarchical Memory for Long-Form Video Understanding]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

Long-form video understanding remains challenging due to the extended temporal structure and dense
multimodal cues. Despite recent progress, many existing approaches still rely on hand-crafted
reasoning pipelines or employ token-consuming video preprocessing to guide MLLMs in autonomous
reasoning. To overcome these limitations, we introduce VideoARM, an agentic
reasoning-over-hierarchical-memory paradigm for long-form video understanding. Instead of static,
exhaustive preprocessing, VideoARM performs adaptive, on-the-fly agentic reasoning and memory
construction. Specifically, VideoARM performs an adaptive and continuous loop of observing,
thinking, acting, and memorizing, where a controller autonomously invokes tools to interpret the
video in a coarse-to-fine manner, thereby substantially reducing token consumption. In parallel, a
hierarchical multimodal memory continuously captures and updates multi-level clues throughout the
operation of the agent, providing precise contextual information to support the controller in
decision-making. Experiments on prevalent benchmarks demonstrate that VideoARM outperforms the
state-of-the-art method, DVD, while significantly reducing token consumption for long-form videos.

