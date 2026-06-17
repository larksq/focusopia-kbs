---
doc_type: source
venue: ICRA 2026
paper_index: 49
---

# 0049. Scaling Single Human Demonstrations for Imitation Learning Using Generative Foundational Models

## Provenance

- arXiv: http://arxiv.org/abs/2602.12734v1
- PDF: https://arxiv.org/pdf/2602.12734v1
- Authors: Nick Heppert, Minh Quang Nguyen, Abhinav Valada
- Local PDF: not downloaded

## Linked summary

- [[summaries/0049 - Scaling Single Human Demonstrations for Imitation Learning Using Generative Foundational Models]]

## Concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/time-consuming|Time Consuming]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

Imitation learning is a popular paradigm to teach robots new tasks, but collecting robot
demonstrations through teleoperation or kinesthetic teaching is tedious and time-consuming. In
contrast, directly demonstrating a task using our human embodiment is much easier and data is
available in abundance, yet transfer to the robot can be non-trivial. In this work, we propose
Real2Gen to train a manipulation policy from a single human demonstration. Real2Gen extracts
required information from the demonstration and transfers it to a simulation environment, where a
programmable expert agent can demonstrate the task arbitrarily many times, generating an unlimited
amount of data to train a flow matching policy. We evaluate Real2Gen on human demonstrations from
three different real-world tasks and compare it to a recent baseline. Real2Gen shows an average
increase in the success rate of 26.6% and better generalization of the trained policy due to the
abundance and diversity of training data. We further deploy our purely simulation-trained policy
zero-shot in the real world. We make the data, code, and trained models publicly available at
real2gen.cs.uni-freiburg.de.

