---
doc_type: source
venue: CVPR 2026
paper_index: 3779
---

# 3779. TeamHOI: Learning a Unified Policy for Cooperative Human-Object Interactions with Any Team Size

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lionar_TeamHOI_Learning_a_Unified_Policy_for_Cooperative_Human-Object_Interactions_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lionar_TeamHOI_Learning_a_Unified_Policy_for_Cooperative_Human-Object_Interactions_with_CVPR_2026_paper.pdf
- Authors: Lionar, Stefan, Lee, Gim Hee
- Local PDF: not downloaded

## Linked summary

- [[summaries/3779 - TeamHOI - Learning a Unified Policy for Cooperative Human-Object Interactions with Any Team Size]]

## Concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]

## Abstract

Physics-based humanoid control has achieved remarkable progress in enabling realistic and
high-performing single-agent behaviors, yet extending these capabilities to cooperative human-object
interaction (HOI) remains challenging. We present TeamHOI, a framework that enables a single
decentralized policy to handle cooperative HOIs across any number of cooperating agents. Each agent
operates using local observations while attending to other teammates through a Transformer-based
policy network with teammate tokens, allowing scalable coordination across variable team sizes. To
enforce motion realism while addressing the scarcity of cooperative HOI data, we further introduce a
masked Adversarial Motion Prior (AMP) strategy that uses single-human reference motions while
masking object-interacting body parts during training. The masked regions are then guided through
task rewards to produce diverse and physically plausible cooperative behaviors. We evaluate TeamHOI
on a challenging cooperative carrying task involving two to eight humanoid agents and varied object
geometries. Finally, to promote stable carrying, we design a team-size- and shape-agnostic formation
reward. TeamHOI achieves high success rates and demonstrates coherent cooperation across diverse
configurations with a single policy.

