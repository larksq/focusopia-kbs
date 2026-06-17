---
doc_type: short
full_text: sources/0173 - SGDrive - Scene-to-Goal Hierarchical World Cognition for Autonomous Driving.md
---

# 0173. SGDrive: Scene-to-Goal Hierarchical World Cognition for Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** SGDrive: Scene-to-Goal Hierarchical World Cognition for Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SGDrive_Scene-to-Goal_Hierarchical_World_Cognition_for_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SGDrive_Scene-to-Goal_Hierarchical_World_Cognition_for_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent end-to-end autonomous driving approaches have leveraged Vision-Language Models (VLMs) to
enhance planning capabilities in complex driving scenarios. However, VLMs are inherently trained as
generalist models, lacking specialized understanding of driving-specific reasoning in 3D space and
time. When applied to autonomous driving, these models struggle to establish structured
spatial-temporal representations that capture geometric relationships, scene context, and motion
patterns critical for safe trajectory planning.To address these limitations, we propose SGDrive, a
novel framework that explicitly structures the VLM's representation learning around driving-specific
knowledge hierarchies. Built upon a pre-trained VLM backbone, SGDrive decomposes driving
understanding into a scene-agent-goal hierarchy that mirrors human driving cognition: drivers first
perceive the overall environment (scene context), then attend to safety-critical agents and their
behaviors, and finally formulate short-term goals before executing actions. This hierarchical
decomposition provides the structured spatial-temporal representation that generalist VLMs lack,
integrating multi-level information into a compact yet comprehensive format for trajectory
planning.Extensive experiments on the NAVSIM benchmark demonstrate that SGDrive achieves
state-of-the-art performance among camera-only methods, validating the effectiveness of hierarchical
knowledge structuring for adapting generalist VLMs to autonomous driving.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/0173 - SGDrive - Scene-to-Goal Hierarchical World Cognition for Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jingyu, Wu, Junjie, Hu, Dongnan, Huang, Xiangkai, Sun, Bin, Hao, Zhihui, Lang, Xianpeng, Zhu, Xiatian, Zhang, Li

