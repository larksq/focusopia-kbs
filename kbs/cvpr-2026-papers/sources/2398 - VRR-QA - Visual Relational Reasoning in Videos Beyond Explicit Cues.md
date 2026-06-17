---
doc_type: source
venue: CVPR 2026
paper_index: 2398
---

# 2398. VRR-QA: Visual Relational Reasoning in Videos Beyond Explicit Cues

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Swetha_VRR-QA_Visual_Relational_Reasoning_in_Videos_Beyond_Explicit_Cues_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Swetha_VRR-QA_Visual_Relational_Reasoning_in_Videos_Beyond_Explicit_Cues_CVPR_2026_paper.pdf
- Authors: Swetha, Sirnam, Gupta, Rohit, Kulkarni, Parth Parag, Shatwell, David G, A Chan Santiago, Jeffrey, Siddiqui, Nyle, Fioresi, Joseph, Shah, Mubarak
- Local PDF: not downloaded

## Linked summary

- [[summaries/2398 - VRR-QA - Visual Relational Reasoning in Videos Beyond Explicit Cues]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Video Question Answering (VideoQA) has made significant strides by leveraging multimodal learning to
align visual and textual modalities. However, current benchmarks overwhelmingly focus on questions
answerable through explicit visual content - actions, objects, and events - directly observable
within individual frames or short clips. To truly understand videos as humans do, models must go
beyond what is directly shown, inferring hidden relationships and contextual cues that are only
implied across frames. Current benchmarks fail to capture this essential aspect of video
understanding. To address this gap, we introduce VRR-QA, a benchmark for Visual Relational Reasoning
Beyond Explicit Cues. We curate our benchmark from creative and cinematic videos such as movies,
that deliberately employ storytelling techniques which omit direct depictions of certain events or
relations, requiring viewers to infer them. VRR-QA comprises 1K meticulously expert-annotated QA
pairs drawn from 1K creative video clips covering 15 genres across 7 decades of content, from both
live-action and animated titles. Our extensive evaluations on 14 leading VideoQA models reveals
consistent and significant performance degradation, underscoring their reliance on surface-level
visual cues and highlighting the difficulty of implicit reasoning. Even the best model substantially
underperforms human baselines with only 64% accuracy. Performance variations across models further
illustrate the complexity and diversity of the challenges presented by VRR-QA. By releasing both
dataset and data collection framework, VRR-QA establishes a rigorous, diverse, and reproducible
testbed for advancing VideoQA.

