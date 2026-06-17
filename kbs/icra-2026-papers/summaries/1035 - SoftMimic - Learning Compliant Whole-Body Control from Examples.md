---
doc_type: short
full_text: sources/1035 - SoftMimic - Learning Compliant Whole-Body Control from Examples.md
---

# 1035. SoftMimic: Learning Compliant Whole-Body Control from Examples

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SoftMimic: Learning Compliant Whole-Body Control from Examples
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.17792v1
- PDF: https://arxiv.org/pdf/2510.17792v1

## Abstract-backed summary

We introduce SoftMimic, a framework for learning compliant whole-body control policies for humanoid
robots from example motions. Imitating human motions with reinforcement learning allows humanoids to
quickly learn new skills, but existing methods incentivize stiff control that aggressively corrects
deviations from a reference motion, leading to brittle and unsafe behavior when the robot encounters
unexpected contacts. In contrast, SoftMimic enables robots to respond compliantly to external forces
while maintaining balance and posture. Our approach leverages an inverse kinematics solver to
generate an augmented dataset of feasible compliant motions, which we use to train a reinforcement
learning policy. By rewarding the policy for matching compliant responses rather than rigidly
tracking the reference motion, SoftMimic learns to absorb disturbances and generalize to varied
tasks from a single motion clip. We validate our method through simulations and real-world
experiments, demonstrating safe and effective interaction with the environment.

## Key concepts

- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/1035 - SoftMimic - Learning Compliant Whole-Body Control from Examples]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Gabriel B. Margolis, Michelle Wang, Nolan Fey, Pulkit Agrawal

