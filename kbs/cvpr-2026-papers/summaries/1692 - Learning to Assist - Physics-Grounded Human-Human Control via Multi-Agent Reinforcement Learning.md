---
doc_type: short
full_text: sources/1692 - Learning to Assist - Physics-Grounded Human-Human Control via Multi-Agent Reinforcement Learning.md
---

# 1692. Learning to Assist: Physics-Grounded Human-Human Control via Multi-Agent Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Assist: Physics-Grounded Human-Human Control via Multi-Agent Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shibata_Learning_to_Assist_Physics-Grounded_Human-Human_Control_via_Multi-Agent_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shibata_Learning_to_Assist_Physics-Grounded_Human-Human_Control_via_Multi-Agent_Reinforcement_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Humanoid robotics has strong potential to transform daily service and caregiving applications.
Although recent advances in general motion tracking within physics engines (GMT) have enabled
virtual characters and humanoid robots to reproduce a broad range of human motions, these behaviors
are primarily limited to contact-less social interactions or isolated movements. Assistive
scenarios, by contrast, require continuous awareness of a human partner and rapid adaptation to
their evolving posture and dynamics. In this paper, we formulate the imitation of closely
interacting, force-exchanging human-human motion sequences as a multi-agent reinforcement learning
problem. We jointly train partner-aware policies for both the supporter (assistant) agent and the
recipient agent in a physics simulator to track assistive motion references. To make this problem
tractable, we introduce a partner policies initialization scheme that transfers priors from
single-human motion-tracking controllers, greatly improving exploration. We further propose dynamic
reference retargeting and contact-promoting reward, which adapt the assistant's reference motion to
the recipient's real-time pose and encourage physically meaningful support. We show that \model is
the first method capable of successfully tracking assistive interaction motions on established
benchmarks, demonstrating the benefits of a multi-agent RL formulation for physically grounded and
socially aware humanoid control.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/1692 - Learning to Assist - Physics-Grounded Human-Human Control via Multi-Agent Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shibata, Yuto, Yamazaki, Kashu, Jayanti, Lalit, Aoki, Yoshimitsu, Isogawa, Mariko, Fragkiadaki, Katerina

