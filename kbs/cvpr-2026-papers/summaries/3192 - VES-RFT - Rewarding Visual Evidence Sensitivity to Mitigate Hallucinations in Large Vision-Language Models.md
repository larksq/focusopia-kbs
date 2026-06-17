---
doc_type: short
full_text: sources/3192 - VES-RFT - Rewarding Visual Evidence Sensitivity to Mitigate Hallucinations in Large Vision-Language Models.md
---

# 3192. VES-RFT: Rewarding Visual Evidence Sensitivity to Mitigate Hallucinations in Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** VES-RFT: Rewarding Visual Evidence Sensitivity to Mitigate Hallucinations in Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hou_VES-RFT_Rewarding_Visual_Evidence_Sensitivity_to_Mitigate_Hallucinations_in_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hou_VES-RFT_Rewarding_Visual_Evidence_Sensitivity_to_Mitigate_Hallucinations_in_Large_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) often over-rely on linguistic priors even when images are provided,
leading to object hallucinations. We revisit object-wise hallucination from the perspective of how
visual evidence shapes the model's uncertainty. For each input, we measure decision uncertainty with
and without the image, and define a Visual Evidence Sensitivity (VES) signal as the
image-attributable change in entropy. Building on this signal, we introduce Visual Evidence
Sensitivity Reinforcement Fine-Tuning (VES-RFT), a training-time reinforcement fine-tuning method
that explicitly rewards reliance on correct visual evidence. We pair this continuous,
annotation-free signal with a verifiable reward that enforces factual object correctness by
automatically checking generated object mentions against the image, yielding a computable objective
without human annotations. We optimize the dual objective using critic-free GRPO with KL
regularization, requiring only parallel image and no-image passes during training while preserving
single-pass inference. Across multiple VLM families and benchmarks, VES-RFT consistently suppresses
object hallucinations and improves robustness under ambiguity. Specifically, on LLaVA-7B, VES-RFT
reduces 12.8 and 1.8 on CHAIR_S/CHAIR_I of MS-COCO, and increases POPE accuracy by 4.92%. Extensive
experiments indicate that turning uncertainty into a learnable reward, paired with verifiable
correctness signals, provides a scalable mechanism for training-time hallucination mitigation and
stronger visual grounding.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3192 - VES-RFT - Rewarding Visual Evidence Sensitivity to Mitigate Hallucinations in Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hou, Xuehe, Li, Wenshuo, Li, Yali, Shu, Han, Wang, Yuan, Chen, Xinghao, Wang, Shengjin

