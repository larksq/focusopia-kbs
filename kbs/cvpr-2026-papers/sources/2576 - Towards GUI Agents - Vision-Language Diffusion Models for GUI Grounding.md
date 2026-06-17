---
doc_type: source
venue: CVPR 2026
paper_index: 2576
---

# 2576. Towards GUI Agents: Vision-Language Diffusion Models for GUI Grounding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kumbhar_Towards_GUI_Agents_Vision-Language_Diffusion_Models_for_GUI_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kumbhar_Towards_GUI_Agents_Vision-Language_Diffusion_Models_for_GUI_Grounding_CVPR_2026_paper.pdf
- Authors: Kumbhar, Shrinidhi, Liao, Haofu, Appalaraju, Srikar, Singh, Kunwar Yashraj
- Local PDF: not downloaded

## Linked summary

- [[summaries/2576 - Towards GUI Agents - Vision-Language Diffusion Models for GUI Grounding]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/gui-agents|GUI Agents]]
- [[concepts/gui-grounding|GUI Grounding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Autoregressive (AR) vision-language models (VLMs) have long dominated multimodal understanding,
reasoning, and graphical user interface (GUI) grounding. Recently, discrete diffusion
vision-language models (DVLMs) have shown strong performance in multimodal reasoning, offering
bidirectional attention, parallel token generation, and iterative refinement. However, their
potential for GUI grounding remains unexplored. In this work, we evaluate whether discrete DVLMs can
serve as a viable alternative to AR models for GUI grounding. We adapt LLaDA-V for single-turn
action and bounding-box prediction, framing the task as text generation from multimodal input. To
better capture the hierarchical structure of bounding-box geometry, we propose a hybrid masking
schedule that combines linear and deterministic masking, improving grounding accuracy by up to 6.1
points in Step Success Rate (SSR) over the GUI-adapted LLaDA-V trained with linear masking.
Evaluations on four datasets spanning web, desktop, and mobile interfaces show that the adapted
diffusion model with hybrid masking consistently outperforms the linear-masked variant and performs
competitively with autoregressive counterparts despite limited pretraining. Systematic ablations
reveal that increasing diffusion steps, generation length, and block length improves accuracy but
also increases latency, with accuracy plateauing beyond a certain number of diffusion steps.
Expanding the training data with diverse GUI domains further reduces latency by about 1.3 seconds
and improves grounding accuracy by an average of 20 points across benchmarks. These results
demonstrate that discrete DVLMs are a promising modeling framework for GUI grounding and represent
an important step toward diffusion-based GUI agents.

