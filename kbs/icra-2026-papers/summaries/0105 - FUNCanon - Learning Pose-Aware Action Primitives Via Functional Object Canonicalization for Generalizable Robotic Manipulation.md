---
doc_type: short
full_text: sources/0105 - FUNCanon - Learning Pose-Aware Action Primitives Via Functional Object Canonicalization for Generalizable Robotic Manipulation.md
---

# 0105. FUNCanon: Learning Pose-Aware Action Primitives Via Functional Object Canonicalization for Generalizable Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** FUNCanon: Learning Pose-Aware Action Primitives Via Functional Object Canonicalization for Generalizable Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.19102v2
- PDF: https://arxiv.org/pdf/2509.19102v2

## Abstract-backed summary

General-purpose robotic skills from end-to-end demonstrations often leads to task-specific policies
that fail to generalize beyond the training distribution. Therefore, we introduce FunCanon, a
framework that converts long-horizon manipulation tasks into sequences of action chunks, each
defined by an actor, verb, and object. These chunks focus policy learning on the actions themselves,
rather than isolated tasks, enabling compositionality and reuse. To make policies pose-aware and
category-general, we perform functional object canonicalization for functional alignment and
automatic manipulation trajectory transfer, mapping objects into shared functional frames using
affordance cues from large vision language models. An object centric and action centric diffusion
policy FuncDiffuser trained on this aligned data naturally respects object affordances and poses,
simplifying learning and improving generalization ability. Experiments on simulated and real-world
benchmarks demonstrate category-level generalization, cross-task behavior reuse, and robust sim2real
deployment, showing that functional canonicalization provides a strong inductive bias for scalable
imitation learning in complex manipulation domains. Details of the demo and supplemental material
are available on our project website https://sites.google.com/view/funcanon.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0105 - FUNCanon - Learning Pose-Aware Action Primitives Via Functional Object Canonicalization for Generalizable Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hongli Xu, Lei Zhang, Xiaoyue Hu, Boyang Zhong, Kaixin Bai, Zoltán-Csaba Márton, Zhenshan Bing, Zhaopeng Chen, Alois Christian Knoll, Jianwei Zhang

