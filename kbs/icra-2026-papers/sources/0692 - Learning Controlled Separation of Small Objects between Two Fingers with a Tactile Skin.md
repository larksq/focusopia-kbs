---
doc_type: source
venue: ICRA 2026
paper_index: 692
---

# 0692. Learning Controlled Separation of Small Objects between Two Fingers with a Tactile Skin

## Provenance

- arXiv: http://arxiv.org/abs/2605.31486v1
- PDF: https://arxiv.org/pdf/2605.31486v1
- Authors: Ulf Kasolowsky, Berthold Bäuml
- Local PDF: not downloaded

## Linked summary

- [[summaries/0692 - Learning Controlled Separation of Small Objects between Two Fingers with a Tactile Skin]]

## Concepts

- [[concepts/high-resolution|High Resolution]]
- [[concepts/policy-that|Policy That]]

## Abstract

We introduce and solve the novel task of controlled separation of small objects with two fingers of
a multi-purpose robotic hand: after grasping into a box of small objects, the task is to drop as
many of them until a desired number remains between the fingers. The objects are small compared to
the width of the fingers but also in absolute terms. In our case little pellets with a diameter of
only 6mm are handled. We show that the task can be performed purely tactile (no vision) using a
spatially-resolved tactile skin on a fingertip. The separation policy is trained in simulation via
reinforcement learning using a straightforward sparse reward, which basically checks if the desired
number of objects is reached. In simulation experiments, we provide an exhaustive analysis of the
benefits of using spatially-resolved tactile feedback: while an ideal (high-resolution) tactile
sensor allows solving the task almost perfectly, a sensor with lower spatial resolution (here 4x4
taxels) still leads to an improvement of up to 20% compared to using only the fingers' joint
sensors. For this analysis, we further train an estimator alongside the policy that predicts the
ground truth contact positions. Finally, we demonstrate the successful sim-to-real transfer for the
DLR-Hand II equipped with a tactile skin.

