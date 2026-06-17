---
doc_type: short
full_text: sources/0743 - PAS - Prelim Attention Score for Detecting Object Hallucinations in Large Vision-Language Models.md
---

# 0743. PAS: Prelim Attention Score for Detecting Object Hallucinations in Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** PAS: Prelim Attention Score for Detecting Object Hallucinations in Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hoang_PAS_Prelim_Attention_Score_for_Detecting_Object_Hallucinations_in_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hoang_PAS_Prelim_Attention_Score_for_Detecting_Object_Hallucinations_in_Large_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (LVLMs) are powerful, yet they remain unreliable due to object
hallucinations. In this work, we show that in many hallucinatory predictions the LVLM effectively
ignores the image and instead relies on previously generated output ("prelim") tokens to infer new
objects. We quantify this behavior via the mutual information between the image and the predicted
object conditioned on the prelim, demonstrating that weak image dependence strongly correlates with
hallucination. Building on this finding, we introduce the Prelim Attention Score (PAS), a
lightweight, training-free signal computed from attention weights over prelim tokens. PAS requires
no additional forward passes and can be computed on the fly during inference. Exploiting this
previously overlooked signal, PAS achieves state-of-the-art object-hallucination detection across
multiple models and datasets, enabling real-time filtering and intervention.

## Key concepts

- [[concepts/hallucination-detection|Hallucination Detection]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0743 - PAS - Prelim Attention Score for Detecting Object Hallucinations in Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hoang, Nhat, Vu, Minh, Thai, My T., Bhattarai, Manish

