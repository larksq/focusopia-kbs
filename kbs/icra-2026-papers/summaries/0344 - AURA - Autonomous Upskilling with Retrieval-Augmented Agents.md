---
doc_type: short
full_text: sources/0344 - AURA - Autonomous Upskilling with Retrieval-Augmented Agents.md
---

# 0344. AURA: Autonomous Upskilling with Retrieval-Augmented Agents

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** AURA: Autonomous Upskilling with Retrieval-Augmented Agents
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.02507v3
- PDF: https://arxiv.org/pdf/2506.02507v3

## Abstract-backed summary

Designing reinforcement learning curricula for agile robots traditionally requires extensive manual
tuning of reward functions, environment randomizations, and training configurations. We introduce
AURA (Autonomous Upskilling with Retrieval-Augmented Agents), a schema-validated curriculum
reinforcement learning (RL) framework that leverages Large Language Models (LLMs) as autonomous
designers of multi-stage curricula. AURA transforms user prompts into YAML workflows that encode
full reward functions, domain randomization strategies, and training configurations. All files are
statically validated before any GPU time is used, ensuring efficient and reliable execution. A
retrieval-augmented feedback loop allows specialized LLM agents to design, execute, and refine
curriculum stages based on prior training results stored in a vector database, enabling continual
improvement over time. Quantitative experiments show that AURA consistently outperforms LLM-guided
baselines in generation success rate, humanoid locomotion, and manipulation tasks. Ablation studies
highlight the importance of schema validation and retrieval for curriculum quality. AURA
successfully trains end-to-end policies directly from user prompts and deploys them zero-shot on a
custom humanoid robot in multiple environments - capabilities that did not exist previously with
manually designed controllers. By abstracting the complexity of curriculum design, AURA enables
scalable and adaptive policy learning pipelines that would be complex to construct by hand. Project
page: https://aura-research.org/

## Key concepts

- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/that-leverages|That Leverages]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0344 - AURA - Autonomous Upskilling with Retrieval-Augmented Agents]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Alvin Zhu, Yusuke Tanaka, Andrew Goldberg, Dennis Hong

