---
doc_type: short
full_text: sources/1001 - GIFT - Generalizing Intent for Flexible Test-Time Rewards.md
---

# 1001. GIFT: Generalizing Intent for Flexible Test-Time Rewards

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GIFT: Generalizing Intent for Flexible Test-Time Rewards
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.22574v1
- PDF: https://arxiv.org/pdf/2603.22574v1

## Abstract-backed summary

Robots learn reward functions from user demonstrations, but these rewards often fail to generalize
to new environments. This failure occurs because learned rewards latch onto spurious correlations in
training data rather than the underlying human intent that demonstrations represent. Existing
methods leverage visual or semantic similarity to improve robustness, yet these surface-level cues
often diverge from what humans actually care about. We present Generalizing Intent for Flexible
Test-Time Rewards (GIFT), a framework that grounds reward generalization in human intent rather than
surface cues. GIFT leverages language models to infer high-level intent from user demonstrations by
contrasting preferred with non-preferred behaviors. At deployment, GIFT maps novel test states to
behaviorally equivalent training states via intent-conditioned similarity, enabling learned rewards
to generalize across distribution shifts without retraining. We evaluate GIFT on tabletop
manipulation tasks with new objects and layouts. Across four simulated tasks with over 50 unseen
objects, GIFT consistently outperforms visual and semantic similarity baselines in test-time
pairwise win rate and state-alignment F1 score. Real-world experiments on a 7-DoF Franka Panda robot
demonstrate that GIFT reliably transfers to physical settings. Further discussion can be found at
https://mit-clear-lab.github.io/GIFT/

## Key concepts

- [[concepts/high-level|High Level]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/often-fail|Often Fail]]
- [[concepts/time-consuming|Time Consuming]]

## Source note

- [[sources/1001 - GIFT - Generalizing Intent for Flexible Test-Time Rewards]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Fin Amin, Nathaniel Dennler, Andreea Bobu

