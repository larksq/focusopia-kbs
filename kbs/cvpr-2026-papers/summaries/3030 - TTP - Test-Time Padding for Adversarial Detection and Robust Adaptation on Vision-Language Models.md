---
doc_type: short
full_text: sources/3030 - TTP - Test-Time Padding for Adversarial Detection and Robust Adaptation on Vision-Language Models.md
---

# 3030. TTP: Test-Time Padding for Adversarial Detection and Robust Adaptation on Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** TTP: Test-Time Padding for Adversarial Detection and Robust Adaptation on Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_TTP_Test-Time_Padding_for_Adversarial_Detection_and_Robust_Adaptation_on_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_TTP_Test-Time_Padding_for_Adversarial_Detection_and_Robust_Adaptation_on_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs), such as CLIP, have achieved impressive zero-shot recognition
performance but remain highly susceptible to adversarial perturbations, posing significant risks in
safety-critical scenarios. Previous training-time defenses rely on adversarial fine-tuning, which
requires labeled data and costly retraining, while existing test-time strategies fail to reliably
distinguish between clean and adversarial inputs, thereby preventing both adversarial robustness and
clean accuracy from reaching their optimum. To address these limitations, we propose Test-Time
Padding (TTP), a lightweight defense framework that performs adversarial detection followed by
targeted adaptation at inference. TTP identifies adversarial inputs via the cosine similarity shift
between CLIP feature embeddings computed before and after spatial padding, yielding a universal
threshold for reliable detection across architectures and datasets. For detected adversarial cases,
TTP employs trainable padding to restore disrupted attention patterns, coupled with a
similarity-aware ensemble strategy for a more robust final prediction. For clean inputs, TTP leaves
them unchanged by default or optionally integrates existing test-time adaptation techniques for
further accuracy gains. Comprehensive experiments on diverse CLIP backbones and fine-grained
benchmarks show that TTP consistently surpasses state-of-the-art test-time defenses, delivering
substantial improvements in adversarial robustness without compromising clean accuracy. The code for
this paper will be released soon.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3030 - TTP - Test-Time Padding for Adversarial Detection and Robust Adaptation on Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zhiwei, Pang, Yitian, Wang, Weining, Sun, Zhenan, Li, Qi

