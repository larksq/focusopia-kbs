---
doc_type: short
full_text: sources/0850 - SymSkill - Symbol and Skill Co-Invention for Data-Efficient and Reactive Long-Horizon Manipulation.md
---

# 0850. SymSkill: Symbol and Skill Co-Invention for Data-Efficient and Reactive Long-Horizon Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SymSkill: Symbol and Skill Co-Invention for Data-Efficient and Reactive Long-Horizon Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.01661v3
- PDF: https://arxiv.org/pdf/2510.01661v3

## Abstract-backed summary

Multi-step manipulation in dynamic environments remains challenging. Imitation learning (IL) is
reactive but lacks compositional generalization, since monolithic policies do not decide which skill
to reuse when scenes change. Classical task-and-motion planning (TAMP) offers compositionality, but
its high planning latency prevents real-time failure recovery. We introduce SymSkill, a unified
framework that jointly learns predicates, operators, and skills from unlabeled, unsegmented
demonstrations, combining compositional generalization with real-time recovery. Offline, SymSkill
learns symbolic abstractions and goal-oriented skills directly from demonstrations. Online, given a
conjunction of learned predicates, it uses a symbolic planner to compose and reorder skills to
achieve symbolic goals while recovering from failures at both the motion and symbolic levels in real
time. Coupled with a compliant controller, SymSkill supports safe execution under human and
environmental disturbances. In RoboCasa simulation, SymSkill executes 12 single-step tasks with 85%
success and composes them into multi-step plans without additional data. On a real Franka robot, it
learns from 5 minutes of play data and performs 12-step tasks from goal specifications. Code and
additional analysis are available at https://symskill.github.io/ .

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/long-horizon-tasks|Long Horizon Tasks]]

## Source note

- [[sources/0850 - SymSkill - Symbol and Skill Co-Invention for Data-Efficient and Reactive Long-Horizon Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yifei Simon Shao, Yuchen Zheng, Sunan Sun, Pratik Chaudhari, Vijay Kumar, Nadia Figueroa

