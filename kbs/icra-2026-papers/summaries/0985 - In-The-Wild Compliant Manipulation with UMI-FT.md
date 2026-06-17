---
doc_type: short
full_text: sources/0985 - In-The-Wild Compliant Manipulation with UMI-FT.md
---

# 0985. In-The-Wild Compliant Manipulation with UMI-FT

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** In-The-Wild Compliant Manipulation with UMI-FT
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.09988v1
- PDF: https://arxiv.org/pdf/2601.09988v1

## Abstract-backed summary

Many manipulation tasks require careful force modulation. With insufficient force the task may fail,
while excessive force could cause damage. The high cost, bulky size and fragility of commercial
force/torque (F/T) sensors have limited large-scale, force-aware policy learning. We introduce
UMI-FT, a handheld data-collection platform that mounts compact, six-axis force/torque sensors on
each finger, enabling finger-level wrench measurements alongside RGB, depth, and pose. Using the
multimodal data collected from this device, we train an adaptive compliance policy that predicts
position targets, grasp force, and stiffness for execution on standard compliance controllers. In
evaluations on three contact-rich, force-sensitive tasks (whiteboard wiping, skewering zucchini, and
lightbulb insertion), UMI-FT enables policies that reliably regulate external contact forces and
internal grasp forces, outperforming baselines that lack compliance or force sensing. UMI-FT offers
a scalable path to learning compliant manipulation from in-the-wild demonstrations. We open-source
the hardware and software to facilitate broader adoption at:https://umi-ft.github.io/.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]

## Source note

- [[sources/0985 - In-The-Wild Compliant Manipulation with UMI-FT]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hojung Choi, Yifan Hou, Chuer Pan, Seongheon Hong, Austin Patel, Xiaomeng Xu, Mark R. Cutkosky, Shuran Song

