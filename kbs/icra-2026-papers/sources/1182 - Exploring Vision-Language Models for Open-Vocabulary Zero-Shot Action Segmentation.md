---
doc_type: source
venue: ICRA 2026
paper_index: 1182
---

# 1182. Exploring Vision-Language Models for Open-Vocabulary Zero-Shot Action Segmentation

## Provenance

- arXiv: http://arxiv.org/abs/2602.21406v1
- PDF: https://arxiv.org/pdf/2602.21406v1
- Authors: Asim Unmesh, Kaki Ramesh, Mayank Patel, Rahul Jain, Karthik Ramani
- Local PDF: not downloaded

## Linked summary

- [[summaries/1182 - Exploring Vision-Language Models for Open-Vocabulary Zero-Shot Action Segmentation]]

## Concepts

- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/open-vocabulary|Open Vocabulary]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

Temporal Action Segmentation (TAS) requires dividing videos into action segments, yet the vast space
of activities and alternative breakdowns makes collecting comprehensive datasets infeasible.
Existing methods remain limited to closed vocabularies and fixed label sets. In this work, we
explore the largely unexplored problem of Open-Vocabulary Zero-Shot Temporal Action Segmentation
(OVTAS) by leveraging the strong zero-shot capabilities of Vision-Language Models (VLMs). We
introduce a training-free pipeline that follows a segmentation-by-classification design:
Frame-Action Embedding Similarity (FAES) matches video frames to candidate action labels, and
Similarity-Matrix Temporal Segmentation (SMTS) enforces temporal consistency. Beyond proposing
OVTAS, we present a systematic study across 14 diverse VLMs, providing the first broad analysis of
their suitability for open-vocabulary action segmentation. Experiments on standard benchmarks show
that OVTAS achieves strong results without task-specific supervision, underscoring the potential of
VLMs for structured temporal understanding.

