---
doc_type: source
venue: CVPR 2026
paper_index: 4023
---

# 4023. Think, Then Verify: A Hypothesis-Verification Multi-Agent Framework for Long Video Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Think_Then_Verify_A_Hypothesis-Verification_Multi-Agent_Framework_for_Long_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Think_Then_Verify_A_Hypothesis-Verification_Multi-Agent_Framework_for_Long_Video_CVPR_2026_paper.pdf
- Authors: Wang, Zheng, Chen, Haoran, Qin, Haoxuan, Wei, Zhipeng, Qian, Tianwen, Bai, Cong
- Local PDF: not downloaded

## Linked summary

- [[summaries/4023 - Think, Then Verify - A Hypothesis-Verification Multi-Agent Framework for Long Video Understanding]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

Long video understanding is challenging due to dense visual redundancy, long-range temporal
dependencies, and the tendency of chain-of-thought and retrieval-based agents to accumulate semantic
drift and correlation-driven errors. We argue that long-video reasoning should begin not with
reactive retrieval, but with deliberate task formulation: the model must first articulate what must
be true in the video for each candidate answer to hold. This thinking-before-finding principle
motivates VideoHV-Agent, a framework that reformulates video question answering as a structured
hypothesis-verification process.Based on video summaries, a Thinker rewrites answer candidates into
testable hypotheses, a Judge derives a discriminative clue specifying what evidence must be checked,
a Verifier grounds and tests the clue using localized, fine-grained video content, and an Answer
agent integrates validated evidence to produce the final answer.Experiments on three long-video
understanding benchmarks show that VideoHV-Agent achieves state-of-the-art accuracy while providing
enhanced interpretability, improved logical soundness, and lower computational cost.

