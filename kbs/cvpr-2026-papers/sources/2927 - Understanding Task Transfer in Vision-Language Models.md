---
doc_type: source
venue: CVPR 2026
paper_index: 2927
---

# 2927. Understanding Task Transfer in Vision-Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sachdeva_Understanding_Task_Transfer_in_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sachdeva_Understanding_Task_Transfer_in_Vision-Language_Models_CVPR_2026_paper.pdf
- Authors: Sachdeva, Bhuvan, Uppal, Karan, Java, Abhinav, Balasubramanian, Vineeth N.
- Local PDF: not downloaded

## Linked summary

- [[summaries/2927 - Understanding Task Transfer in Vision-Language Models]]

## Concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Vision-Language Models (VLMs) perform well on multimodal benchmarks but lag behind humans and
specialized models on visual perception tasks like depth estimation or object counting. Finetuning
on one task can unpredictably affect performance on others, making task-specific finetuning
challenging. In this paper, we address this challenge through a systematic study of task
transferability. We examine how finetuning a VLM on one perception task affects its zero-shot
performance on others. We introduce Perfection Gap Factor (PGF), a normalized metric that measures
change in performance as a result of task transfer. We utilize PGF to compute Task Transferability,
which captures both the breadth and the magnitude of transfer induced by a source task. Using three
open-weight VLMs evaluated across 13 perception tasks, we construct a task transfer graph that
reveals previously unobserved relationships among perception tasks. Our analysis uncovers patterns
of positive and negative transfer, identifies groups of tasks that mutually influence each other,
organizes tasks into personas based on their transfer behavior and demonstrates how PGF can guide
data selection for more efficient training. These findings highlight both opportunities for positive
transfer and risks of negative interference, offering actionable guidance for advancing VLMs.

