---
doc_type: source
venue: ICRA 2026
paper_index: 863
---

# 0863. Dream to Fly: Model-Based Reinforcement Learning for Vision-Based Drone Flight

## Provenance

- arXiv: http://arxiv.org/abs/2501.14377v2
- PDF: https://arxiv.org/pdf/2501.14377v2
- Authors: Angel Romero, Ashwin Shenai, Ismail Geles, Elie Aljalbout, Davide Scaramuzza
- Local PDF: not downloaded

## Linked summary

- [[summaries/0863 - Dream to Fly - Model-Based Reinforcement Learning for Vision-Based Drone Flight]]

## Concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]

## Abstract

Autonomous drone racing has risen as a challenging robotic benchmark for testing the limits of
learning, perception, planning, and control. Expert human pilots are able to fly a drone through a
race track by mapping pixels from a single camera directly to control commands. Recent works in
autonomous drone racing attempting direct pixel-to-commands control policies have relied on either
intermediate representations that simplify the observation space or performed extensive
bootstrapping using Imitation Learning (IL). This paper leverages DreamerV3 to train visuomotor
policies capable of agile flight through a racetrack using only pixels as observations. In contrast
to model-free methods like PPO or SAC, which are sample-inefficient and struggle in this setting,
our approach acquires drone racing skills from pixels. Notably, a perception-aware behaviour of
actively steering the camera toward texture-rich gate regions emerges without the need of
handcrafted reward terms for the viewing direction. Our experiments show in both, simulation and
real-world flight using a hardware-in-the-loop setup with rendered image observations, how the
proposed approach can be deployed on real quadrotors at speeds of up to 9 m/s. These results advance
the state of pixel-based autonomous flight and demonstrate that MBRL offers a promising path for
real-world robotics research.

