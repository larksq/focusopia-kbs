---
doc_type: source
venue: ICRA 2026
paper_index: 751
---

# 0751. Fast-SmartWay: Panoramic-Free End-To-End Zero-Shot Vision-And-Language Navigation

## Provenance

- arXiv: http://arxiv.org/abs/2511.00933v1
- PDF: https://arxiv.org/pdf/2511.00933v1
- Authors: Xiangyu Shi, Zerui Li, Yanyuan Qiao, Qi Wu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0751 - Fast-SmartWay - Panoramic-Free End-To-End Zero-Shot Vision-And-Language Navigation]]

## Concepts

- [[concepts/end-end|End End]]
- [[concepts/language-instructions|Language Instructions]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

Recent advances in Vision-and-Language Navigation in Continuous Environments (VLN-CE) have leveraged
multimodal large language models (MLLMs) to achieve zero-shot navigation. However, existing methods
often rely on panoramic observations and two-stage pipelines involving waypoint predictors, which
introduce significant latency and limit real-world applicability. In this work, we propose
Fast-SmartWay, an end-to-end zero-shot VLN-CE framework that eliminates the need for panoramic views
and waypoint predictors. Our approach uses only three frontal RGB-D images combined with natural
language instructions, enabling MLLMs to directly predict actions. To enhance decision robustness,
we introduce an Uncertainty-Aware Reasoning module that integrates (i) a Disambiguation Module for
avoiding local optima, and (ii) a Future-Past Bidirectional Reasoning mechanism for globally
coherent planning. Experiments on both simulated and real-robot environments demonstrate that our
method significantly reduces per-step latency while achieving competitive or superior performance
compared to panoramic-view baselines. These results demonstrate the practicality and effectiveness
of Fast-SmartWay for real-world zero-shot embodied navigation.

