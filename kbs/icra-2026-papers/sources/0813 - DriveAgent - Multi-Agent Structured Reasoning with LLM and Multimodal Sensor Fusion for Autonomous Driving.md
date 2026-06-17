---
doc_type: source
venue: ICRA 2026
paper_index: 813
---

# 0813. DriveAgent: Multi-Agent Structured Reasoning with LLM and Multimodal Sensor Fusion for Autonomous Driving

## Provenance

- arXiv: http://arxiv.org/abs/2505.02123v1
- PDF: https://arxiv.org/pdf/2505.02123v1
- Authors: Xinmeng Hou, Wuqi Wang, Long Yang, Hao Lin, Jinglun Feng, Haigen Min, Xiangmo Zhao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0813 - DriveAgent - Multi-Agent Structured Reasoning with LLM and Multimodal Sensor Fusion for Autonomous Driving]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/multi-agent|Multi Agent]]

## Abstract

We introduce DriveAgent, a novel multi-agent autonomous driving framework that leverages large
language model (LLM) reasoning combined with multimodal sensor fusion to enhance situational
understanding and decision-making. DriveAgent uniquely integrates diverse sensor
modalities-including camera, LiDAR, GPS, and IMU-with LLM-driven analytical processes structured
across specialized agents. The framework operates through a modular agent-based pipeline comprising
four principal modules: (i) a descriptive analysis agent identifying critical sensor data events
based on filtered timestamps, (ii) dedicated vehicle-level analysis conducted by LiDAR and vision
agents that collaboratively assess vehicle conditions and movements, (iii) environmental reasoning
and causal analysis agents explaining contextual changes and their underlying mechanisms, and (iv)
an urgency-aware decision-generation agent prioritizing insights and proposing timely maneuvers.
This modular design empowers the LLM to effectively coordinate specialized perception and reasoning
agents, delivering cohesive, interpretable insights into complex autonomous driving scenarios.
Extensive experiments on challenging autonomous driving datasets demonstrate that DriveAgent is
achieving superior performance on multiple metrics against baseline methods. These results validate
the efficacy of the proposed LLM-driven multi-agent sensor fusion framework, underscoring its
potential to substantially enhance the robustness and reliability of autonomous driving systems.

