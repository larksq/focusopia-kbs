---
doc_type: short
full_text: sources/0224 - Training High-Level Schedulers with Execution-Feedback Reinforcement Learning for Long-Horizon GUI Automation.md
---

# 0224. Training High-Level Schedulers with Execution-Feedback Reinforcement Learning for Long-Horizon GUI Automation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Training High-Level Schedulers with Execution-Feedback Reinforcement Learning for Long-Horizon GUI Automation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_Training_High-Level_Schedulers_with_Execution-Feedback_Reinforcement_Learning_for_Long-Horizon_GUI_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_Training_High-Level_Schedulers_with_Execution-Feedback_Reinforcement_Learning_for_Long-Horizon_GUI_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid development of large vision-language model (VLM) has greatly promoted the research of GUI
agent. However, GUI agents still face significant challenges in handling long-horizon tasks. First,
single-agent models struggle to balance high-level capabilities and low-level execution capability,
facing prevalent issues of responsibility coupling and capability conflicts. Second, agents lack
awareness of the task state, leading to progress loss in long-horizon tasks. To address these
challenges, we propose a staged execution-feedback reinforcement learning algorithm. Unlike training
a unified policy model, we focus on training high-level scheduling models. Specifically, we propose
and train two agents: a Coordinator, responsible for the strategic planning and task decomposition;
and a State Tracker, responsible for context compression and information management to maintain the
task's state and coherence. Based on this, we built the Coordinator-Executor-State Tracker (CES)
multi-agent framework, which can be integrated with any low-level Executor model, assisting the
Executor in solving long-horizon tasks through task scheduling and state management. Experiments on
long-horizon task benchmarks demonstrate that CES significantly enhances the system's planning and
state management capabilities. Furthermore, analysis confirms that our trained high-level scheduling
module is a generalizable, plug-and-play module that significantly enhances the long-horizon
capabilities of various Executors.

## Key concepts

- [[concepts/gui-agents|GUI Agents]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0224 - Training High-Level Schedulers with Execution-Feedback Reinforcement Learning for Long-Horizon GUI Automation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deng, Zehao, Ju, Tianjie, Wu, Zheng, Zhang, Zhuosheng, Liu, Gongshen

