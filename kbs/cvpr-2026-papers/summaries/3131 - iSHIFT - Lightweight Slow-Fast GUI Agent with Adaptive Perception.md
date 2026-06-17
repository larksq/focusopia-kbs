---
doc_type: short
full_text: sources/3131 - iSHIFT - Lightweight Slow-Fast GUI Agent with Adaptive Perception.md
---

# 3131. iSHIFT: Lightweight Slow-Fast GUI Agent with Adaptive Perception

**Source type:** CVPR 2026 accepted paper
**Paper title:** iSHIFT: Lightweight Slow-Fast GUI Agent with Adaptive Perception
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mehrotra_iSHIFT_Lightweight_Slow-Fast_GUI_Agent_with_Adaptive_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mehrotra_iSHIFT_Lightweight_Slow-Fast_GUI_Agent_with_Adaptive_Perception_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) show strong potential for interpreting and interacting with
complex, pixel-rich Graphical User Interface (GUI) environments. However, building agents that are
both efficient for high-level tasks and precise for fine-grained interactions remains challenging.
GUI agents must perform routine actions efficiently while also handling tasks that demand exact
visual grounding, yet existing approaches struggle when accuracy depends on identifying specific
interface elements. These MLLMs also remain large and cannot adapt their reasoning depth to the task
at hand. In this work, we introduce iSHIFT: Implicit Slow-fast Hybrid Inference with Flexible
Tokens, a lightweight agent that integrates latent thinking (implicit chain-of-thought) with a
perception control module. iSHIFT enables an MLLM to switch between a slow mode, which leverages
detailed visual grounding for high precision and a fast mode that uses global cues for efficiency.
Special perception tokens guide attention to relevant screen regions, allowing the model to decide
both how to reason and where to focus. Despite its compact 2.5B size, iSHIFT matches
state-of-the-art performance on multiple benchmark datasets.

## Key concepts

- [[concepts/gui-agents|GUI Agents]]
- [[concepts/gui-grounding|GUI Grounding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/3131 - iSHIFT - Lightweight Slow-Fast GUI Agent with Adaptive Perception]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mehrotra, Sarthak, Rebbapragada, Sairam VC, Bonthu, Mani, Balasubramanian, Vineeth N.

