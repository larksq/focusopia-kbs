---
doc_type: source
venue: CVPR 2026
paper_index: 3167
---

# 3167. MICON-Bench: Benchmarking and Enhancing Multi-Image Context Image Generation in Unified Multimodal Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_MICON-Bench_Benchmarking_and_Enhancing_Multi-Image_Context_Image_Generation_in_Unified_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_MICON-Bench_Benchmarking_and_Enhancing_Multi-Image_Context_Image_Generation_in_Unified_CVPR_2026_paper.pdf
- Authors: Wu, Mingrui, Liu, Hang, Ji, Jiayi, Sun, Xiaoshuai, Ji, Rongrong
- Local PDF: not downloaded

## Linked summary

- [[summaries/3167 - MICON-Bench - Benchmarking and Enhancing Multi-Image Context Image Generation in Unified Multimodal Models]]

## Concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recent advancements in Unified Multimodal Models (UMMs) have enabled remarkable image understanding
and generation capabilities. However, while models like Gemini-2.5-Flash-Image show emerging
abilities to reason over multiple related images, existing benchmarks rarely address the challenges
of multi-image context generation, focusing mainly on text-to-image or single-image editing tasks.
In this work, we introduce MICON-Bench, a comprehensive benchmark covering six tasks that evaluate
cross-image composition, contextual reasoning, and identity preservation. We further propose an
MLLM-driven Evaluation-by-Checkpoint framework for automatic verification of semantic and visual
consistency, where multimodal large language model (MLLM) serves as a verifier. Additionally, we
present Dynamic Attention Rebalancing (DAR), a training-free, plug-and-play mechanism that
dynamically adjusts attention during inference to enhance coherence and reduce hallucinations.
Extensive experiments on various state-of-the-art open-source models demonstrate both the rigor of
MICON-Bench in exposing multi-image reasoning challenges and the efficacy of DAR in improving
generation quality and cross-image coherence.

