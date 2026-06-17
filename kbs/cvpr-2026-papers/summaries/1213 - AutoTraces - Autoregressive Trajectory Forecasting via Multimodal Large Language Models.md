---
doc_type: short
full_text: sources/1213 - AutoTraces - Autoregressive Trajectory Forecasting via Multimodal Large Language Models.md
---

# 1213. AutoTraces: Autoregressive Trajectory Forecasting via Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** AutoTraces: Autoregressive Trajectory Forecasting via Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_AutoTraces_Autoregressive_Trajectory_Forecasting_via_Multimodal_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_AutoTraces_Autoregressive_Trajectory_Forecasting_via_Multimodal_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

We present AutoTraces, an autoregressive vision-language-trajectory model for robot trajectory
forecasting in humam-populated environments, which harnesses the inherent reasoning capabilities of
large language models (LLMs) to model complex human behaviors. In contrast to prior works that rely
solely on textual representations, our key innovation lies in a novel trajectory tokenization
scheme, which represents physical waypoints as discrete tokens, seamlessly integrated into the LLM's
space through a lightweight encoder-decoder architecture. This design preserves the LLM's native
autoregressive generation mechanism while extending it to physical coordinate spaces, facilitates
modeling of long-term interactions in trajectory data. We further introduce an automated
chain-of-thought (CoT) generation mechanism that leverages a multimodal LLM to infer spatio-temporal
relationships from visual observations and trajectory data, eliminating reliance on manual
annotation. Through a two-stage training strategy, our AutoTraces achieves SOTA forecasting
accuracy, particularly in long-horizon prediction, while exhibiting strong cross-scene
generalization and supporting flexible-length forecasting.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1213 - AutoTraces - Autoregressive Trajectory Forecasting via Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Teng, Lu, Yanting, Wang, Ruize

