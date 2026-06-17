---
doc_type: short
full_text: sources/0998 - Learning Affordances at Inference-Time for Vision-Language-Action Models.md
---

# 0998. Learning Affordances at Inference-Time for Vision-Language-Action Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning Affordances at Inference-Time for Vision-Language-Action Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.19752v1
- PDF: https://arxiv.org/pdf/2510.19752v1

## Abstract-backed summary

Solving complex real-world control tasks often takes multiple tries: if we fail at first, we reflect
on what went wrong, and change our strategy accordingly to avoid making the same mistake. In
robotics, Vision-Language-Action models (VLAs) offer a promising path towards solving complex
control tasks, but lack the ability to contextually and dynamically readjust behavior when they fail
to accomplish a task. In this work, we introduce Learning from Inference-Time Execution (LITEN),
which connects a VLA low-level policy to a high-level VLM that conditions on past experiences by
including them in-context, allowing it to learn the affordances and capabilities of the low-level
VLA. Our approach iterates between a reasoning phase that generates and executes plans for the
low-level VLA, and an assessment phase that reflects on the resulting execution and draws useful
conclusions to be included in future reasoning contexts. Unlike similar approaches to
self-refinement in non-robotics domains, LITEN must reflect on unstructured real-world robot
trajectories (e.g., raw videos), which requires structured guiderails during assessment. Our
experimental results demonstrate LITEN is able to effectively learn from past experience to generate
plans that use high-affordance instructions to accomplish long-horizon tasks.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/long-horizon-tasks|Long Horizon Tasks]]

## Source note

- [[sources/0998 - Learning Affordances at Inference-Time for Vision-Language-Action Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ameesh Shah, William Chen, Adwait Godbole, Federico Mora, Sanjit A. Seshia, Sergey Levine

