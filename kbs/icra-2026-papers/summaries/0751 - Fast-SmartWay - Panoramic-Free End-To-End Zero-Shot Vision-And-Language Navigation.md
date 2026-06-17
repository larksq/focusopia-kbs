---
doc_type: short
full_text: sources/0751 - Fast-SmartWay - Panoramic-Free End-To-End Zero-Shot Vision-And-Language Navigation.md
---

# 0751. Fast-SmartWay: Panoramic-Free End-To-End Zero-Shot Vision-And-Language Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Fast-SmartWay: Panoramic-Free End-To-End Zero-Shot Vision-And-Language Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.00933v1
- PDF: https://arxiv.org/pdf/2511.00933v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/end-end|End End]]
- [[concepts/language-instructions|Language Instructions]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0751 - Fast-SmartWay - Panoramic-Free End-To-End Zero-Shot Vision-And-Language Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xiangyu Shi, Zerui Li, Yanyuan Qiao, Qi Wu

