---
doc_type: short
full_text: sources/1126 - KINESIS - Motion Imitation for Human Musculoskeletal Locomotion.md
---

# 1126. KINESIS: Motion Imitation for Human Musculoskeletal Locomotion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** KINESIS: Motion Imitation for Human Musculoskeletal Locomotion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.14637v3
- PDF: https://arxiv.org/pdf/2503.14637v3

## Abstract-backed summary

How do humans move? Advances in reinforcement learning (RL) have produced impressive results in
capturing human motion using physics-based humanoid control. However, torque-controlled humanoids
fail to model key aspects of human motor control such as biomechanical joint constraints &
non-linear and overactuated musculotendon control. We present KINESIS, a model-free motion imitation
framework that tackles these challenges. KINESIS is trained on 1.8 hours of locomotion data and
achieves strong motion imitation performance on unseen trajectories. Through a negative mining
approach, KINESIS learns robust locomotion priors that we leverage to deploy the policy on several
downstream tasks such as text-to-control, target point reaching, and football penalty kicks.
Importantly, KINESIS learns to generate muscle activity patterns that correlate well with human EMG
activity. We show that these results scale seamlessly across biomechanical model complexity,
demonstrating control of up to 290 muscles. Overall, the physiological plausibility makes KINESIS a
promising model for tackling challenging problems in human motor control. Code, videos and
benchmarks are available at https://github.com/amathislab/Kinesis.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/downstream-tasks|Downstream Tasks]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/tasks-such|Tasks Such]]

## Source note

- [[sources/1126 - KINESIS - Motion Imitation for Human Musculoskeletal Locomotion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Merkourios Simos, Alberto Silvio Chiappa, Alexander Mathis

