---
doc_type: short
full_text: sources/0997 - SPARR - Simulation-Based Policies with Asymmetric Real-World Residuals for Assembly.md
---

# 0997. SPARR: Simulation-Based Policies with Asymmetric Real-World Residuals for Assembly

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SPARR: Simulation-Based Policies with Asymmetric Real-World Residuals for Assembly
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.23253v1
- PDF: https://arxiv.org/pdf/2602.23253v1

## Abstract-backed summary

Robotic assembly presents a long-standing challenge due to its requirement for precise, contact-rich
manipulation. While simulation-based learning has enabled the development of robust assembly
policies, their performance often degrades when deployed in real-world settings due to the
sim-to-real gap. Conversely, real-world reinforcement learning (RL) methods avoid the sim-to-real
gap, but rely heavily on human supervision and lack generalization ability to environmental changes.
In this work, we propose a hybrid approach that combines a simulation-trained base policy with a
real-world residual policy to efficiently adapt to real-world variations. The base policy, trained
in simulation using low-level state observations and dense rewards, provides strong priors for
initial behavior. The residual policy, learned in the real world using visual observations and
sparse rewards, compensates for discrepancies in dynamics and sensor noise. Extensive real-world
experiments demonstrate that our method, SPARR, achieves near-perfect success rates across diverse
two-part assembly tasks. Compared to the state-of-the-art zero-shot sim-to-real methods, SPARR
improves success rates by 38.4% while reducing cycle time by 29.7%. Moreover, SPARR requires no
human expertise, in contrast to the state-of-the-art real-world RL approaches that depend heavily on
human supervision.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robotic-assembly|Robotic Assembly]]

## Source note

- [[sources/0997 - SPARR - Simulation-Based Policies with Asymmetric Real-World Residuals for Assembly]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yijie Guo, Iretiayo Akinola, Lars Johannsmeier, Hugo Hadfield, Abhishek Gupta, Yashraj Narang

