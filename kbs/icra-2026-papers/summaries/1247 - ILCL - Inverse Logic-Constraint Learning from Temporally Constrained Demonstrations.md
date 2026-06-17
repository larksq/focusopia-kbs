---
doc_type: short
full_text: sources/1247 - ILCL - Inverse Logic-Constraint Learning from Temporally Constrained Demonstrations.md
---

# 1247. ILCL: Inverse Logic-Constraint Learning from Temporally Constrained Demonstrations

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ILCL: Inverse Logic-Constraint Learning from Temporally Constrained Demonstrations
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.11000v2
- PDF: https://arxiv.org/pdf/2507.11000v2

## Abstract-backed summary

We aim to solve the problem of temporal-constraint learning from demonstrations to reproduce
demonstration-like logic-constrained behaviors. Learning logic constraints is challenging due to the
combinatorially large space of possible specifications and the ill-posed nature of non-Markovian
constraints. To figure it out, we introduce a novel temporal-constraint learning method, which we
call inverse logic-constraint learning (ILCL). Our method frames ICL as a two-player zero-sum game
between 1) a genetic algorithm-based temporal-logic mining (GA-TL-Mining) and 2) logic-constrained
reinforcement learning (Logic-CRL). GA-TL-Mining efficiently constructs syntax trees for
parameterized truncated linear temporal logic (TLTL) without predefined templates. Subsequently,
Logic-CRL finds a policy that maximizes task rewards under the constructed TLTL constraints via a
novel constraint redistribution scheme. Our evaluations show ILCL outperforms state-of-the-art
baselines in learning and transferring TL constraints on four temporally constrained tasks. We also
demonstrate successful transfer to real-world peg-in-shallow-hole tasks.

## Key concepts

- [[concepts/challenging-due|Challenging Due]]
- [[concepts/constrained-environments|Constrained Environments]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/1247 - ILCL - Inverse Logic-Constraint Learning from Temporally Constrained Demonstrations]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Minwoo Cho, Jaehwi Jang, Daehyung Park

