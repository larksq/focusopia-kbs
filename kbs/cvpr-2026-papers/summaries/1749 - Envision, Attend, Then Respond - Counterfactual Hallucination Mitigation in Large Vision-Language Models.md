---
doc_type: short
full_text: sources/1749 - Envision, Attend, Then Respond - Counterfactual Hallucination Mitigation in Large Vision-Language Models.md
---

# 1749. Envision, Attend, Then Respond: Counterfactual Hallucination Mitigation in Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Envision, Attend, Then Respond: Counterfactual Hallucination Mitigation in Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_Envision_Attend_Then_Respond_Counterfactual_Hallucination_Mitigation_in_Large_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_Envision_Attend_Then_Respond_Counterfactual_Hallucination_Mitigation_in_Large_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision-Language Models (LVLMs) often hallucinate when visual evidence conflicts with world
knowledge, i.e., in counterfactual scenarios. We propose Envision-Attend-Respond (EnAR), a
training-free framework that leverages visual priors to steer the model's attention toward
counterfactual elements in the image. The Envision stage constructs a visual impression by invoking
a diffusion prior to perform latent perturbations, yielding a prior-consistent counterpart of the
input image. The Attend stage processes the original image and its visual impression through the
LVLM's vision encoder to localize counterfactual elements, forming a corresponding padded input. The
Respond stage performs contrastive decoding between the original and padded inputs to suppress bias
and enhance visual understanding. Empirically, EnAR consistently mitigates hallucinations and
improves response fidelity, achieving a 10.82% gain on VLMBias and an average 6.9% improvement on
POPE, demonstrating robustness across both counterfactual and general hallucination settings.
Moreover, the framework remains effective across heterogeneous LVLM architectures, offering a new
perspective for hallucination governance in multimodal reasoning.

## Key concepts

- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1749 - Envision, Attend, Then Respond - Counterfactual Hallucination Mitigation in Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Yuxuan, Shi, Fan, Zhu, Rui, Li, Xu, Chen, Xiaolei, Liu, Zhe, Li, Bin, Xue, Xiangyang

