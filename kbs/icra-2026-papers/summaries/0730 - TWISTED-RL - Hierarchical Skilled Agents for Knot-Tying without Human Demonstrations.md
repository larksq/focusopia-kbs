---
doc_type: short
full_text: sources/0730 - TWISTED-RL - Hierarchical Skilled Agents for Knot-Tying without Human Demonstrations.md
---

# 0730. TWISTED-RL: Hierarchical Skilled Agents for Knot-Tying without Human Demonstrations

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** TWISTED-RL: Hierarchical Skilled Agents for Knot-Tying without Human Demonstrations
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.14526v1
- PDF: https://arxiv.org/pdf/2602.14526v1

## Abstract-backed summary

Robotic knot-tying represents a fundamental challenge in robotics due to the complex interactions
between deformable objects and strict topological constraints. We present TWISTED-RL, a framework
that improves upon the previous state-of-the-art in demonstration-free knot-tying (TWISTED), which
smartly decomposed a single knot-tying problem into manageable subproblems, each addressed by a
specialized agent. Our approach replaces TWISTED's single-step inverse model that was learned via
supervised learning with a multi-step Reinforcement Learning policy conditioned on abstract
topological actions rather than goal states. This change allows more delicate topological state
transitions while avoiding costly and ineffective data collection protocols, thus enabling better
generalization across diverse knot configurations. Experimental results demonstrate that TWISTED-RL
manages to solve previously unattainable knots of higher complexity, including commonly used knots
such as the Figure-8 and the Overhand. Furthermore, the increase in success rates and drop in
planning time establishes TWISTED-RL as the new state-of-the-art in robotic knot-tying without human
demonstrations.

## Key concepts

- [[concepts/fundamental-challenge|Fundamental Challenge]]

## Source note

- [[sources/0730 - TWISTED-RL - Hierarchical Skilled Agents for Knot-Tying without Human Demonstrations]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Guy Freund, Tom Jurgenson, Matan Sudry, Erez Karpas

