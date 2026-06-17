---
doc_type: source
venue: CVPR 2026
paper_index: 3945
---

# 3945. VideoSSR: Video Self-Supervised Reinforcement Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_VideoSSR_Video_Self-Supervised_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_VideoSSR_Video_Self-Supervised_Reinforcement_Learning_CVPR_2026_paper.pdf
- Authors: He, Zefeng, Qu, Xiaoye, Li, Yafu, Huang, Siyuan, Liu, Daizong, Cheng, Yu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3945 - VideoSSR - Video Self-Supervised Reinforcement Learning]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

Reinforcement Learning with Verifiable Reward (RLVR) has substantially advanced the video
understanding capabilities of Multimodal Large Language Models (MLLMs). However, the rapid progress
of MLLMs is outpacing the complexity of existing video datasets, while the manual annotation of new,
high-quality data remains prohibitively expensive.This work investigates a pivotal question: Can the
rich, intrinsic information within videos be harnessed to self-generate high-quality, verifiable
training data?To investigate this problem, we first introduce three self-supervised pretext tasks
for video understanding: Anomaly Grounding, Object Counting, and Temporal Jigsaw. To validate the
difficulty of these tasks, we construct the Video Intrinsic Understanding Benchmark (VIUBench),
revealing that current state-of-the-art MLLMs struggle significantly on these tasks. Building upon
these pretext tasks, we develop the VideoSSR-30K dataset and propose VideoSSR, a novel video
self-supervised reinforcement learning framework for RLVR. Extensive experiments across 17
benchmarks, spanning four major video domains (General Video QA, Long Video QA, Temporal Grounding,
and Complex Reasoning), demonstrate that our VideoSSR consistently enhances model performance,
yielding an average improvement of over 5%. These results establish VideoSSR as a potent
foundational framework for developing more advanced video understanding in MLLMs.

