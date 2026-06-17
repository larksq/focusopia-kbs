---
doc_type: short
full_text: sources/0928 - MIMIC-D - Multi-Modal Imitation for MultI-Agent Coordination with Decentralized Diffusion Policies.md
---

# 0928. MIMIC-D: Multi-Modal Imitation for MultI-Agent Coordination with Decentralized Diffusion Policies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MIMIC-D: Multi-Modal Imitation for MultI-Agent Coordination with Decentralized Diffusion Policies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14159v3
- PDF: https://arxiv.org/pdf/2509.14159v3

## Abstract-backed summary

As robots become more integrated in society, their ability to coordinate with other robots and
humans on multi-modal tasks (those with multiple valid solutions) is crucial. Such behaviors can be
learned from expert demonstrations via imitation learning (IL), but when expert demonstrations are
multi-modal, standard IL approaches usually average across modes or collapse to a single mode,
preventing effective coordination. Being inspired by diffusion models' ability to capture complex
multi-modal trajectory distributions in single-agent settings, we develop a diffusion-based
framework for coordinated multi-modal behavior in multi-agent systems. However, existing multi-agent
diffusion approaches typically require a centralized planner or explicit communication among agents.
This assumption can fail in real-world scenarios where robots must operate independently or with
agents like humans that they cannot directly communicate with. Therefore, we propose MIMIC-D, a
joint training with decentralized execution paradigm for multi-modal multi-agent IL via diffusion.
We jointly train all agents' policies with only local information to achieve implicit coordination.
In simulation and hardware experiments, our method exhibits robust multi-modal coordination behavior
in various tasks and environments, improving upon state-of-the-art baselines.

## Key concepts

- [[concepts/approaches-typically|Approaches Typically]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-modal|Multi Modal]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]

## Source note

- [[sources/0928 - MIMIC-D - Multi-Modal Imitation for MultI-Agent Coordination with Decentralized Diffusion Policies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Dayi Dong, Maulik Bhatt, Seoyeon Choi, Negar Mehr

