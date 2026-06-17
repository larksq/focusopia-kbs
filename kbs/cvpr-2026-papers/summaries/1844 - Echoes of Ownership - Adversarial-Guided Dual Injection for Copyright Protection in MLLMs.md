---
doc_type: short
full_text: sources/1844 - Echoes of Ownership - Adversarial-Guided Dual Injection for Copyright Protection in MLLMs.md
---

# 1844. Echoes of Ownership: Adversarial-Guided Dual Injection for Copyright Protection in MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Echoes of Ownership: Adversarial-Guided Dual Injection for Copyright Protection in MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_Echoes_of_Ownership_Adversarial-Guided_Dual_Injection_for_Copyright_Protection_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_Echoes_of_Ownership_Adversarial-Guided_Dual_Injection_for_Copyright_Protection_in_CVPR_2026_paper.pdf

## Abstract-backed summary

With the rapid deployment of multimodal large language models (MLLMs), disputes regarding model
ownership have become increasingly frequent, raising significant concerns about intellectual
property protection. In this paper, we propose a framework for generating copyright triggers for
MLLMs, enabling model publishers to embed verifiable ownership information into the model. The goal
is to construct trigger images that elicit ownership-related textual responses exclusively in
fine-tuned derivatives, while remaining inert in other non-derivative models. Our method constructs
a tracking trigger image by treating the image as a learnable tensor, performing adversarial
optimization with dual-injection of ownership-relevant semantic information. The first injection is
achieved by enforcing textual consistency between the output of an auxiliary MLLM and a predefined
ownership-relevant target text; the consistency loss is backpropagated to inject this
ownership-related information into the image. The second injection is performed at the
semantic-level by minimizing the distance between the CLIP features of the image and those of the
target text. Furthermore, we introduce an additional adversarial training stage involving the
auxiliary model. It is specifically trained to resist generating ownership-relevant target text,
thereby enhancing robustness in heavily fine-tuned derivative models. Extensive experiments
demonstrate the effectiveness of our dual-injection approach in tracking model lineage under various
fine-tuning and domain-shift scenarios.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/1844 - Echoes of Ownership - Adversarial-Guided Dual Injection for Copyright Protection in MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xia, Chengwei, Ma, Fan, Quan, Ruijie, Xu, Yunqiu, Zhan, Kun, Yang, Yi

