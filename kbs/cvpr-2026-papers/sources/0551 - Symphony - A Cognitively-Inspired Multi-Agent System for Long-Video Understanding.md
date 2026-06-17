---
doc_type: source
venue: CVPR 2026
paper_index: 551
---

# 0551. Symphony: A Cognitively-Inspired Multi-Agent System for Long-Video Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_Symphony_A_Cognitively-Inspired_Multi-Agent_System_for_Long-Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_Symphony_A_Cognitively-Inspired_Multi-Agent_System_for_Long-Video_Understanding_CVPR_2026_paper.pdf
- Authors: Yan, Haiyang, Zhou, Hongyun, Xu, Peng, Feng, Xiaoxue, Liu, Mengyi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0551 - Symphony - A Cognitively-Inspired Multi-Agent System for Long-Video Understanding]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

Despite rapid developments and widespread applications of MLLM agents, they still struggle with
long-form video understanding (LVU) tasks, which are characterized by high information density and
extended temporal spans. Recent research on LVU agents demonstrates that simple task decomposition
and collaboration mechanisms are insufficient for long-chain reasoning tasks. Moreover, directly
reducing the time context through embedding-based retrieval may lose key information of complex
problems. In this paper, we propose Symphony, a multi-agent system, to alleviate these limitations.
By emulating human cognition patterns, Symphony decomposes LVU into fine-grained subtasks and
incorporates a deep reasoning collaboration mechanism enhanced by reflection, effectively improving
the reasoning capability. Additionally, Symphony provides a VLM-based grounding approach to analyze
LVU tasks and assess the relevance of video segments, which significantly enhances the ability to
locate complex problems with implicit intentions and large temporal spans. Experimental results show
that Symphony achieves state-of-the-art performance on LVBench, LongVideoBench, VideoMME, and MLVU,
with a 5.0% improvement over the prior state-of-the-art method on LVBench. Code is available at
https://github.com/Haiyang0226/Symphony.

