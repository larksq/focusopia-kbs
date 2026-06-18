# THEMIS: Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: THEMIS: Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics
- OpenReview: https://openreview.net/forum?id=y3UkklvoW9
- PDF URL: https://openreview.net/pdf/e4a6d76ca82bf706797f818c6d30ed976276a89d.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0024__y3UkklvoW9__themis-towards-holistic-evaluation-of-mllms-for-scientific-paper-fraud-forensics.pdf
- Local PDF status: existing (33156847 bytes)
- Venue: ICLR 2026 Poster
- Primary area: datasets and benchmarks
- Authors: Tzu-Yen Ma, Bo Zhang, Zichen Tang, Junpeng Ding, Haolin Tian, Yuanze Li, Zhuodi Hao, Zixin Ding, Zirui Wang, Xinyu Yu, Shiyao Peng, Yizhuo Zhao, Ruomeng Jiang, Yiling Huang, Peizhi Zhao, Jiayuan Chen, Weisheng Tan, Haocheng Gao, Yang Liu, Jiacheng Liu, Zhongjun Yang, Jiayu Huang, Haihong E
- Keywords: Multimodal Large Language Model, Vision Fraud Reasoning, Scientific Paper Fraud Detection, Benchmark

## TLDR
We present THEMIS, a holistic multi-task benchmark of over 4000 questions derived from authentic retracted-paper cases and realistically simulated synthetic data, to systematically evaluate the fine-grained visual fraud reasoning abilities of MLLMs.

## Abstract
We present **THEMIS**, a novel multi-task benchmark designed to comprehensively evaluate multimodal large language models (MLLMs) on visual fraud reasoning within real-world academic scenarios. Compared to existing benchmarks, THEMIS introduces three major advances. (1) **Real-World Scenarios and Complexity**: Our benchmark comprises over 4,000 questions spanning seven scenarios, derived from authentic retracted-paper cases and carefully curated multimodal synthetic data. With 60.47\% complex-texture images, THEMIS bridges the critical gap between existing benchmarks and the complexity of real-world academic fraud. (2) **Fraud-Type Diversity and Granularity**: THEMIS systematically covers five challenging fraud types and introduces 16 fine-grained manipulation operations. On average, each sample undergoes multiple stacked manipulation operations, with the diversity and difficulty of these manipulations demanding a high level of visual fraud reasoning from the models. (3) **Multi-Dimensional Capability Evaluation**: We establish a mapping from fraud types to five core visual fraud reasoning capabilities, thereby enabling an evaluation that reveals the distinct strengths and specific weaknesses of different models across these core capabilities. Experiments on 16 leading MLLMs show that even the best-performing model, GPT-5, achieves an overall performance of only 56.15\%, demonstrating that our benchmark presents a stringent test. We expect THEMIS to advance the development of MLLMs for complex, real-world fraud reasoning tasks.
