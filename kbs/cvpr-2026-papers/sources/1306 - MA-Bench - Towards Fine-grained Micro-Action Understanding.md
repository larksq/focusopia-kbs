---
doc_type: source
venue: CVPR 2026
paper_index: 1306
---

# 1306. MA-Bench: Towards Fine-grained Micro-Action Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_MA-Bench_Towards_Fine-grained_Micro-Action_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MA-Bench_Towards_Fine-grained_Micro-Action_Understanding_CVPR_2026_paper.pdf
- Authors: Li, Kun, Gu, Jihao, Wang, Fei, Wu, Zhiliang, Fan, Hehe, Guo, Dan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1306 - MA-Bench - Towards Fine-grained Micro-Action Understanding]]

## Concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

With the rapid development of Multimodal Large Language Models (MLLMs), their potential in
Micro-Action understanding, a vital role in human emotion analysis, remains unexplored due to the
absence of specialized benchmarks. To tackle this issue, we present MA-Bench, a benchmark comprising
1,000 videos and a three-tier evaluation architecture that progressively examines micro-action
perception, relational comprehension, and interpretive reasoning. MA-Bench contains 12,000
structured question-answer pairs, enabling systematic assessment of both recognition accuracy and
action interpretation. The results of 23 representative MLLMs reveal that there are significant
challenges in capturing motion granularity and fine-grained body-part dynamics. To address these
challenges, we further construct MA-Bench-Train, a large-scale training corpus with 20.5K videos
annotated with structured micro-action captions for fine-tuning MLLMs. The results of Qwen3-VL-8B
fine-tuned on MA-Bench-Train show clear performance improvements across micro-action reasoning and
explanation tasks. Our work aims to establish a foundation benchmark for advancing MLLMs in
understanding subtle micro-action and human-related behaviors. Project Page:
https://MA-Bench.github.io

