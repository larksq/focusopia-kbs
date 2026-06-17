---
doc_type: source
venue: ICRA 2026
paper_index: 162
---

# 0162. BINDER: Instantly Adaptive Mobile Manipulation with Open-Vocabulary Commands

## Provenance

- arXiv: http://arxiv.org/abs/2511.22364v2
- PDF: https://arxiv.org/pdf/2511.22364v2
- Authors: Seongwon Cho, Daechul Ahn, Donghyun Shin, Hyeonbeom Choi, San Kim, Jonghyun Choi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0162 - BINDER - Instantly Adaptive Mobile Manipulation with Open-Vocabulary Commands]]

## Concepts

- [[concepts/manipulation-requires|Manipulation Requires]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/mobile-robots|Mobile Robots]]
- [[concepts/open-vocabulary|Open Vocabulary]]

## Abstract

Open-vocabulary mobile manipulation (OVMM) requires robots to follow language instructions,
navigate, and manipulate while updating their world representation under dynamic environmental
changes. However, most prior approaches update their world representation only at discrete update
points such as navigation targets, waypoints, or the end of an action step, leaving robots blind
between updates and causing cascading failures: overlooked objects, late error detection, and
delayed replanning. To address this limitation, we propose BINDER (Bridging INstant and DEliberative
Reasoning), a dual process framework that decouples strategic planning from continuous environment
monitoring. Specifically, BINDER integrates a Deliberative Response Module (DRM, a multimodal LLM
for task planning) with an Instant Response Module (IRM, a VideoLLM for continuous monitoring). The
two modules play complementary roles: the DRM performs strategic planning with structured 3D scene
updates and guides what the IRM attends to, while the IRM analyzes video streams to update memory,
correct ongoing actions, and trigger replanning when necessary. Through this bidirectional
coordination, the modules address the trade off between maintaining awareness and avoiding costly
updates, enabling robust adaptation under dynamic conditions. Evaluated in three real world
environments with dynamic object placement, BINDER achieves substantially higher success and
efficiency than SoTA baselines, demonstrating its effectiveness for real world deployment.

