---
doc_type: short
full_text: sources/0280 - Reliable Policy Transfer for Safety-Aware End-to-End Driving with Deep Reinforcement Learning.md
---

# 0280. Reliable Policy Transfer for Safety-Aware End-to-End Driving with Deep Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reliable Policy Transfer for Safety-Aware End-to-End Driving with Deep Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Borhan_Reliable_Policy_Transfer_for_Safety-Aware_End-to-End_Driving_with_Deep_Reinforcement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Borhan_Reliable_Policy_Transfer_for_Safety-Aware_End-to-End_Driving_with_Deep_Reinforcement_CVPR_2026_paper.pdf

## Abstract-backed summary

End-to-End (E2E) Reinforcement Learning (RL) for autonomous driving still struggles with safety and
generalization under distribution shift, as perception-heavy encoders, sparse rewards, and ad hoc
uncertainty handling yield brittle closed-loop behavior. This work introduces a unified Deep RL
(DRL) framework built around a control-layer reliability interface where the same uncertainty signal
informs relational attention, gates policy entropy, and regularizes transfer alignment. An
ego-centric relational graph encodes agent influence via uncertainty-weighted attention over
kinematics, lane geometry, and semantics, producing a compact control state. A multi-objective
differentiable reward shapes safety, progress, and comfort with an uncertainty term. Aleatoric and
epistemic uncertainty, captured through per-edge heteroscedastic variance and a critic ensemble,
modulate policy entropy for risk-aware exploration. A causal-semantic transfer objective aligns
actions, attention, and uncertainty statistics across domains with meta-learned initialization for
few-shot adaptation. In closed-loop urban driving across varied towns, traffic, and weather, the
framework improves success rate, reduces infractions, and achieves higher time-to-conflict combined
with lower lateral deviation over strong baselines.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/motion-planning|Motion Planning]]

## Source note

- [[sources/0280 - Reliable Policy Transfer for Safety-Aware End-to-End Driving with Deep Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Borhan, Uddin Md., Raza, Arif, Lin, Zhiliang, Wang, Lu, Li, Jianqiang, Chen, Jie

