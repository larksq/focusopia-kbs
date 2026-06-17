---
doc_type: short
full_text: sources/1221 - Generate, Transfer, Adapt - Learning Functional Dexterous Grasping from a Single Human Demonstration.md
---

# 1221. Generate, Transfer, Adapt: Learning Functional Dexterous Grasping from a Single Human Demonstration

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Generate, Transfer, Adapt: Learning Functional Dexterous Grasping from a Single Human Demonstration
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.05243v1
- PDF: https://arxiv.org/pdf/2601.05243v1

## Abstract-backed summary

Functional grasping with dexterous robotic hands is a key capability for enabling tool use and
complex manipulation, yet progress has been constrained by two persistent bottlenecks: the scarcity
of large-scale datasets and the absence of integrated semantic and geometric reasoning in learned
models. In this work, we present CorDex, a framework that robustly learns dexterous functional
grasps of novel objects from synthetic data generated from just a single human demonstration. At the
core of our approach is a correspondence-based data engine that generates diverse, high-quality
training data in simulation. Based on the human demonstration, our data engine generates diverse
object instances of the same category, transfers the expert grasp to the generated objects through
correspondence estimation, and adapts the grasp through optimization. Building on the generated
data, we introduce a multimodal prediction network that integrates visual and geometric information.
By devising a local-global fusion module and an importance-aware sampling mechanism, we enable
robust and computationally efficient prediction of functional dexterous grasps. Through extensive
experiments across various object categories, we demonstrate that CorDex generalizes well to unseen
object instances and significantly outperforms state-of-the-art baselines.

## Key concepts

- [[concepts/dexterous-grasping|Dexterous Grasping]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/has-been|Has Been]]
- [[concepts/high-quality|High Quality]]

## Source note

- [[sources/1221 - Generate, Transfer, Adapt - Learning Functional Dexterous Grasping from a Single Human Demonstration]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xingyi He, Adhitya Polavaram, Yunhao Cao, Om Deshmukh, Tianrui Wang, Xiaowei Zhou, Kuan Fang

