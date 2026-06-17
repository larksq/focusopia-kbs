---
doc_type: short
full_text: sources/2541 - Interpretable Debiasing of Vision-Language Models for Social Fairness.md
---

# 2541. Interpretable Debiasing of Vision-Language Models for Social Fairness

**Source type:** CVPR 2026 accepted paper
**Paper title:** Interpretable Debiasing of Vision-Language Models for Social Fairness
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_Interpretable_Debiasing_of_Vision-Language_Models_for_Social_Fairness_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_Interpretable_Debiasing_of_Vision-Language_Models_for_Social_Fairness_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid advancement of Vision-Language models (VLMs) has raised growing concerns that their
black-box reasoning processes could lead to unintended forms of social bias. Current debiasing
approaches focus on mitigating surface-level bias signals through post-hoc learning or test-time
algorithms, while leaving the internal dynamics of the model largely unexplored. In this work, we
introduce an interpretable, model-agnostic bias mitigation framework, DeBiasLens, that localizes
social attribute neurons in VLMs through sparse autoencoders (SAEs) applied to multimodal encoders.
Building upon the disentanglement ability of SAEs, we train them on facial image or caption datasets
without corresponding social attribute labels to uncover neurons highly responsive to specific
demographics, including those that are underrepresented. By selectively deactivating the social
neurons most strongly tied to bias for each group, we effectively mitigate socially biased behaviors
of VLMs without degrading their semantic knowledge. Our research lays the groundwork for future
auditing tools, prioritizing social fairness in emerging real-world AI systems.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2541 - Interpretable Debiasing of Vision-Language Models for Social Fairness]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: An, Na Min, Jang, Yoonna, Hirota, Yusuke, Hachiuma, Ryo, Augenstein, Isabelle, Shim, Hyunjung

