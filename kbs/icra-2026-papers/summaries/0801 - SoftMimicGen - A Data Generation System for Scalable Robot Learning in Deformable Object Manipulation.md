---
doc_type: short
full_text: sources/0801 - SoftMimicGen - A Data Generation System for Scalable Robot Learning in Deformable Object Manipulation.md
---

# 0801. SoftMimicGen: A Data Generation System for Scalable Robot Learning in Deformable Object Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SoftMimicGen: A Data Generation System for Scalable Robot Learning in Deformable Object Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.25725v1
- PDF: https://arxiv.org/pdf/2603.25725v1

## Abstract-backed summary

Large-scale robot datasets have facilitated the learning of a wide range of robot manipulation
skills, but these datasets remain difficult to collect and scale further, owing to the intractable
amount of human time, effort, and cost required. Simulation and synthetic data generation have
proven to be an effective alternative to fuel this need for data, especially with the advent of
recent work showing that such synthetic datasets can dramatically reduce real-world data
requirements and facilitate generalization to novel scenarios unseen in real-world demonstrations.
However, this paradigm has been limited to rigid-body tasks, which are easy to simulate. Deformable
object manipulation encompasses a large portion of real-world manipulation and remains a crucial gap
to address towards increasing adoption of the synthetic simulation data paradigm. In this paper, we
introduce SoftMimicGen, an automated data generation pipeline for deformable object manipulation
tasks. We introduce a suite of high-fidelity simulation environments that encompasses a wide range
of deformable objects (stuffed animal, rope, tissue, towel) and manipulation behaviors
(high-precision threading, dynamic whipping, folding, pick-and-place), across four robot
embodiments: a single-arm manipulator, bimanual arms, a humanoid, and a surgical robot. We apply
SoftMimicGen to generate datasets across the task suite, train high-performing policies from the
data, and systematically analyze the data generation system. Project website:
\href{https://softmimicgen.github.io}{softmimicgen.github.io}.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-skills|Manipulation Skills]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0801 - SoftMimicGen - A Data Generation System for Scalable Robot Learning in Deformable Object Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Masoud Moghani, Mahdi Azizian, Animesh Garg, Yuke Zhu, Sean Huver, Ajay Mandlekar

