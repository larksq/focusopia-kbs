---
doc_type: short
full_text: sources/2298 - Beyond Top Activations - Efficient and Reliable Crowdsourced Evaluation of Automated Interpretability.md
---

# 2298. Beyond Top Activations: Efficient and Reliable Crowdsourced Evaluation of Automated Interpretability

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Top Activations: Efficient and Reliable Crowdsourced Evaluation of Automated Interpretability
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Oikarinen_Beyond_Top_Activations_Efficient_and_Reliable_Crowdsourced_Evaluation_of_Automated_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Oikarinen_Beyond_Top_Activations_Efficient_and_Reliable_Crowdsourced_Evaluation_of_Automated_CVPR_2026_paper.pdf

## Abstract-backed summary

Interpreting individual neurons or directions in activation space is an important topic in
mechanistic interpretability. Numerous automated interpretability methods have been proposed to
generate such explanations, but it remains unclear how reliable these explanations are, and which
methods produce the most accurate descriptions. While crowd-sourced evaluations are commonly used,
existing pipelines are noisy, costly, and typically assess only the highest-activating inputs,
leading to unreliable results. In this paper, we introduce two techniques to enable cost-effective
and accurate crowdsourced evaluation of automated interpretability methods beyond top activating
inputs. First, we propose Model-Guided Importance Sampling (MG-IS) to select the most informative
inputs to show human raters. In our experiments, we show this reduces the number of inputs needed to
reach the same evaluation accuracy by 13x. Second, we address label noise in crowd-sourced ratings
through Bayesian Rating Aggregation (BRAgg), which allows us to reduce the number of ratings per
input required to overcome noise by 3x. Together, these techniques reduce the evaluation cost by
40x, making large-scale evaluation feasible. Finally, we use our methods to conduct a large scale
crowd-sourced study comparing recent automated interpretability methods for vision networks.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/federated-learning|Federated Learning]]

## Source note

- [[sources/2298 - Beyond Top Activations - Efficient and Reliable Crowdsourced Evaluation of Automated Interpretability]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Oikarinen, Tuomas, Yan, Ge, Kulkarni, Akshay, Weng, Tsui-Wei

