---
doc_type: short
full_text: sources/1139 - Do What You Say - Steering Vision-Language-Action Models Via Runtime Reasoning-Action Alignment Verification.md
---

# 1139. Do What You Say: Steering Vision-Language-Action Models Via Runtime Reasoning-Action Alignment Verification

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Do What You Say: Steering Vision-Language-Action Models Via Runtime Reasoning-Action Alignment Verification
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.16281v2
- PDF: https://arxiv.org/pdf/2510.16281v2

## Abstract-backed summary

Reasoning Vision Language Action (VLA) models improve robotic instruction-following by generating
step-by-step textual plans before low-level actions, an approach inspired by Chain-of-Thought (CoT)
reasoning in language models. Yet even with a correct textual plan, the generated actions can still
miss the intended outcomes in the plan, especially in out-of-distribution (OOD) scenarios. We
formalize this phenomenon as a lack of embodied CoT faithfulness, and introduce a training-free,
runtime policy steering method for reasoning-action alignment. Given a reasoning VLA's intermediate
textual plan, our framework samples multiple candidate action sequences from the same model,
predicts their outcomes via simulation, and uses a pre-trained Vision-Language Model (VLM) to select
the sequence whose outcome best aligns with the VLA's own textual plan. Only executing action
sequences that align with the textual reasoning turns our base VLA's natural action diversity from a
source of error into a strength, boosting robustness to semantic and visual OOD perturbations and
enabling novel behavior composition without costly re-training. We also contribute a
reasoning-annotated extension of LIBERO-100, environment variations tailored for OOD evaluation, and
demonstrate up to 15% performance gain over prior work on behavior composition tasks and scales with
compute and data diversity. Project Website at: https://yilin-wu98.github.io/steering-reasoning-vla/

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/natural-language|Natural Language]]

## Source note

- [[sources/1139 - Do What You Say - Steering Vision-Language-Action Models Via Runtime Reasoning-Action Alignment Verification]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yilin Wu, Anqi Li, Tucker Hermans, Fabio Ramos, Andrea Bajcsy, Claudia Pérez-D'Arpino

