---
doc_type: short
full_text: sources/0202 - RAVEN - Resilient Aerial Navigation Via Open-Set Semantic Memory and Behavior Adaptation.md
---

# 0202. RAVEN: Resilient Aerial Navigation Via Open-Set Semantic Memory and Behavior Adaptation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RAVEN: Resilient Aerial Navigation Via Open-Set Semantic Memory and Behavior Adaptation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.23563v1
- PDF: https://arxiv.org/pdf/2509.23563v1

## Abstract-backed summary

Aerial outdoor semantic navigation requires robots to explore large, unstructured environments to
locate target objects. Recent advances in semantic navigation have demonstrated open-set object-goal
navigation in indoor settings, but these methods remain limited by constrained spatial ranges and
structured layouts, making them unsuitable for long-range outdoor search. While outdoor semantic
navigation approaches exist, they either rely on reactive policies based on current observations,
which tend to produce short-sighted behaviors, or precompute scene graphs offline for navigation,
limiting adaptability to online deployment. We present RAVEN, a 3D memory-based, behavior tree
framework for aerial semantic navigation in unstructured outdoor environments. It (1) uses a
spatially consistent semantic voxel-ray map as persistent memory, enabling long-horizon planning and
avoiding purely reactive behaviors, (2) combines short-range voxel search and long-range ray search
to scale to large environments, (3) leverages a large vision-language model to suggest auxiliary
cues, mitigating sparsity of outdoor targets. These components are coordinated by a behavior tree,
which adaptively switches behaviors for robust operation. We evaluate RAVEN in 10 photorealistic
outdoor simulation environments over 100 semantic tasks, encompassing single-object search,
multi-class, multi-instance navigation and sequential task changes. Results show RAVEN outperforms
baselines by 85.25% in simulation and demonstrate its real-world applicability through deployment on
an aerial robot in outdoor field tests.

## Key concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/have-demonstrated|Have Demonstrated]]
- [[concepts/open-world|Open World]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/0202 - RAVEN - Resilient Aerial Navigation Via Open-Set Semantic Memory and Behavior Adaptation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Seungchan Kim, Omar Alama, Dmytro Kurdydyk, John Keller, Nikhil Keetha, Wenshan Wang, Yonatan Bisk, Sebastian Scherer

