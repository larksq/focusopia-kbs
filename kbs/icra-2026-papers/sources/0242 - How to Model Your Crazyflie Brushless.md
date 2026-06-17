---
doc_type: source
venue: ICRA 2026
paper_index: 242
---

# 0242. How to Model Your Crazyflie Brushless

## Provenance

- arXiv: http://arxiv.org/abs/2603.05944v1
- PDF: https://arxiv.org/pdf/2603.05944v1
- Authors: Alexander Gräfe, Christoph Scherer, Wolfgang Hönig, Sebastian Trimpe
- Local PDF: not downloaded

## Linked summary

- [[summaries/0242 - How to Model Your Crazyflie Brushless]]

## Concepts

- [[concepts/neural-network|Neural Network]]

## Abstract

The Crazyflie quadcopter is widely recognized as a leading platform for nano-quadcopter research. In
early 2025, the Crazyflie Brushless was introduced, featuring brushless motors that provide around
50% more thrust compared to the brushed motors of its predecessor, the Crazyflie 2.1. This
advancement has opened new opportunities for research in agile nano-quadcopter control. To support
researchers utilizing this new platform, this work presents a dynamics model of the Crazyflie
Brushless and identifies its key parameters. Through simulations and hardware analyses, we assess
the accuracy of our model. We furthermore demonstrate its suitability for reinforcement learning
applications by training an end-to-end neural network position controller and learning a backflip
controller capable of executing two complete rotations with a vertical movement of just 1.8 meters.
This showcases the model's ability to facilitate the learning of controllers and acrobatic maneuvers
that successfully transfer from simulation to hardware. Utilizing this application, we investigate
the impact of domain randomization on control performance, offering valuable insights into bridging
the sim-to-real gap with the presented model. We have open-sourced the entire project, enabling
users of the Crazyflie Brushless to swiftly implement and test their own controllers on an accurate
simulation platform.

