---
doc_type: short
full_text: sources/3610 - Conan - Progressive Learning to Reason Like a Detective over Multi-Scale Visual Evidence.md
---

# 3610. Conan: Progressive Learning to Reason Like a Detective over Multi-Scale Visual Evidence

**Source type:** CVPR 2026 accepted paper
**Paper title:** Conan: Progressive Learning to Reason Like a Detective over Multi-Scale Visual Evidence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ouyang_Conan_Progressive_Learning_to_Reason_Like_a_Detective_over_Multi-Scale_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ouyang_Conan_Progressive_Learning_to_Reason_Like_a_Detective_over_Multi-Scale_CVPR_2026_paper.pdf

## Abstract-backed summary

Video reasoning, which requires multi-step deduction across frames, remains a major challenge for
multimodal large language models (MLLMs). While reinforcement learning (RL)-based methods enhance
reasoning capabilities, they often rely on text-only chains that yield ungrounded or hallucinated
conclusions. Conversely, frame-retrieval approaches introduce visual grounding, yet still struggle
with inaccurate evidence localization. To address these limitations, we present Conan, a framework
for evidence-grounded multi-step video reasoning. Conan identifies context and evidence frames,
reasons over cross-frame clues, and adaptively decides when to conclude or explore further. To
achieve this, we **1)** construct Conan-91K, a large-scale dataset of automatically generated
reasoning traces that include frame identification, evidence reasoning, and action decision, and
**2)** design a multi-stage progressive cold-start strategy combined with an
Identification-Reasoning-Action (AIR) RLVR training framework to progressively incentivize
multi-step visual reasoning. Extensive experiments on six multi-step reasoning benchmarks
demonstrate that Conan surpasses the baseline Qwen2.5-VL-7B-Instruct by an average of over 10% in
accuracy, achieving state-of-the-art performance. Furthermore, Conan generalizes effectively to long
video understanding tasks, validating its strong scalability and robustness.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/3610 - Conan - Progressive Learning to Reason Like a Detective over Multi-Scale Visual Evidence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ouyang, Kun, Liu, Yuanxin, Yao, Linli, Cai, Yishuo, Zhou, Hao, Meng, Fandong, Zhou, Jie, Sun, Xu

