---
doc_type: short
full_text: sources/1532 - Prime Once, then Reprogram Locally - An Efficient Alternative to Black-Box Service Model Adaptation.md
---

# 1532. Prime Once, then Reprogram Locally: An Efficient Alternative to Black-Box Service Model Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Prime Once, then Reprogram Locally: An Efficient Alternative to Black-Box Service Model Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Prime_Once_then_Reprogram_Locally_An_Efficient_Alternative_to_Black-Box_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Prime_Once_then_Reprogram_Locally_An_Efficient_Alternative_to_Black-Box_CVPR_2026_paper.pdf

## Abstract-backed summary

Adapting closed-box service models (i.e., APIs) for target tasks typically relies on reprogramming
via Zeroth-Order Optimization (ZOO). However, this standard strategy is known for extensive, costly
API calls and often suffers from slow, unstable optimization. Furthermore, we observe that this
paradigm faces new challenges with modern APIs (e.g., GPT-4o). These models can be less sensitive to
the input perturbations ZOO relies on, thereby hindering performance gains. To address these
limitations, we propose an Alternative efficient Reprogramming approach for Service models (AReS).
Instead of direct, continuous closed-box optimization, AReS initiates a single-pass interaction with
the service API to prime an amenable local pre-trained encoder. This priming stage trains only a
lightweight layer on top of the local encoder, making it highly receptive to the subsequent
glass-box (white-box) reprogramming stage performed directly on the local model. Consequently, all
subsequent adaptation and inference rely solely on this local proxy, eliminating all further API
costs. Experiments demonstrate AReS's effectiveness where prior ZOO-based methods struggle: on
GPT-4o, AReS achieves a +27.8% gain over the zero-shot baseline, a task where ZOO-based methods
provide little to no improvement. Broadly, across ten diverse datasets, AReS outperforms
state-of-the-art methods (+2.5% for VLMs, +15.6% for standard VMs) while reducing API calls by over
99.99%. AReS thus provides a robust and practical solution for adapting modern closed-box models.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1532 - Prime Once, then Reprogram Locally - An Efficient Alternative to Black-Box Service Model Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yunbei, Cai, Chengyi, Liu, Feng, Hamm, Jihun

