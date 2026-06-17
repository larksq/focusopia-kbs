---
doc_type: short
full_text: sources/2617 - DRS-GUI - Dynamic Region Search for Training-Free GUI Grounding.md
---

# 2617. DRS-GUI: Dynamic Region Search for Training-Free GUI Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** DRS-GUI: Dynamic Region Search for Training-Free GUI Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_DRS-GUI_Dynamic_Region_Search_for_Training-Free_GUI_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_DRS-GUI_Dynamic_Region_Search_for_Training-Free_GUI_Grounding_CVPR_2026_paper.pdf

## Abstract-backed summary

GUI agents powered by Multimodal Large Language Models (MLLMs) have demonstrated impressive
capability in understanding and executing user instructions. However, accurately grounding
instruction-relevant elements from high-resolution screenshots cluttered with irrelevant UI
components remains challenging for existing approaches. Inspired by how humans dynamically adjust
their perceptual scope to locate task-related regions on complex screens, we propose DRS-GUI, a
training-free dynamic region search framework for GUI grounding that can be seamlessly integrated
into existing MLLMs. DRS-GUI introduces a lightweight UI Perceptor that performs three human-like
perceptual actions (Focus, Shift, and Scatter) to progressively explore the interface and generate
region proposals. To dynamically schedule these actions, we further design an Action Planner based
on Monte Carlo Tree Search (MCTS). A region quality reward is employed to evaluate and select the
highly instruction-relevant region, efficiently pruning redundant UI elements. Experiments
demonstrate that DRS-GUI yields a 14% improvement on ScreenSpot-Pro for general and GUI-specific
MLLMs (Qwen2.5-VL-7B and UGround-V1-7B), significantly enhancing grounding performance and
generalization.

## Key concepts

- [[concepts/gui-agents|GUI Agents]]
- [[concepts/gui-grounding|GUI Grounding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2617 - DRS-GUI - Dynamic Region Search for Training-Free GUI Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yichao, Shen, Huawen, Yu, Liu, Liu, Shiyu, Chen, Zeyu, Zhou, Yu

