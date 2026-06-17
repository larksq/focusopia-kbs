---
doc_type: short
full_text: sources/1521 - BAgger - Backwards Aggregation for Mitigating Drift in Autoregressive Video Diffusion Models.md
---

# 1521. BAgger: Backwards Aggregation for Mitigating Drift in Autoregressive Video Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** BAgger: Backwards Aggregation for Mitigating Drift in Autoregressive Video Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Po_BAgger_Backwards_Aggregation_for_Mitigating_Drift_in_Autoregressive_Video_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Po_BAgger_Backwards_Aggregation_for_Mitigating_Drift_in_Autoregressive_Video_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive video models are promising for world modeling via next-frame prediction, but they
suffer from exposure bias: a mismatch between training on clean contexts and inference on
self-generated frames, causing errors to compound and quality to drift over time. We introduce
Backwards Aggregation (BAgger), a self-supervised scheme that constructs corrective trajectories
from the model's own rollouts, teaching it to recover from its mistakes. Unlike prior approaches
that rely on few-step distillation and distribution-matching losses --which can hurt quality and
diversity -- BAgger trains with standard score or flow matching objectives, avoiding large teachers
and long-chain backpropagation through time. We instantiate BAgger on causal diffusion transformers
and evaluate on text-to-video, video extension, and multi-prompt generation, observing more stable
long-horizon motion and better visual consistency with reduced drift.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1521 - BAgger - Backwards Aggregation for Mitigating Drift in Autoregressive Video Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Po, Ryan, Chan, Eric Ryan, Chen, Changan, Wetzstein, Gordon

