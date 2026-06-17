---
doc_type: short
full_text: sources/0944 - STAR - Test-Time Adaptation Can Enhance Universal Prompt Learning for Vision-Language Models.md
---

# 0944. STAR: Test-Time Adaptation Can Enhance Universal Prompt Learning for Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** STAR: Test-Time Adaptation Can Enhance Universal Prompt Learning for Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fu_STAR_Test-Time_Adaptation_Can_Enhance_Universal_Prompt_Learning_for_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fu_STAR_Test-Time_Adaptation_Can_Enhance_Universal_Prompt_Learning_for_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper studies the problem of universal test-time prompt learning for vision-language models
(VLMs) which aims to enhance prompt learning for a pre-trained VLM via unlabeled target data
containing out-of-distribution (OOD) samples. However, existing test-time adaptation approaches
often overlook class-specific diversity in the target domain and rely on unreliable pseudo-labels
due to inadequate uncertainty estimation, which may result in additional adaptation bias during test
time. Towards this end, we propose a novel framework named Separability-aware Conjugate Optimization
with Prototypical Retrieval (STAR) for universal test-time prompt learning of VLMs. The core of our
STAR is to incorporate a separability-aware gating mechanism into conjugate optimization for
reliable pseudo-learning with OOD samples. In particular, we first compute the Fisher score to
quantify the separability between in-distribution (ID) and OOD samples, which guides our soft gating
mechanism for divided training. Then, we employ conjugate optimization to derive reliable
pseudo-labels of unlabeled data for test-time adaptation. To further mitigate biases in OOD
detection, we maintain a dynamic memory bank which stores high-confidence samples to build
class-wise prototypes, which would serve as queries for prototypical retrieval to calibrate OOD
detection. Extensive experiments on multiple benchmarks demonstrate that STAR consistently
outperforms competing baseline methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0944 - STAR - Test-Time Adaptation Can Enhance Universal Prompt Learning for Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fu, Yiwei, Wan, Hui, Luo, Xiao, Deng, Minghua

