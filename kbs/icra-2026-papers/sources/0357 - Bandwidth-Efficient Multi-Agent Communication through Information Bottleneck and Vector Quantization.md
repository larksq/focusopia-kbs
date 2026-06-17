---
doc_type: source
venue: ICRA 2026
paper_index: 357
---

# 0357. Bandwidth-Efficient Multi-Agent Communication through Information Bottleneck and Vector Quantization

## Provenance

- arXiv: http://arxiv.org/abs/2602.02035v1
- PDF: https://arxiv.org/pdf/2602.02035v1
- Authors: Ahmad Farooq, Kamran Iqbal
- Local PDF: not downloaded

## Linked summary

- [[summaries/0357 - Bandwidth-Efficient Multi-Agent Communication through Information Bottleneck and Vector Quantization]]

## Concepts

- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/constrained-environments|Constrained Environments]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]

## Abstract

Multi-agent reinforcement learning systems deployed in real-world robotics applications face severe
communication constraints that significantly impact coordination effectiveness. We present a
framework that combines information bottleneck theory with vector quantization to enable selective,
bandwidth-efficient communication in multi-agent environments. Our approach learns to compress and
discretize communication messages while preserving task-critical information through principled
information-theoretic optimization. We introduce a gated communication mechanism that dynamically
determines when communication is necessary based on environmental context and agent states.
Experimental evaluation on challenging coordination tasks demonstrates that our method achieves
181.8% performance improvement over no-communication baselines while reducing bandwidth usage by
41.4%. Comprehensive Pareto frontier analysis shows dominance across the entire success-bandwidth
spectrum with area-under-curve of 0.198 vs 0.142 for next-best methods. Our approach significantly
outperforms existing communication strategies and establishes a theoretically grounded framework for
deploying multi-agent systems in bandwidth-constrained environments such as robotic swarms,
autonomous vehicle fleets, and distributed sensor networks.

