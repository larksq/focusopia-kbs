---
doc_type: short
full_text: sources/0935 - RNED - Rotary Number Encoding and Decoding for Medical VLMs.md
---

# 0935. RNED: Rotary Number Encoding and Decoding for Medical VLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** RNED: Rotary Number Encoding and Decoding for Medical VLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_RNED_Rotary_Number_Encoding_and_Decoding_for_Medical_VLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_RNED_Rotary_Number_Encoding_and_Decoding_for_Medical_VLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) are increasingly adopted for medical applications, but their clinical
utility is limited by a core weakness in quantitative reasoning. This limitation affects tasks
ranging from regression of lesion sizes to prediction of bounding-box coordinates and stems from the
discrete tokenization schemes underlying Large Language Models (LLMs). To address this, we propose
Rotary Number Encoding and Decoding (RNED), a principled method for embedding continuous numerical
values directly in the representation space of a VLM. Analogous to rotary position encoding, RNED
represents a scalar by applying a number-specific rotation matrix to a dedicated numeric token
embedding. This norm-preserving transformation maintains ordinal structure over a wide numerical
range and integrates seamlessly with pretrained model weights. For decoding, we introduce a robust
score-matching-based scheme to recover continuous values from hidden states in the presence of
stochastic noise. We evaluate RNED on two quantitative tasks: radiological measurement estimation
and medical visual grounding. On both internal and public benchmarks, RNED consistently outperforms
existing VLM baselines. Together, these results show that RNED offers a robust, generalizable
solution for numerical reasoning in medical VLMs, enabling models that are both quantitatively
reliable and clinically applicable.

## Key concepts

- [[concepts/medical-vision-language-learning|Medical Vision-Language Learning]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/0935 - RNED - Rotary Number Encoding and Decoding for Medical VLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Fengbei, Kwak, Sunwoo, Nizam, Nusrat, Richter, Ilan, Beecy, Ashley, Raikhelkar, Jayant, Estrin, Deborah, Sabuncu, Mert R.

