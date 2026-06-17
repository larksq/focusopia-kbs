---
doc_type: source
venue: ICRA 2026
paper_index: 899
---

# 0899. GraspGen: A Diffusion-Based Framework for 6-DOF Grasping with On-Generator Training

## Provenance

- arXiv: http://arxiv.org/abs/2507.13097v1
- PDF: https://arxiv.org/pdf/2507.13097v1
- Authors: Adithyavairavan Murali, Balakumar Sundaralingam, Yu-Wei Chao, Wentao Yuan, Jun Yamada, Mark Carlson, Fabio Ramos, Stan Birchfield, Dieter Fox, Clemens Eppner
- Local PDF: not downloaded

## Linked summary

- [[summaries/0899 - GraspGen - A Diffusion-Based Framework for 6-DOF Grasping with On-Generator Training]]

## Concepts

- [[concepts/dexterous-grasping|Dexterous Grasping]]
- [[concepts/diffusion-policy|Diffusion Policy]]

## Abstract

Grasping is a fundamental robot skill, yet despite significant research advancements, learning-based
6-DOF grasping approaches are still not turnkey and struggle to generalize across different
embodiments and in-the-wild settings. We build upon the recent success on modeling the
object-centric grasp generation process as an iterative diffusion process. Our proposed framework,
GraspGen, consists of a DiffusionTransformer architecture that enhances grasp generation, paired
with an efficient discriminator to score and filter sampled grasps. We introduce a novel and
performant on-generator training recipe for the discriminator. To scale GraspGen to both objects and
grippers, we release a new simulated dataset consisting of over 53 million grasps. We demonstrate
that GraspGen outperforms prior methods in simulations with singulated objects across different
grippers, achieves state-of-the-art performance on the FetchBench grasping benchmark, and performs
well on a real robot with noisy visual observations.

