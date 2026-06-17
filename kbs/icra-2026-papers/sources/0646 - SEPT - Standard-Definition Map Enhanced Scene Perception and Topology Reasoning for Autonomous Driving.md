---
doc_type: source
venue: ICRA 2026
paper_index: 646
---

# 0646. SEPT: Standard-Definition Map Enhanced Scene Perception and Topology Reasoning for Autonomous Driving

## Provenance

- arXiv: http://arxiv.org/abs/2505.12246v1
- PDF: https://arxiv.org/pdf/2505.12246v1
- Authors: Muleilan Pei, Jiayao Shan, Peiliang Li, Jieqi Shi, Jing Huo, Yang Gao, Shaojie Shen
- Local PDF: not downloaded

## Linked summary

- [[summaries/0646 - SEPT - Standard-Definition Map Enhanced Scene Perception and Topology Reasoning for Autonomous Driving]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-systems|Autonomous Systems]]
- [[concepts/autonomous-vehicles|Autonomous Vehicles]]

## Abstract

Online scene perception and topology reasoning are critical for autonomous vehicles to understand
their driving environments, particularly for mapless driving systems that endeavor to reduce
reliance on costly High-Definition (HD) maps. However, recent advances in online scene understanding
still face limitations, especially in long-range or occluded scenarios, due to the inherent
constraints of onboard sensors. To address this challenge, we propose a Standard-Definition (SD) Map
Enhanced scene Perception and Topology reasoning (SEPT) framework, which explores how to effectively
incorporate the SD map as prior knowledge into existing perception and reasoning pipelines.
Specifically, we introduce a novel hybrid feature fusion strategy that combines SD maps with
Bird's-Eye-View (BEV) features, considering both rasterized and vectorized representations, while
mitigating potential misalignment between SD maps and BEV feature spaces. Additionally, we leverage
the SD map characteristics to design an auxiliary intersection-aware keypoint detection task, which
further enhances the overall scene understanding performance. Experimental results on the
large-scale OpenLane-V2 dataset demonstrate that by effectively integrating SD map priors, our
framework significantly improves both scene perception and topology reasoning, outperforming
existing methods by a substantial margin.

