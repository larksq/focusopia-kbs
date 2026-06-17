---
doc_type: short
full_text: sources/1198 - Temporal Action Representation Learning for Tactical Resource Control and Subsequent Maneuver Generation.md
---

# 1198. Temporal Action Representation Learning for Tactical Resource Control and Subsequent Maneuver Generation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Temporal Action Representation Learning for Tactical Resource Control and Subsequent Maneuver Generation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.18716v1
- PDF: https://arxiv.org/pdf/2602.18716v1

## Abstract-backed summary

Autonomous robotic systems should reason about resource control and its impact on subsequent
maneuvers, especially when operating with limited energy budgets or restricted sensing.
Learning-based control is effective in handling complex dynamics and represents the problem as a
hybrid action space unifying discrete resource usage and continuous maneuvers. However, prior works
on hybrid action space have not sufficiently captured the causal dependencies between resource usage
and maneuvers. They have also overlooked the multi-modal nature of tactical decisions, both of which
are critical in fast-evolving scenarios. In this paper, we propose TART, a Temporal Action
Representation learning framework for Tactical resource control and subsequent maneuver generation.
TART leverages contrastive learning based on a mutual information objective, designed to capture
inherent temporal dependencies in resource-maneuver interactions. These learned representations are
quantized into discrete codebook entries that condition the policy, capturing recurring tactical
patterns and enabling multi-modal and temporally coherent behaviors. We evaluate TART in two domains
where resource deployment is critical: (i) a maze navigation task where a limited budget of discrete
actions provides enhanced mobility, and (ii) a high-fidelity air combat simulator in which an F-16
agent operates weapons and defensive systems in coordination with flight maneuvers. Across both
domains, TART consistently outperforms hybrid-action baselines, demonstrating its effectiveness in
leveraging limited resources and producing context-aware subsequent maneuvers.

## Key concepts

- [[concepts/action-space|Action Space]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/complex-dynamics|Complex Dynamics]]
- [[concepts/control-robotic|Control Robotic]]

## Source note

- [[sources/1198 - Temporal Action Representation Learning for Tactical Resource Control and Subsequent Maneuver Generation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hoseong Jung, Sungil Son, Daesol Cho, Jonghae Park, Changhyun Choi, H. Jin Kim

