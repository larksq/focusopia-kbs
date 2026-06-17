---
doc_type: short
full_text: sources/3284 - Open-Ended Instruction Realization with LLM-Enabled Multi-Planner Scheduling in Autonomous Vehicles.md
---

# 3284. Open-Ended Instruction Realization with LLM-Enabled Multi-Planner Scheduling in Autonomous Vehicles

**Source type:** CVPR 2026 accepted paper
**Paper title:** Open-Ended Instruction Realization with LLM-Enabled Multi-Planner Scheduling in Autonomous Vehicles
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Open-Ended_Instruction_Realization_with_LLM-Enabled_Multi-Planner_Scheduling_in_Autonomous_Vehicles_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Open-Ended_Instruction_Realization_with_LLM-Enabled_Multi-Planner_Scheduling_in_Autonomous_Vehicles_CVPR_2026_paper.pdf

## Abstract-backed summary

Most Human-Machine Interaction (HMI) research overlooks the maneuvering needs of passengers in
autonomous driving (AD). Natural language offers an intuitive interface, yet translating passenger
open-ended instructions into control signals--without sacrificing interpretability and
traceability--remains a challenge. This study proposes an instruction-realization framework that
leverages a large language model (LLM) to interpret instructions, generates executable scripts that
schedule multiple model predictive control (MPC)-based motion planners based on real-time feedback,
and converts planned trajectories into control signals. This scheduling-centric design decouples
semantic reasoning from vehicle control at different timescales, establishing a transparent,
traceable decision-making chain from high-level instructions to low-level actions. Due to the
absence of high-fidelity evaluation tools, this study introduces a benchmark for open-ended
instruction realization in a closed-loop setting. Comprehensive experiments reveal that the
framework significantly improves task-completion rates over instruction-realization baselines,
reduces LLM query costs, achieves safety and compliance on par with specialized AD approaches, and
exhibits considerable tolerance to LLM inference latency. For more qualitative illustrations and a
clearer understanding, please refer to Supplementary Material.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3284 - Open-Ended Instruction Realization with LLM-Enabled Multi-Planner Scheduling in Autonomous Vehicles]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Jiawei, Gong, Xun, Fang, Fen, Yang, Muli, Qu, Bohao, Hu, Yunfeng, Chen, Hong, Yang, Xulei, Guo, Qing

