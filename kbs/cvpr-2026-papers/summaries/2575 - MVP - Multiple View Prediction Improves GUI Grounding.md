---
doc_type: short
full_text: sources/2575 - MVP - Multiple View Prediction Improves GUI Grounding.md
---

# 2575. MVP: Multiple View Prediction Improves GUI Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** MVP: Multiple View Prediction Improves GUI Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_MVP_Multiple_View_Prediction_Improves_GUI_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_MVP_Multiple_View_Prediction_Improves_GUI_Grounding_CVPR_2026_paper.pdf

## Abstract-backed summary

GUI grounding, which translates natural language instructions into precise pixel coordinates, is
essential for developing practical GUI agents. However, we observe that existing grounding models
exhibit significant coordinate prediction instability--minor visual perturbations (e.g., cropping a
few pixels) can drastically alter predictions, flipping results between correct and incorrect. This
instability severely undermines model performance, especially for samples with high-resolution and
small UI elements. To address this issue, we propose Multi-View Prediction (MVP), a training-free
framework that enhances grounding performance through multi-view inference. Our key insight is that
while single-view predictions may be unstable, aggregating predictions from multiple carefully
cropped views can effectively distinguish correct coordinates from outliers. MVP comprises two
components: (1) Attention-Guided View Proposal, which derives diverse views guided by
instruction-to-image attention scores, and (2) Multi-Coordinates Clustering, which ensembles
predictions by selecting the centroid of the densest spatial cluster. Extensive experiments
demonstrate MVP's effectiveness across various models and benchmarks. Notably, on ScreenSpot-Pro,
MVP boosts UI-TARS-1.5-7B to 56.1%, GTA1-7B to 61.7%, Qwen3VL-8B-Instruct to 65.3%, and
Qwen3VL-32B-Instruct to 74.0%.

## Key concepts

- [[concepts/gui-agents|GUI Agents]]
- [[concepts/gui-grounding|GUI Grounding]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/2575 - MVP - Multiple View Prediction Improves GUI Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yunzhu, Pan, Zeyu, Zeng, Zhengwen, Shen, Shuheng, Meng, Changhua, Zhu, Linchao

