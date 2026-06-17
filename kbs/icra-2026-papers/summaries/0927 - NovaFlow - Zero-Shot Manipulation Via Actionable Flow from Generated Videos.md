---
doc_type: short
full_text: sources/0927 - NovaFlow - Zero-Shot Manipulation Via Actionable Flow from Generated Videos.md
---

# 0927. NovaFlow: Zero-Shot Manipulation Via Actionable Flow from Generated Videos

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** NovaFlow: Zero-Shot Manipulation Via Actionable Flow from Generated Videos
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.08568v1
- PDF: https://arxiv.org/pdf/2510.08568v1

## Abstract-backed summary

Enabling robots to execute novel manipulation tasks zero-shot is a central goal in robotics. Most
existing methods assume in-distribution tasks or rely on fine-tuning with embodiment-matched data,
limiting transfer across platforms. We present NovaFlow, an autonomous manipulation framework that
converts a task description into an actionable plan for a target robot without any demonstrations.
Given a task description, NovaFlow synthesizes a video using a video generation model and distills
it into 3D actionable object flow using off-the-shelf perception modules. From the object flow, it
computes relative poses for rigid objects and realizes them as robot actions via grasp proposals and
trajectory optimization. For deformable objects, this flow serves as a tracking objective for
model-based planning with a particle-based dynamics model. By decoupling task understanding from
low-level control, NovaFlow naturally transfers across embodiments. We validate on rigid,
articulated, and deformable object manipulation tasks using a table-top Franka arm and a Spot
quadrupedal mobile robot, and achieve effective zero-shot execution without demonstrations or
embodiment-specific training. Project website: https://novaflow.lhy.xyz/.

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0927 - NovaFlow - Zero-Shot Manipulation Via Actionable Flow from Generated Videos]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hongyu Li, Lingfeng Sun, Yafei Hu, Duy Ta, Jennifer Barry, George Konidaris, Jiahui Fu

