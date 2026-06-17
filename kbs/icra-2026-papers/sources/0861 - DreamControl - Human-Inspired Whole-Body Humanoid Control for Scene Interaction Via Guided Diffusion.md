---
doc_type: source
venue: ICRA 2026
paper_index: 861
---

# 0861. DreamControl: Human-Inspired Whole-Body Humanoid Control for Scene Interaction Via Guided Diffusion

## Provenance

- arXiv: http://arxiv.org/abs/2509.14353v3
- PDF: https://arxiv.org/pdf/2509.14353v3
- Authors: Dvij Kalaria, Sudarshan S Harithas, Pushkal Katara, Sangkyung Kwak, Sarthak Bhagat, Shankar Sastry, Srinath Sridhar, Sai Vemprala, Ashish Kapoor, Jonathan Chung-Kuan Huang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0861 - DreamControl - Human-Inspired Whole-Body Humanoid Control for Scene Interaction Via Guided Diffusion]]

## Concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/whole-body|Whole Body]]

## Abstract

We introduce DreamControl, a novel methodology for learning autonomous whole-body humanoid skills.
DreamControl leverages the strengths of diffusion models and Reinforcement Learning (RL): our core
innovation is the use of a diffusion prior trained on human motion data, which subsequently guides
an RL policy in simulation to complete specific tasks of interest (e.g., opening a drawer or picking
up an object). We demonstrate that this human motion-informed prior allows RL to discover solutions
unattainable by direct RL, and that diffusion models inherently promote natural looking motions,
aiding in sim-to-real transfer. We validate DreamControl's effectiveness on a Unitree G1 robot
across a diverse set of challenging tasks involving simultaneous lower and upper body control and
object interaction. Project website at https://genrobo.github.io/DreamControl/

