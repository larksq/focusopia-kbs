---
doc_type: short
full_text: sources/1140 - Seeing Farther and Smarter - Value-Guided Multi-Path Reflection for VLM Policy Optimization.md
---

# 1140. Seeing Farther and Smarter: Value-Guided Multi-Path Reflection for VLM Policy Optimization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Seeing Farther and Smarter: Value-Guided Multi-Path Reflection for VLM Policy Optimization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.19372v1
- PDF: https://arxiv.org/pdf/2602.19372v1

## Abstract-backed summary

Solving complex, long-horizon robotic manipulation tasks requires a deep understanding of physical
interactions, reasoning about their long-term consequences, and precise high-level planning.
Vision-Language Models (VLMs) offer a general perceive-reason-act framework for this goal. However,
previous approaches using reflective planning to guide VLMs in correcting actions encounter
significant limitations. These methods rely on inefficient and often inaccurate implicit learning of
state-values from noisy foresight predictions, evaluate only a single greedy future, and suffer from
substantial inference latency. To address these limitations, we propose a novel test-time
computation framework that decouples state evaluation from action generation. This provides a more
direct and fine-grained supervisory signal for robust decision-making. Our method explicitly models
the advantage of an action plan, quantified by its reduction in distance to the goal, and uses a
scalable critic to estimate. To address the stochastic nature of single-trajectory evaluation, we
employ beam search to explore multiple future paths and aggregate them during decoding to model
their expected long-term returns, leading to more robust action generation. Additionally, we
introduce a lightweight, confidence-based trigger that allows for early exit when direct predictions
are reliable, invoking reflection only when necessary. Extensive experiments on diverse, unseen
multi-stage robotic manipulation tasks demonstrate a 24.6% improvement in success rate over
state-of-the-art baselines, while significantly reducing inference time by 56.5%.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/high-level|High Level]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/1140 - Seeing Farther and Smarter - Value-Guided Multi-Path Reflection for VLM Policy Optimization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yanting Yang, Shenyuan Gao, Qingwen Bu, Li Chen, Dimitris N. Metaxas

