---
doc_type: short
full_text: sources/0789 - Clinically-Grounded Counterfactual Reasoning for Medical Video Diagnosis.md
---

# 0789. Clinically-Grounded Counterfactual Reasoning for Medical Video Diagnosis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Clinically-Grounded Counterfactual Reasoning for Medical Video Diagnosis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_Clinically-Grounded_Counterfactual_Reasoning_for_Medical_Video_Diagnosis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_Clinically-Grounded_Counterfactual_Reasoning_for_Medical_Video_Diagnosis_CVPR_2026_paper.pdf

## Abstract-backed summary

Clinical video diagnosis, in which physicians assess dynamic tissue responses across procedural
stages, is critical for detecting diseases such as cervical and colorectal cancers. Recent
spatiotemporal models map visual progressions directly to diagnostic outputs, yet overlook two
hallmarks of expert reasoning: clinically grounded diagnostic principles and hypothesis-driven
counterfactual thinking. This gap leads existing methods to conflate causal pathological cues with
non-pathological variations, thereby limiting their reliability in data-scarce settings. Here we
show that explicitly modeling counterfactual tissue evolution, guided by clinical rules that encode
expert diagnostic principles, substantially improves diagnostic robustness-emulating the
hypothesis-driven reasoning clinicians employ in practice. We introduce MEDVCR, comprising a
Counterfactual Generator (CG) that synthesizes hypothetical tissue transitions via diffusion
modeling, a Counterfactual Representation Learning (CRL) module that enforces temporal consistency,
pathological separability, and counterfactual alignment, and a Dual Diagnostic Prediction (DDP)
strategy that combines video-level context with frame-level counterfactual contrast. On two
representative tasks, MEDVCR achieves 93.0% Recall@1 on colposcopy (+10.2%) and 94.8% Average
Precision (AP) on colonoscopy (+2.6%), outperforming all state-of-the-art (SOTA) baselines. We
anticipate that this counterfactual reasoning paradigm will open new avenues for vision-based
clinical diagnostic tasks toward more transparent and interpretable decision support.

## Key concepts

- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0789 - Clinically-Grounded Counterfactual Reasoning for Medical Video Diagnosis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Jianzhe, Wang, Churan, Zhang, Weiyi, Li, Jianghua, Li, Li-An, Wang, Wenguan, Zhu, Yixin, Wang, Yizhou

