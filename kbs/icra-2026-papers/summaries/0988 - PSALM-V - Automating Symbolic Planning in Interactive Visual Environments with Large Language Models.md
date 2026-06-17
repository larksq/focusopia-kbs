---
doc_type: short
full_text: sources/0988 - PSALM-V - Automating Symbolic Planning in Interactive Visual Environments with Large Language Models.md
---

# 0988. PSALM-V: Automating Symbolic Planning in Interactive Visual Environments with Large Language Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PSALM-V: Automating Symbolic Planning in Interactive Visual Environments with Large Language Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.20097v1
- PDF: https://arxiv.org/pdf/2506.20097v1

## Abstract-backed summary

We propose PSALM-V, the first autonomous neuro-symbolic learning system able to induce symbolic
action semantics (i.e., pre- and post-conditions) in visual environments through interaction.
PSALM-V bootstraps reliable symbolic planning without expert action definitions, using LLMs to
generate heuristic plans and candidate symbolic semantics. Previous work has explored using large
language models to generate action semantics for Planning Domain Definition Language (PDDL)-based
symbolic planners. However, these approaches have primarily focused on text-based domains or relied
on unrealistic assumptions, such as access to a predefined problem file, full observability, or
explicit error messages. By contrast, PSALM-V dynamically infers PDDL problem files and domain
action semantics by analyzing execution outcomes and synthesizing possible error explanations. The
system iteratively generates and executes plans while maintaining a tree-structured belief over
possible action semantics for each action, iteratively refining these beliefs until a goal state is
reached. Simulated experiments of task completion in ALFRED demonstrate that PSALM-V increases the
plan success rate from 37% (Claude-3.7) to 74% in partially observed setups. Results on two 2D game
environments, RTFM and Overcooked-AI, show that PSALM-V improves step efficiency and succeeds in
domain induction in multi-agent settings. PSALM-V correctly induces PDDL pre- and post-conditions
for real-world robot BlocksWorld tasks, despite low-level manipulation failures from the robot.

## Key concepts

- [[concepts/environments-however|Environments However]]
- [[concepts/environments-such|Environments Such]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/0988 - PSALM-V - Automating Symbolic Planning in Interactive Visual Environments with Large Language Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Wang Bill Zhu, Miaosen Chai, Ishika Singh, Robin Jia, Jesse Thomason

