---
doc_type: short
full_text: sources/0544 - The Robot's Inner Critic - Self-Refinement of Social Behaviors through VLM-Based Replanning.md
---

# 0544. The Robot's Inner Critic: Self-Refinement of Social Behaviors through VLM-Based Replanning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** The Robot's Inner Critic: Self-Refinement of Social Behaviors through VLM-Based Replanning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.20164v1
- PDF: https://arxiv.org/pdf/2603.20164v1

## Abstract-backed summary

Conventional robot social behavior generation has been limited in flexibility and autonomy, relying
on predefined motions or human feedback. This study proposes CRISP (Critique-and-Replan for
Interactive Social Presence), an autonomous framework where a robot critiques and replans its own
actions by leveraging a Vision-Language Model (VLM) as a `human-like social critic.' CRISP
integrates (1) extraction of movable joints and constraints by analyzing the robot's description
file (e.g., MJCF), (2) generation of step-by-step behavior plans based on situational context, (3)
generation of low-level joint control code by referencing visual information (joint range-of-motion
visualizations), (4) VLM-based evaluation of social appropriateness and naturalness, including
pinpointing erroneous steps, and (5) iterative refinement of behaviors through reward-based search.
This approach is not tied to a specific robot API; it can generate subtly different, human-like
motions on various platforms using only the robot's structure file. In a user study involving five
different robot types and 20 scenarios, including mobile manipulators and humanoids, our proposed
method achieved significantly higher preference and situational appropriateness ratings compared to
previous methods. This research presents a general framework that minimizes human intervention while
expanding the robot's autonomous interaction capabilities and cross-platform applicability. Detailed
result videos and supplementary information regarding this work are available at:
https://limjiyu99.github.io/inner-critic/

## Key concepts

- [[concepts/has-been|Has Been]]
- [[concepts/mobile-robot|Mobile Robot]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/robot-interaction|Robot Interaction]]

## Source note

- [[sources/0544 - The Robot's Inner Critic - Self-Refinement of Social Behaviors through VLM-Based Replanning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiyu Lim, Youngwoo Yoon, Kwanghyun Park

