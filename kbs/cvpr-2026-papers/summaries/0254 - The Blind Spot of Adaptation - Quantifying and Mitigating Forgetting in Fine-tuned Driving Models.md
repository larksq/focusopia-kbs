---
doc_type: short
full_text: sources/0254 - The Blind Spot of Adaptation - Quantifying and Mitigating Forgetting in Fine-tuned Driving Models.md
---

# 0254. The Blind Spot of Adaptation: Quantifying and Mitigating Forgetting in Fine-tuned Driving Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Blind Spot of Adaptation: Quantifying and Mitigating Forgetting in Fine-tuned Driving Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mao_The_Blind_Spot_of_Adaptation_Quantifying_and_Mitigating_Forgetting_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mao_The_Blind_Spot_of_Adaptation_Quantifying_and_Mitigating_Forgetting_in_CVPR_2026_paper.pdf

## Abstract-backed summary

The integration of Vision-Language Models (VLMs) into autonomous driving promises to solve long-tail
scenarios, but this paradigm faces the critical and unaddressed challenge of catastrophic
forgetting. The very fine-tuning process used to adapt these models to driving-specific data
simultaneously erodes their invaluable pre-trained world knowledge, creating a self-defeating
paradox that undermines the core reason for their use. This paper provides the first systematic
investigation into this phenomenon. We introduce a new large-scale dataset of 180K scenes, which
enables the first-ever benchmark specifically designed to quantify catastrophic forgetting in
autonomous driving. Our analysis reveals that existing methods suffer from significant knowledge
degradation. To address this, we propose the Drive Expert Adapter (DEA), a novel framework that
circumvents this trade-off by shifting adaptation from the weight space to the prompt space. DEA
dynamically routes inference through different knowledge experts based on scene-specific cues,
enhancing driving-task performance without corrupting the model's foundational parameters. Extensive
experiments demonstrate that our approach not only achieves state-of-the-art results on driving
tasks but also effectively mitigates catastrophic forgetting, preserving the essential
generalization capabilities that make VLMs a transformative force for autonomous systems. Dataset
and code will be released.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0254 - The Blind Spot of Adaptation - Quantifying and Mitigating Forgetting in Fine-tuned Driving Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mao, Runhao, Wang, Hanshi, Yang, Yixiang, Ma, Qianli, Zhou, Jingmeng, Zhang, Zhipeng

