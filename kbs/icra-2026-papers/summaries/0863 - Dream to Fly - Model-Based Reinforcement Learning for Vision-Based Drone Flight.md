---
doc_type: short
full_text: sources/0863 - Dream to Fly - Model-Based Reinforcement Learning for Vision-Based Drone Flight.md
---

# 0863. Dream to Fly: Model-Based Reinforcement Learning for Vision-Based Drone Flight

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Dream to Fly: Model-Based Reinforcement Learning for Vision-Based Drone Flight
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2501.14377v2
- PDF: https://arxiv.org/pdf/2501.14377v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]

## Source note

- [[sources/0863 - Dream to Fly - Model-Based Reinforcement Learning for Vision-Based Drone Flight]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Angel Romero, Ashwin Shenai, Ismail Geles, Elie Aljalbout, Davide Scaramuzza

