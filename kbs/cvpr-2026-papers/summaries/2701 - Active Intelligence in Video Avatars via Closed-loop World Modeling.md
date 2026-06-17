---
doc_type: short
full_text: sources/2701 - Active Intelligence in Video Avatars via Closed-loop World Modeling.md
---

# 2701. Active Intelligence in Video Avatars via Closed-loop World Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Active Intelligence in Video Avatars via Closed-loop World Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Active_Intelligence_in_Video_Avatars_via_Closed-loop_World_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Active_Intelligence_in_Video_Avatars_via_Closed-loop_World_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Current video avatar generation methods excel at identity preservation and motion alignment but lack
genuine agency--they cannot autonomously pursue long-term goals through adaptive environmental
interaction. We address this by introducing L-IVA (Long-horizon Interactive Visual Avatar), a task
and benchmark for evaluating goal-directed planning in stochastic generative environments, and ORCA
(Online Reasoning and Cognitive Architecture), the first framework enabling active intelligence in
video avatars. ORCA embodies Internal World Model (IWM) capabilities through two key innovations:
(1) a closed-loop OTAR cycle (Observe-Think-Act-Reflect) that maintains robust state tracking under
generative uncertainty by continuously verifying predicted outcomes against actual generations, and
(2) a hierarchical dual-system architecture where System 2 performs strategic reasoning with state
prediction while System 1 translates abstract plans into precise, model-specific action captions. By
formulating avatar control as a POMDP and implementing continuous belief updating with outcome
verification, ORCA enables autonomous multi-step task completion in open-domain scenarios. Extensive
experiments demonstrate that ORCA significantly outperforms open-loop and non-reflective baselines
in task success rate and behavioral coherence, validating our IWM-inspired design for advancing
video avatar intelligence from passive animation to active, goal-oriented behavior.

## Key concepts

- [[concepts/avatar-generation|Avatar Generation]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2701 - Active Intelligence in Video Avatars via Closed-loop World Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Xuanhua, Yang, Tianyu, Cao, Ke, Wu, Ruiqi, Meng, Cheng, Zhang, Yong, Kang, Zhuoliang, Wei, Xiaoming, Chen, Qifeng

