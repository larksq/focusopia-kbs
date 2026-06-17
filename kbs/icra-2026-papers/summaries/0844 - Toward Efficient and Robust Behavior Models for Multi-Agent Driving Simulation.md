---
doc_type: short
full_text: sources/0844 - Toward Efficient and Robust Behavior Models for Multi-Agent Driving Simulation.md
---

# 0844. Toward Efficient and Robust Behavior Models for Multi-Agent Driving Simulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Toward Efficient and Robust Behavior Models for Multi-Agent Driving Simulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.05812v5
- PDF: https://arxiv.org/pdf/2512.05812v5

## Abstract-backed summary

Scalable multi-agent driving simulation requires behavior models that are both realistic and
computationally efficient. We address this by optimizing the behavior model that controls individual
traffic participants. To improve efficiency, we adopt an instance-centric scene representation,
where each traffic participant and map element is modeled in its own local coordinate frame. This
design enables efficient, viewpoint-invariant scene encoding and allows static map tokens to be
reused across simulation steps. To model interactions, we employ a query-centric symmetric context
encoder with relative positional encodings between local frames. We use Adversarial Inverse
Reinforcement Learning to learn the behavior model and propose an adaptive reward transformation
that automatically balances robustness and realism during training. Experiments demonstrate that our
approach scales efficiently with the number of tokens, significantly reducing training and inference
times, while outperforming several agent-centric baselines in terms of positional accuracy and
robustness.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/multi-agent|Multi Agent]]

## Source note

- [[sources/0844 - Toward Efficient and Robust Behavior Models for Multi-Agent Driving Simulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Fabian Konstantinidis, Moritz Sackmann, Ulrich Hofmann, Christoph Stiller

