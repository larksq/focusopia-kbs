---
doc_type: short
full_text: sources/3902 - VideoChat-M1 - Collaborative Policy Planning for Video Understanding via Multi-Agent Reinforcement Learning.md
---

# 3902. VideoChat-M1: Collaborative Policy Planning for Video Understanding via Multi-Agent Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** VideoChat-M1: Collaborative Policy Planning for Video Understanding via Multi-Agent Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_VideoChat-M1_Collaborative_Policy_Planning_for_Video_Understanding_via_Multi-Agent_Reinforcement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_VideoChat-M1_Collaborative_Policy_Planning_for_Video_Understanding_via_Multi-Agent_Reinforcement_CVPR_2026_paper.pdf

## Abstract-backed summary

Most of the multi-agent video understanding frameworks adopt static and non-learnable tool
invocation mechanisms, which limit the discovery of diverse clues essential for robust perception
and reasoning regarding temporally or spatially complex videos. To address this challenge, we
propose a novel Multi-agent system for video understanding, namely VideoChat-M1. Instead of using a
single or fixed policy, we adopt a distinct Collaborative Policy Planning (CPP) paradigm with
multiple policy agents, which comprises three key processes. (1)Policy Generation: Each agent
generates its unique tool invocation policy tailored to the user's query. (2) Policy Execution: Each
agent sequentially invokes relevant tools to execute its policy and explore the video content. (3)
Policy Communication: During the intermediate stages of policy execution, agents interact with one
another to update their respective policies. Through this collaborative framework, all agents work
in tandem, dynamically refining their preferred policies based on contextual insights from peers.
Moreover, we equip our CPP paradigm with Multi-Agent Reinforcement Learning (MARL). Consequently,
policy agents can be jointly optimized to enhance the performance, guided by both the final answer
reward and intermediate collaborative process feedback. Extensive experiments demonstrate that
VideoChat-M1 achieves SOTA performance across eight benchmarks on four tasks. Notably, on
LongVideoBench, our method outperforms Gemini 2.5 pro by 3.6% and GPT-4o by 15.6%.

## Key concepts

- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/3902 - VideoChat-M1 - Collaborative Policy Planning for Video Understanding via Multi-Agent Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Boyu, Wang, Zikang, Yue, Zhengrong, Yan, Kainan, Yu, Chenyun, Huang, Yi, Liu, Zijun, Wen, Yafei, Chen, Xiaoxin, Liu, Yang, Li, Peng, Wang, Yali

