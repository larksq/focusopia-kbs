---
doc_type: short
full_text: sources/2552 - ShowUI-p - Flow-based Generative Models as GUI Dexterous Hands.md
---

# 2552. ShowUI-p: Flow-based Generative Models as GUI Dexterous Hands

**Source type:** CVPR 2026 accepted paper
**Paper title:** ShowUI-p: Flow-based Generative Models as GUI Dexterous Hands
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_ShowUI-p_Flow-based_Generative_Models_as_GUI_Dexterous_Hands_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_ShowUI-p_Flow-based_Generative_Models_as_GUI_Dexterous_Hands_CVPR_2026_paper.pdf

## Abstract-backed summary

Building intelligent agents capable of dexterous manipulation is essential for achieving human-like
automation in both robotics and digital environments. However, existing GUI agents rely on discrete
click predictions (x,y), which prohibits free-form, closed-loop trajectories (e.g. dragging a
progress bar) that require continuous, on-the-fly perception and adjustment. In this work, we
develop ShowUI-p, the first flow-based generative model as GUI dexterous hand, featuring the
following designs:(i) Unified Discrete-Continuous Actions, integrating discrete clicks and
continuous drags within a shared model, enabling flexible adaptation across diverse interaction
modes;(ii) Flow-based Action Generation for drag modeling, which predicts incremental cursor
adjustments from continuous visual observations via a lightweight action expert, ensuring smooth and
stable trajectories;(iii) Drag Training data and Benchmark, where we manually collect and synthesize
20K drag trajectories across five domains (e.g. PowerPoint, Adobe Premiere Pro), and introduce
ScreenDrag, a benchmark with comprehensive online and offline evaluation protocols for assessing GUI
agents' drag capabilities.Our experiments show that proprietary GUI agents still struggle on
ScreenDrag (e.g. Operator scores 13.27, and the best Gemini-2.5-CUA reaches 22.18). In contrast,
ShowUI-p achieves 26.98 with only 450M parameters, underscoring both the difficulty of the task and
the effectiveness of our approach. We hope this work advances GUI agents toward human-like dexterous
control in digital world.

## Key concepts

- [[concepts/computer-using-agents|Computer-Using Agents]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/gui-agents|GUI Agents]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/2552 - ShowUI-p - Flow-based Generative Models as GUI Dexterous Hands]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Siyuan, Lin, Kevin Qinghong, Shou, Mike Zheng

