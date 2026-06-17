---
doc_type: short
full_text: sources/2621 - RoboAgent - Chaining Basic Capabilities for Embodied Task Planning.md
---

# 2621. RoboAgent: Chaining Basic Capabilities for Embodied Task Planning

**Source type:** CVPR 2026 accepted paper
**Paper title:** RoboAgent: Chaining Basic Capabilities for Embodied Task Planning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_RoboAgent_Chaining_Basic_Capabilities_for_Embodied_Task_Planning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_RoboAgent_Chaining_Basic_Capabilities_for_Embodied_Task_Planning_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper focuses on embodied task planning, where an agent acquires visual observations from the
environment and executes atomic actions to accomplish a given task. Although recent Vision-Language
Models (VLMs) have achieved impressive results in multimodal understanding and reasoning, their
performance remains limited when applied to embodied planning that involves multi-turn interaction,
long-horizon reasoning, and extended context analysis. To bridge this gap, we propose RoboAgent, a
capability-driven planning pipeline in which the model actively invokes different sub-capabilities.
Each capability maintains its own context, and produces intermediate reasoning results or interacts
with the environment according to the query given by a scheduler. This framework decomposes complex
planning into a sequence of basic vision-language problems that VLMs can better address, enabling a
more transparent and controllable reasoning process. The scheduler and all capabilities are
implemented with a single VLM, without relying on external tools. To train this VLM, we adopt a
multi-stage paradigm that consists of: (1) behavior cloning with expert plans, (2) DAgger training
using trajectories collected by the model, and (3) reinforcement learning guided by an expert
policy. Across these stages, we exploit the internal information of the environment simulator to
construct high-quality supervision for each capability, and we further introduce augmented and
synthetic data to enhance the model's performance in more diverse scenarios. Extensive experiments
on widely used embodied task planning benchmarks validate the effectiveness of the proposed
approach.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2621 - RoboAgent - Chaining Basic Capabilities for Embodied Task Planning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Peiran, Zheng, Jiaqi, Mu, Yadong

