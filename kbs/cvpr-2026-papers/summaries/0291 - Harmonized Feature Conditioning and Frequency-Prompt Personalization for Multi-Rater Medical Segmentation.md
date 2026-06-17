---
doc_type: short
full_text: sources/0291 - Harmonized Feature Conditioning and Frequency-Prompt Personalization for Multi-Rater Medical Segmentation.md
---

# 0291. Harmonized Feature Conditioning and Frequency-Prompt Personalization for Multi-Rater Medical Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Harmonized Feature Conditioning and Frequency-Prompt Personalization for Multi-Rater Medical Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Karimijafarbigloo_Harmonized_Feature_Conditioning_and_Frequency-Prompt_Personalization_for_Multi-Rater_Medical_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Karimijafarbigloo_Harmonized_Feature_Conditioning_and_Frequency-Prompt_Personalization_for_Multi-Rater_Medical_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-rater medical image segmentation captures the inherent ambiguity of clinical interpretation,
where diagnostic boundaries vary across experts and imaging devices. Existing approaches often
reduce this diversity to consensus labels or treat rater differences as noise, resulting in
overconfident and poorly calibrated models. We propose a harmonized probabilistic framework that
disentangles acquisition artifacts from genuine annotator variability through adaptive feature
conditioning and frequency-domain personalization. A lightweight Harmonizer Network implicitly
models scanner-specific artifacts and performs dynamic feature modulation to standardize latent
representations, ensuring that uncertainty reflects anatomy rather than noise. To represent
rater-specific styles, we introduce High-Frequency Prompt Modules that operate in the spectral
domain to encode annotator-dependent boundary precision and textural sensitivity. These prompts
adaptively modulate harmonized features to produce personalized yet anatomically consistent
segmentations. Furthermore, a Generalized Energy Distance (GED)-based regularization aligns the
generative distribution with empirical annotation variability, promoting diversity where experts
disagree and consensus where they converge. Experiments on LIDC-IDRI and NPC-170 show SOTA
aggregated and individualized segmentation, with notable GED reductions and improved Dice scores,
especially on noisy cases. Beyond accuracy, the model exhibits clinically meaningful uncertainty,
confidence rises in agreement regions and declines in ambiguous areas, supporting its use as a
reliable and interpretable tool for multi-expert clinical workflows.

## Key concepts

- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0291 - Harmonized Feature Conditioning and Frequency-Prompt Personalization for Multi-Rater Medical Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Karimijafarbigloo, Sanaz, Khosravi, Armin, Kheyrkhah, Alireza, Azad, Reza, Reyes, Mauricio, Merhof, Dorit

