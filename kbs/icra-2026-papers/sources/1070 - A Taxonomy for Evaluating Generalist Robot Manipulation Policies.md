---
doc_type: source
venue: ICRA 2026
paper_index: 1070
---

# 1070. A Taxonomy for Evaluating Generalist Robot Manipulation Policies

## Provenance

- arXiv: http://arxiv.org/abs/2503.01238v3
- PDF: https://arxiv.org/pdf/2503.01238v3
- Authors: Jensen Gao, Suneel Belkhale, Sudeep Dasari, Ashwin Balakrishna, Dhruv Shah, Dorsa Sadigh
- Local PDF: not downloaded

## Linked summary

- [[summaries/1070 - A Taxonomy for Evaluating Generalist Robot Manipulation Policies]]

## Concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

Machine learning for robot manipulation promises to unlock generalization to novel tasks and
environments. But how should we measure the progress of these policies towards generalization?
Evaluating and quantifying generalization is the Wild West of modern robotics, with each work
proposing and measuring different types of generalization in their own, often difficult to reproduce
settings. In this work, our goal is (1) to outline the forms of generalization we believe are
important for robot manipulation in a comprehensive and fine-grained manner, and (2) to provide
reproducible guidelines for measuring these notions of generalization. We first propose STAR-Gen, a
taxonomy of generalization for robot manipulation structured around visual, semantic, and behavioral
generalization. Next, we instantiate STAR-Gen with two case studies on real-world benchmarking: one
based on open-source models and the Bridge V2 dataset, and another based on the bimanual ALOHA 2
platform that covers more dexterous and longer horizon tasks. Our case studies reveal many
interesting insights: for example, we observe that open-source vision-language-action models often
struggle with semantic generalization, despite pre-training on internet-scale language datasets. We
provide videos and other supplementary material at stargen-taxonomy.github.io.

