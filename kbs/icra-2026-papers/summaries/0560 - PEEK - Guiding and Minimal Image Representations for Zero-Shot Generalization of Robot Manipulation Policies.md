---
doc_type: short
full_text: sources/0560 - PEEK - Guiding and Minimal Image Representations for Zero-Shot Generalization of Robot Manipulation Policies.md
---

# 0560. PEEK: Guiding and Minimal Image Representations for Zero-Shot Generalization of Robot Manipulation Policies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PEEK: Guiding and Minimal Image Representations for Zero-Shot Generalization of Robot Manipulation Policies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.18282v1
- PDF: https://arxiv.org/pdf/2509.18282v1

## Abstract-backed summary

Robotic manipulation policies often fail to generalize because they must simultaneously learn where
to attend, what actions to take, and how to execute them. We argue that high-level reasoning about
where and what can be offloaded to vision-language models (VLMs), leaving policies to specialize in
how to act. We present PEEK (Policy-agnostic Extraction of Essential Keypoints), which fine-tunes
VLMs to predict a unified point-based intermediate representation: 1. end-effector paths specifying
what actions to take, and 2. task-relevant masks indicating where to focus. These annotations are
directly overlaid onto robot observations, making the representation policy-agnostic and
transferable across architectures. To enable scalable training, we introduce an automatic annotation
pipeline, generating labeled data across 20+ robot datasets spanning 9 embodiments. In real-world
evaluations, PEEK consistently boosts zero-shot generalization, including a 41.4x real-world
improvement for a 3D policy trained only in simulation, and 2-3.5x gains for both large VLAs and
small manipulation policies. By letting VLMs absorb semantic and visual complexity, PEEK equips
manipulation policies with the minimal cues they need--where, what, and how. Website at
https://peek-robot.github.io/.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0560 - PEEK - Guiding and Minimal Image Representations for Zero-Shot Generalization of Robot Manipulation Policies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jesse Zhang, Marius Memmel, Kevin Kim, Dieter Fox, Jesse Thomason, Fabio Ramos, Erdem Bıyık, Abhishek Gupta, Anqi Li

