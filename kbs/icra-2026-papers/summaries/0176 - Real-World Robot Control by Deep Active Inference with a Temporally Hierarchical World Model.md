---
doc_type: short
full_text: sources/0176 - Real-World Robot Control by Deep Active Inference with a Temporally Hierarchical World Model.md
---

# 0176. Real-World Robot Control by Deep Active Inference with a Temporally Hierarchical World Model

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Real-World Robot Control by Deep Active Inference with a Temporally Hierarchical World Model
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.01924v1
- PDF: https://arxiv.org/pdf/2512.01924v1

## Abstract-backed summary

Robots in uncertain real-world environments must perform both goal-directed and exploratory actions.
However, most deep learning-based control methods neglect exploration and struggle under
uncertainty. To address this, we adopt deep active inference, a framework that accounts for human
goal-directed and exploratory actions. Yet, conventional deep active inference approaches face
challenges due to limited environmental representation capacity and high computational cost in
action selection. We propose a novel deep active inference framework that consists of a world model,
an action model, and an abstract world model. The world model encodes environmental dynamics into
hidden state representations at slow and fast timescales. The action model compresses action
sequences into abstract actions using vector quantization, and the abstract world model predicts
future slow states conditioned on the abstract action, enabling low-cost action selection. We
evaluate the framework on object-manipulation tasks with a real-world robot. Results show that it
achieves high success rates across diverse manipulation tasks and switches between goal-directed and
exploratory actions in uncertain settings, while making action selection computationally tractable.
These findings highlight the importance of modeling multiple timescale dynamics and abstracting
actions and state transitions.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/low-cost|Low Cost]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0176 - Real-World Robot Control by Deep Active Inference with a Temporally Hierarchical World Model]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Kentaro Fujii, Shingo Murata

