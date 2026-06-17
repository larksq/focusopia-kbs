---
doc_type: source
venue: CVPR 2026
paper_index: 1224
---

# 1224. UnicEdit-10M: A Dataset and Benchmark Breaking the Scale-Quality Barrier via Unified Verification for Reasoning-Enriched Edits

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_UnicEdit-10M_A_Dataset_and_Benchmark_Breaking_the_Scale-Quality_Barrier_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_UnicEdit-10M_A_Dataset_and_Benchmark_Breaking_the_Scale-Quality_Barrier_via_CVPR_2026_paper.pdf
- Authors: Ye, Keming, Huang, Zhipeng, Fu, Canmiao, Liu, Qingyang, Cai, Jiani, Lv, Zheqi, Li, Chen, LYU, Jing, Zhao, Zhou, Zhang, Shengyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1224 - UnicEdit-10M - A Dataset and Benchmark Breaking the Scale-Quality Barrier via Unified Verification for Reasoning-Enriched Edits]]

## Concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

With the rapid advances of powerful multimodal models such as GPT-4o, Nano Banana, and Seedream 4.0
in Image Editing, the performance gap between closed-source and open-source models is widening,
primarily due to the scarcity of large-scale, high-quality training data and comprehensive
benchmarks capable of diagnosing model weaknesses across diverse editing behaviors. Existing data
construction methods face a scale-quality trade-off: human annotations are high-quality but not
scalable, while automated pipelines suffer from error propagation and noise. To address this, we
introduce a lightweight data pipeline that replaces multi-toolchains with an end-to-end model and a
unified post-verification stage. For scalable quality control, we train a 7B dual-task expert model,
Qwen-Verify, for efficient failure detection and instruction recaptioning. This pipeline yields
UnicEdit-10M, a 10M-scale dataset spanning diverse basic and complex editing tasks. We also propose
UnicBench, a general benchmark that extends beyond basic edits to explicitly assess spatial and
knowledge-driven reasoning. To enable fine-grained diagnosis, we introduce novel metrics, including
Non-edit Consistency and Reasoning Accuracy. Our analysis of mainstream models on UnicBench reveals
their limitations and provides clear directions for future research. The dataset, benchmark, and
code will be released.

