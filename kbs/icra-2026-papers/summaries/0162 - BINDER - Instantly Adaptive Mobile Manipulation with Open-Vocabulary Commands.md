---
doc_type: short
full_text: sources/0162 - BINDER - Instantly Adaptive Mobile Manipulation with Open-Vocabulary Commands.md
---

# 0162. BINDER: Instantly Adaptive Mobile Manipulation with Open-Vocabulary Commands

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** BINDER: Instantly Adaptive Mobile Manipulation with Open-Vocabulary Commands
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.22364v2
- PDF: https://arxiv.org/pdf/2511.22364v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/manipulation-requires|Manipulation Requires]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/mobile-robots|Mobile Robots]]
- [[concepts/open-vocabulary|Open Vocabulary]]

## Source note

- [[sources/0162 - BINDER - Instantly Adaptive Mobile Manipulation with Open-Vocabulary Commands]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Seongwon Cho, Daechul Ahn, Donghyun Shin, Hyeonbeom Choi, San Kim, Jonghyun Choi

