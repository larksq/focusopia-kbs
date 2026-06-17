---
doc_type: short
full_text: sources/1389 - WhisperNet - A Scalable Solution for Bandwidth-Efficient Collaboration.md
---

# 1389. WhisperNet: A Scalable Solution for Bandwidth-Efficient Collaboration

**Source type:** CVPR 2026 accepted paper
**Paper title:** WhisperNet: A Scalable Solution for Bandwidth-Efficient Collaboration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_WhisperNet_A_Scalable_Solution_for_Bandwidth-Efficient_Collaboration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_WhisperNet_A_Scalable_Solution_for_Bandwidth-Efficient_Collaboration_CVPR_2026_paper.pdf

## Abstract-backed summary

Collaborative perception is vital for autonomous driving yet remains constrained by tight
communication budgets. Earlier work reduced bandwidth by compressing full feature maps with
fixed-rate encoders, which adapts poorly to a changing environment, and it further evolved into
spatial selection methods that improve efficiency by focusing on salient regions, but this
object-centric approach often sacrifices global context, weakening holistic scene understanding. To
overcome these limitations, we introduce WhisperNet, a bandwidth-aware framework that proposes a
novel, receiver-centric paradigm for global coordination across agents. Senders generate lightweight
saliency metadata, while the receiver formulates a global request plan that dynamically budgets
feature contributions across agents and features, retrieving only the most informative features. A
collaborative feature routing module then aligns related messages before fusion to ensure structural
consistency.Extensive experiments show that WhisperNet achieves state-of-the-art performance,
improving AP@0.7 on OPV2V by 2.4% with only 0.5% of the communication cost. As a plug-and-play
component, it boosts strong baselines with merely 5% of full bandwidth while maintaining robustness
under localization noise. These results demonstrate that globally-coordinated allocation across what
and where to share is the key to achieving efficient collaborative perception.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/collaborative-perception|Collaborative Perception]]

## Source note

- [[sources/1389 - WhisperNet - A Scalable Solution for Bandwidth-Efficient Collaboration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Gong, Zhang, Chaokun, Zhao, Xinyan

