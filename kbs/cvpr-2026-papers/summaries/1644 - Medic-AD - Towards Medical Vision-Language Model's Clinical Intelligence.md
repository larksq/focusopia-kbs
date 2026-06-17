---
doc_type: short
full_text: sources/1644 - Medic-AD - Towards Medical Vision-Language Model's Clinical Intelligence.md
---

# 1644. Medic-AD: Towards Medical Vision-Language Model's Clinical Intelligence

**Source type:** CVPR 2026 accepted paper
**Paper title:** Medic-AD: Towards Medical Vision-Language Model's Clinical Intelligence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_Medic-AD_Towards_Medical_Vision-Language_Models_Clinical_Intelligence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Medic-AD_Towards_Medical_Vision-Language_Models_Clinical_Intelligence_CVPR_2026_paper.pdf

## Abstract-backed summary

Lesion detection, symptom tracking, and visual explainability are central to real-world medical
image analysis, yet current medical Vision-Language Models (VLMs) still lack mechanisms that
translate their broad knowledge into clinically actionable outputs. To bridge this gap, we present
Medic-AD, a clinically oriented VLM that strengthens these three capabilities through a stage-wise
framework. First, learnable anomaly-aware tokens (Ano) encourage the model to focus on abnormal
regions and build more discriminative lesion centered representations. Second, inter-image
difference tokens (Diff) explicitly encode temporal changes between studies, allowing the model to
distinguish worsening, improvement, and stability in disease burden. Finally, a dedicated
explainability stage trains the model to generate heatmaps that highlight lesion-related regions,
offering clear visual evidence that is consistent with the model's reasoning. Through our staged
design, Medic-AD steadily boosts performance across anomaly detection, symptom tracking, and anomaly
segmentation, achieving state-of-the-art results compared with both closed source and
medical-specialized baselines. Evaluations on real longitudinal clinical data collected from real
hospital workflows further show that Medic-AD delivers stable predictions and clinically faithful
explanations in practical patient-monitoring and decision-support workflows.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1644 - Medic-AD - Towards Medical Vision-Language Model's Clinical Intelligence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Woohyeon, Kim, Jaeik, Cho, Sunghwan Steve, Hong, Pa, Jeong, Wookyoung, Nam, Yoojin, Kim, Namjoon, Wong, Ginny Y., Cheung, Ka Chun, Do, Jaeyoung

