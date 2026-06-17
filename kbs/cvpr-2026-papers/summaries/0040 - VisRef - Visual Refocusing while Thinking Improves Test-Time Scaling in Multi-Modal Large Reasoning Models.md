---
doc_type: short
full_text: sources/0040 - VisRef - Visual Refocusing while Thinking Improves Test-Time Scaling in Multi-Modal Large Reasoning Models.md
---

# 0040. VisRef: Visual Refocusing while Thinking Improves Test-Time Scaling in Multi-Modal Large Reasoning Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** VisRef: Visual Refocusing while Thinking Improves Test-Time Scaling in Multi-Modal Large Reasoning Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ghosal_VisRef_Visual_Refocusing_while_Thinking_Improves_Test-Time_Scaling_in_Multi-Modal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ghosal_VisRef_Visual_Refocusing_while_Thinking_Improves_Test-Time_Scaling_in_Multi-Modal_CVPR_2026_paper.pdf

## Abstract-backed summary

Advances in large reasoning models have shown strong performance on complex reasoning tasks by
scaling test-time compute through extended inference-time thinking. However, recent studies observe
that in vision-dependent tasks, extended textual reasoning at inference time can often degrade
performance as models progressively lose attention to visual tokens, increasingly relying on textual
priors alone. To address this, prior works used reinforcement learning (RL)-based fine-tuning to
route visual tokens or employ refocusing mechanisms during reasoning. While effective, these methods
are computationally expensive, requiring large-scale data generation and policy optimization. To
leverage the benefits of inference-time compute without additional RL fine-tuning, we propose
VisRef, a visually grounded test-time scaling framework. Our key idea is to actively guide the
reasoning process through re-injecting a coreset of visual tokens that are semantically relevant to
the reasoning context yet diverse and globally representative of the image for more grounded
multi-modal reasoning. Experiments on three visual reasoning benchmarks with state-of-the-art
multi-modal large reasoning models demonstrate that under fixed inference-time compute budgets,
VisRef consistently outperforms existing test-time scaling approaches by up to 6.4%.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/0040 - VisRef - Visual Refocusing while Thinking Improves Test-Time Scaling in Multi-Modal Large Reasoning Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ghosal, Soumya Suvra, Kim, Youngeun, Li, Zhuowei, Chaudhry, Ritwick, Xu, Linghan, Zhang, Hongjing, Zablocki, Jakub, Xing, Yifan, Zhang, Qin

