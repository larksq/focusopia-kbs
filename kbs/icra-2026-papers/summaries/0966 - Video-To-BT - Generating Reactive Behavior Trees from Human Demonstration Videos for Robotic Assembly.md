---
doc_type: short
full_text: sources/0966 - Video-To-BT - Generating Reactive Behavior Trees from Human Demonstration Videos for Robotic Assembly.md
---

# 0966. Video-To-BT: Generating Reactive Behavior Trees from Human Demonstration Videos for Robotic Assembly

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Video-To-BT: Generating Reactive Behavior Trees from Human Demonstration Videos for Robotic Assembly
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.16611v1
- PDF: https://arxiv.org/pdf/2509.16611v1

## Abstract-backed summary

Modern manufacturing demands robotic assembly systems with enhanced flexibility and reliability.
However, traditional approaches often rely on programming tailored to each product by experts for
fixed settings, which are inherently inflexible to product changes and lack the robustness to handle
variations. As Behavior Trees (BTs) are increasingly used in robotics for their modularity and
reactivity, we propose a novel hierarchical framework, Video-to-BT, that seamlessly integrates
high-level cognitive planning with low-level reactive control, with BTs serving both as the
structured output of planning and as the governing structure for execution. Our approach leverages a
Vision-Language Model (VLM) to decompose human demonstration videos into subtasks, from which
Behavior Trees are generated. During the execution, the planned BTs combined with real-time scene
interpretation enable the system to operate reactively in the dynamic environment, while VLM-driven
replanning is triggered upon execution failure. This closed-loop architecture ensures stability and
adaptivity. We validate our framework on real-world assembly tasks through a series of experiments,
demonstrating high planning reliability, robust performance in long-horizon assembly tasks, and
strong generalization across diverse and perturbed conditions. Project website:
https://video2bt.github.io/video2bt_page/

## Key concepts

- [[concepts/approaches-often|Approaches Often]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/robotic-assembly|Robotic Assembly]]
- [[concepts/robotic-systems|Robotic Systems]]

## Source note

- [[sources/0966 - Video-To-BT - Generating Reactive Behavior Trees from Human Demonstration Videos for Robotic Assembly]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xiwei Zhao, Yiwei Wang, Yansong Wu, Fan Wu, Teng Sun, Zhonghua Miao, Sami Haddadin, Alois Knoll

