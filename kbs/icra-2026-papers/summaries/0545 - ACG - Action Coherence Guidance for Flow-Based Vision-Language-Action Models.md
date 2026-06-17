---
doc_type: short
full_text: sources/0545 - ACG - Action Coherence Guidance for Flow-Based Vision-Language-Action Models.md
---

# 0545. ACG: Action Coherence Guidance for Flow-Based Vision-Language-Action Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ACG: Action Coherence Guidance for Flow-Based Vision-Language-Action Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.22201v2
- PDF: https://arxiv.org/pdf/2510.22201v2

## Abstract-backed summary

Diffusion and flow matching models have emerged as powerful robot policies, enabling
Vision-Language-Action (VLA) models to generalize across diverse scenes and instructions. Yet, when
trained via imitation learning, their high generative capacity makes them sensitive to noise in
human demonstrations: jerks, pauses, and jitter which reduce action coherence. Reduced action
coherence causes instability and trajectory drift during deployment, failures that are catastrophic
in fine-grained manipulation where precision is crucial. In this paper, we present Action Coherence
Guidance (ACG) for VLA models, a training-free test-time guidance algorithm that improves action
coherence and thereby yields performance gains. Evaluated on RoboCasa, DexMimicGen, and real-world
SO-101 tasks, ACG consistently improves action coherence and boosts success rates across diverse
manipulation tasks. Code and project page are available at https://github.com/DAVIAN-Robotics/ACG
and https://DAVIAN-Robotics.github.io/ACG , respectively.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/0545 - ACG - Action Coherence Guidance for Flow-Based Vision-Language-Action Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Minho Park, Kinam Kim, Junha Hyung, Hyojin Jang, Hoiyeong Jin, Jooyeol Yun, Hojoon Lee, Jaegul Choo

