---
doc_type: source
venue: CVPR 2026
paper_index: 3265
---

# 3265. SVAgent: Storyline-guided Long Video Understanding via Cross-Modal Multi-Agent Collaboration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_SVAgent_Storyline-guided_Long_Video_Understanding_via_Cross-Modal_Multi-Agent_Collaboration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_SVAgent_Storyline-guided_Long_Video_Understanding_via_Cross-Modal_Multi-Agent_Collaboration_CVPR_2026_paper.pdf
- Authors: Yang, Zhongyu, Yang, Zuhao, Zhan, Shuo, Yue, Tan, Pang, Wei, Yuan, Yingfang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3265 - SVAgent - Storyline-guided Long Video Understanding via Cross-Modal Multi-Agent Collaboration]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

Video question answering (VideoQA) is a challenging task that requires integrating spatial,
temporal, and semantic information to capture the complex dynamics of video sequences. Although
recent advances have introduced various approaches for video understanding, most existing methods
still rely on locating relevant frames to answer questions rather than reasoning through the
evolving storyline as humans do. Humans naturally interpret videos through coherent storylines, an
ability that is crucial for making robust and contextually grounded predictions. To address this
gap, we propose SVAgent, a storyline-guided cross-modal multi-agent framework for VideoQA. The
storyline agent progressively constructs a narrative representation based on frames suggested by a
refinement suggestion agent that analyzes historical failures. In addition, cross-modal decision
agents independently predict answers from visual and textual modalities under the guidance of the
evolving storyline. Their outputs are then evaluated by a meta-agent to align cross-modal
predictions and enhance reasoning robustness and answer consistency. Experimental results
demonstrate that SVAgent achieves superior performance and interpretability by emulating human-like
storyline reasoning in video understanding.

