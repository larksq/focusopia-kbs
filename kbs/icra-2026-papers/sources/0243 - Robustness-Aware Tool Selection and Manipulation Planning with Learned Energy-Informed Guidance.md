---
doc_type: source
venue: ICRA 2026
paper_index: 243
---

# 0243. Robustness-Aware Tool Selection and Manipulation Planning with Learned Energy-Informed Guidance

## Provenance

- arXiv: http://arxiv.org/abs/2506.03362v2
- PDF: https://arxiv.org/pdf/2506.03362v2
- Authors: Yifei Dong, Yan Zhang, Sylvain Calinon, Florian T. Pokorny
- Local PDF: not downloaded

## Linked summary

- [[summaries/0243 - Robustness-Aware Tool Selection and Manipulation Planning with Learned Energy-Informed Guidance]]

## Concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]

## Abstract

Humans subconsciously choose robust ways of selecting and using tools, for example, choosing a ladle
over a flat spatula to serve meatballs. However, robustness under external disturbances remains
underexplored in robotic tool-use planning. This paper presents a robustness-aware method that
jointly selects tools and plans contact-rich manipulation trajectories, explicitly optimizing for
robustness against disturbances. At the core of our method is an energy-based robustness metric that
guides the planner toward robust manipulation behaviors. We formulate a hierarchical optimization
pipeline that first identifies a tool and configuration that optimizes robustness, and then plans a
corresponding manipulation trajectory that maintains robustness throughout execution. We evaluate
our method across three representative tool-use tasks. Simulation and real-world results demonstrate
that our method consistently selects robust tools and generates disturbance-resilient manipulation
plans.

