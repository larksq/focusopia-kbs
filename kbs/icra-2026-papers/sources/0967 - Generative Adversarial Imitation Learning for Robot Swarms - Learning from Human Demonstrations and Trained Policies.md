---
doc_type: source
venue: ICRA 2026
paper_index: 967
---

# 0967. Generative Adversarial Imitation Learning for Robot Swarms: Learning from Human Demonstrations and Trained Policies

## Provenance

- arXiv: http://arxiv.org/abs/2603.02783v1
- PDF: https://arxiv.org/pdf/2603.02783v1
- Authors: Mattes Kraus, Jonas Kuckling
- Local PDF: not downloaded

## Linked summary

- [[summaries/0967 - Generative Adversarial Imitation Learning for Robot Swarms - Learning from Human Demonstrations and Trained Policies]]

## Concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

In imitation learning, robots are supposed to learn from demonstrations of the desired behavior.
Most of the work in imitation learning for swarm robotics provides the demonstrations as rollouts of
an existing policy. In this work, we provide a framework based on generative adversarial imitation
learning that aims to learn collective behaviors from human demonstrations. Our framework is
evaluated across six different missions, learning both from manual demonstrations and demonstrations
derived from a PPO-trained policy. Results show that the imitation learning process is able to learn
qualitatively meaningful behaviors that perform similarly well as the provided demonstrations.
Additionally, we deploy the learned policies on a swarm of TurtleBot 4 robots in real-robot
experiments. The exhibited behaviors preserved their visually recognizable character and their
performance is comparable to the one achieved in simulation.

