---
doc_type: short
full_text: sources/0324 - LLM-HBT - Dynamic Behavior Tree Construction for Adaptive Coordination in Heterogeneous Robots.md
---

# 0324. LLM-HBT: Dynamic Behavior Tree Construction for Adaptive Coordination in Heterogeneous Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** LLM-HBT: Dynamic Behavior Tree Construction for Adaptive Coordination in Heterogeneous Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.09963v1
- PDF: https://arxiv.org/pdf/2510.09963v1

## Abstract-backed summary

We introduce a novel framework for automatic behavior tree (BT) construction in heterogeneous
multi-robot systems, designed to address the challenges of adaptability and robustness in dynamic
environments. Traditional robots are limited by fixed functional attributes and cannot efficiently
reconfigure their strategies in response to task failures or environmental changes. To overcome this
limitation, we leverage large language models (LLMs) to generate and extend BTs dynamically,
combining the reasoning and generalization power of LLMs with the modularity and recovery capability
of BTs. The proposed framework consists of four interconnected modules task initialization, task
assignment, BT update, and failure node detection which operate in a closed loop. Robots tick their
BTs during execution, and upon encountering a failure node, they can either extend the tree locally
or invoke a centralized virtual coordinator (Alex) to reassign subtasks and synchronize BTs across
peers. This design enables long-term cooperative execution in heterogeneous teams. We validate the
framework on 60 tasks across three simulated scenarios and in a real-world cafe environment with a
robotic arm and a wheeled-legged robot. Results show that our method consistently outperforms
baseline approaches in task success rate, robustness, and scalability, demonstrating its
effectiveness for multi-robot collaboration in complex scenarios.

## Key concepts

- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/enables-robots|Enables Robots]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robots-this|Robots This]]

## Source note

- [[sources/0324 - LLM-HBT - Dynamic Behavior Tree Construction for Adaptive Coordination in Heterogeneous Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chaoran Wang, Jingyuan Sun, Yanhui Zhang, Mingyu Zhang, Changju Wu

