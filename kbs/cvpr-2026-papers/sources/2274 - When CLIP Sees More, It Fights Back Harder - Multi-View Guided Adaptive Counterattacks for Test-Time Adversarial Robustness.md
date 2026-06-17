---
doc_type: source
venue: CVPR 2026
paper_index: 2274
---

# 2274. When CLIP Sees More, It Fights Back Harder: Multi-View Guided Adaptive Counterattacks for Test-Time Adversarial Robustness

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_When_CLIP_Sees_More_It_Fights_Back_Harder_Multi-View_Guided_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_When_CLIP_Sees_More_It_Fights_Back_Harder_Multi-View_Guided_CVPR_2026_paper.pdf
- Authors: Kim, Sunoh, Um, Daeho
- Local PDF: not downloaded

## Linked summary

- [[summaries/2274 - When CLIP Sees More, It Fights Back Harder - Multi-View Guided Adaptive Counterattacks for Test-Time Adversarial Robustness]]

## Concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Abstract

Vision-language models such as CLIP have achieved remarkable zero-shot recognition capabilities, yet
their robustness against adversarial perturbations remains limited. Test-time counterattack (TTC)
was recently proposed to improve CLIP's robustness by perturbing an input image to steer it away
from a corrupted state during inference. However, TTC remains fragile under strong attacks because
its counterattack relies on a directly corrupted original view and employs a noise-driven
hard-gating scheme that cannot adapt to varying corruption severity. To address these limitations,
we introduce Multi-view guided Adaptive Counterattack (MAC), which performs counterattacks for
multi-view with corruption-aware soft weighting. Specifically, MAC first constructs augmented views
of an input image to obtain diverse embeddings. It then performs counterattacks to refine corrupted
embeddings of views. Next, MAC adaptively scales the counterattack intensity for each view based on
its estimated corruption degree. Finally, the adaptively counterattacked views are aggregated to
yield a robust final prediction. Extensive experiments across 20 datasets and diverse attack
scenarios demonstrate that MAC substantially improves robustness while preserving high inference
speed and memory efficiency with its tuning-free design. Our code is available at
https://github.com/sunoh-kim/MAC.

