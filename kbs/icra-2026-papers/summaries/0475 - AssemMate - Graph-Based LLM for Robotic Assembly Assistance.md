---
doc_type: short
full_text: sources/0475 - AssemMate - Graph-Based LLM for Robotic Assembly Assistance.md
---

# 0475. AssemMate: Graph-Based LLM for Robotic Assembly Assistance

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** AssemMate: Graph-Based LLM for Robotic Assembly Assistance
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.11617v2
- PDF: https://arxiv.org/pdf/2509.11617v2

## Abstract-backed summary

Large Language Model (LLM)-based robotic assembly assistance has gained significant research
attention. It requires the injection of domain-specific knowledge to guide the assembly process
through natural language interaction with humans. Despite some progress, existing methods represent
knowledge in the form of natural language text. Due to the long context and redundant content, they
struggle to meet the robots' requirements for real-time and precise reasoning. In order to bridge
this gap, we present AssemMate, which utilizes the graph\textemdash a concise and accurate form of
knowledge representation\textemdash as input. This graph-based LLM enables knowledge graph question
answering (KGQA), supporting human-robot interaction and assembly task planning for specific
products. Beyond interactive QA, AssemMate also supports sensing stacked scenes and executing
grasping to assist with assembly. Specifically, a self-supervised Graph Convolutional Network (GCN)
encodes knowledge graph entities and relations into a latent space and aligns them with LLM's
representation, enabling the LLM to understand graph information. In addition, a vision-enhanced
strategy is employed to address stacked scenes in grasping. Through training and evaluation,
AssemMate outperforms existing methods, achieving 6.4\% higher accuracy, 3 times faster inference,
and 28 times shorter context length, while demonstrating strong generalization ability on random
graphs. And our approach further demonstrates superiority through robotic grasping experiments in
both simulated and real-world settings. More details can be found on the project page:
https://github.com/cristina304/AssemMate.git

## Key concepts

- [[concepts/natural-language|Natural Language]]
- [[concepts/robot-interaction|Robot Interaction]]
- [[concepts/robotic-assembly|Robotic Assembly]]
- [[concepts/task-planning|Task Planning]]

## Source note

- [[sources/0475 - AssemMate - Graph-Based LLM for Robotic Assembly Assistance]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Qi Zheng, Chaoran Zhang, Zijian Liang, EnTe Lin, Shubo Cui, Qinghongbing Xie, Zhaobo Xu, Long Zeng

