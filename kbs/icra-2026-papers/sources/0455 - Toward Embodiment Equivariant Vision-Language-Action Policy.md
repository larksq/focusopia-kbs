---
doc_type: source
venue: ICRA 2026
paper_index: 455
---

# 0455. Toward Embodiment Equivariant Vision-Language-Action Policy

## Provenance

- arXiv: http://arxiv.org/abs/2509.14630v1
- PDF: https://arxiv.org/pdf/2509.14630v1
- Authors: Anzhe Chen, Yifei Yang, Zhenjie Zhu, Kechun Xu, Zhongxiang Zhou, Rong Xiong, Yue Wang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0455 - Toward Embodiment Equivariant Vision-Language-Action Policy]]

## Concepts

- [[concepts/action-space|Action Space]]
- [[concepts/cross-embodiment|Cross Embodiment]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Abstract

Vision-language-action policies learn manipulation skills across tasks, environments and embodiments
through large-scale pre-training. However, their ability to generalize to novel robot configurations
remains limited. Most approaches emphasize model size, dataset scale and diversity while paying less
attention to the design of action spaces. This leads to the configuration generalization problem,
which requires costly adaptation. We address this challenge by formulating cross-embodiment
pre-training as designing policies equivariant to embodiment configuration transformations. Building
on this principle, we propose a framework that (i) establishes a embodiment equivariance theory for
action space and policy design, (ii) introduces an action decoder that enforces configuration
equivariance, and (iii) incorporates a geometry-aware network architecture to enhance
embodiment-agnostic spatial reasoning. Extensive experiments in both simulation and real-world
settings demonstrate that our approach improves pre-training effectiveness and enables efficient
fine-tuning on novel robot embodiments. Our code is available at https://github.com/hhcaz/e2vla

