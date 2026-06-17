---
doc_type: short
full_text: sources/0904 - Uni-Skill - Building Self-Evolving Skill Repository for Generalizable Robotic Manipulation.md
---

# 0904. Uni-Skill: Building Self-Evolving Skill Repository for Generalizable Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Uni-Skill: Building Self-Evolving Skill Repository for Generalizable Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.02623v1
- PDF: https://arxiv.org/pdf/2603.02623v1

## Abstract-backed summary

While skill-centric approaches leverage foundation models to enhance generalization in compositional
tasks, they often rely on fixed skill libraries, limiting adaptability to new tasks without manual
intervention. To address this, we propose Uni-Skill, a Unified Skill-centric framework that supports
skill-aware planning and facilitates automatic skill evolution. Unlike prior methods that restrict
planning to predefined skills, Uni-Skill requests for new skill implementations when existing ones
are insufficient, ensuring adaptable planning with self-augmented skill library. To support
automatic implementation of diverse skills requested by the planning module, we construct
SkillFolder, a VerbNet-inspired repository derived from large-scale unstructured robotic videos.
SkillFolder introduces a hierarchical skill taxonomy that captures diverse skill descriptions at
multiple levels of abstraction. By populating this taxonomy with large-scale, automatically
annotated demonstrations, Uni-Skill shifts the paradigm of skill acquisition from inefficient manual
annotation to efficient offline structural retrieval. Retrieved examples provide semantic
supervision over behavior patterns and fine-grained references for spatial trajectories, enabling
few-shot skill inference without deployment-time demonstrations. Comprehensive experiments in both
simulation and real-world settings verify the state-of-the-art performance of Uni-Skill over
existing VLM-based skill-centric approaches, highlighting its advanced reasoning capabilities and
strong zero-shot generalization across a wide range of novel tasks.

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-skills|Manipulation Skills]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0904 - Uni-Skill - Building Self-Evolving Skill Repository for Generalizable Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Senwei Xie, Yuntian Zhang, Ruiping Wang, Xilin Chen

