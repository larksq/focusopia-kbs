---
doc_type: short
full_text: sources/0170 - Depth Transfer - Learning to See Like a Simulator for Real-World Drone Navigation.md
---

# 0170. Depth Transfer: Learning to See Like a Simulator for Real-World Drone Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Depth Transfer: Learning to See Like a Simulator for Real-World Drone Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.12428v1
- PDF: https://arxiv.org/pdf/2505.12428v1

## Abstract-backed summary

Sim-to-real transfer is a fundamental challenge in robot reinforcement learning. Discrepancies
between simulation and reality can significantly impair policy performance, especially if it
receives high-dimensional inputs such as dense depth estimates from vision. We propose a novel depth
transfer method based on domain adaptation to bridge the visual gap between simulated and real-world
depth data. A Variational Autoencoder (VAE) is first trained to encode ground-truth depth images
from simulation into a latent space, which serves as input to a reinforcement learning (RL) policy.
During deployment, the encoder is refined to align stereo depth images with this latent space,
enabling direct policy transfer without fine-tuning. We apply our method to the task of autonomous
drone navigation through cluttered environments. Experiments in IsaacGym show that our method nearly
doubles the obstacle avoidance success rate when switching from ground-truth to stereo depth input.
Furthermore, we demonstrate successful transfer to the photo-realistic simulator AvoidBench using
only IsaacGym-generated stereo data, achieving superior performance compared to state-of-the-art
baselines. Real-world evaluations in both indoor and outdoor environments confirm the effectiveness
of our approach, enabling robust and generalizable depth-based navigation across diverse domains.

## Key concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/sim-transfer|SIM Transfer]]

## Source note

- [[sources/0170 - Depth Transfer - Learning to See Like a Simulator for Real-World Drone Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hang Yu, Christophe De Wagter, Guido C. H. E de Croon

