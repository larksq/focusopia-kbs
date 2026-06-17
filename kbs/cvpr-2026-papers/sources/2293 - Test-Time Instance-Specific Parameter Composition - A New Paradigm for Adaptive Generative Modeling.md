---
doc_type: source
venue: CVPR 2026
paper_index: 2293
---

# 2293. Test-Time Instance-Specific Parameter Composition: A New Paradigm for Adaptive Generative Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tran_Test-Time_Instance-Specific_Parameter_Composition_A_New_Paradigm_for_Adaptive_Generative_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tran_Test-Time_Instance-Specific_Parameter_Composition_A_New_Paradigm_for_Adaptive_Generative_CVPR_2026_paper.pdf
- Authors: Tran, Minh-Tuan, Le, Xuan-May, Tran, Quan Hung, Harandi, Mehrtash, Phung, Dinh, Le, Trung
- Local PDF: not downloaded

## Linked summary

- [[summaries/2293 - Test-Time Instance-Specific Parameter Composition - A New Paradigm for Adaptive Generative Modeling]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Abstract

Existing generative models, such as diffusion and auto-regressive networks, are inherently static,
relying on a fixed set of pretrained parameters to handle all inputs. In contrast, humans flexibly
adapt their internal generative representations to each perceptual or imaginative context. Inspired
by this capability, we introduce Composer, a new paradigm for adaptive generative modeling based on
test-time instance-specific parameter composition. Composer generates input-conditioned parameter
adaptations at inference time, which are injected into the pretrained model's weights, enabling
per-input specialization without fine-tuning or retraining. Adaptation occurs once prior to
multi-step generation, yielding higher-quality, context-aware outputs with minimal computational and
memory overhead. Experiments show that Composer substantially improves performance across diverse
generative models and use cases, including lightweight/quantized models and test-time scaling. By
leveraging input-aware parameter composition, Composer establishes a new paradigm for designing
generative models that dynamically adapt to each input, moving beyond static parameterization. The
code will be available at https://github.com/tmtuan1307/Composer.

