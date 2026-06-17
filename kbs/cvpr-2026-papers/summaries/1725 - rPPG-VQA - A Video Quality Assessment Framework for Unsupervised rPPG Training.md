---
doc_type: short
full_text: sources/1725 - rPPG-VQA - A Video Quality Assessment Framework for Unsupervised rPPG Training.md
---

# 1725. rPPG-VQA: A Video Quality Assessment Framework for Unsupervised rPPG Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** rPPG-VQA: A Video Quality Assessment Framework for Unsupervised rPPG Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dai_rPPG-VQA_A_Video_Quality_Assessment_Framework_for_Unsupervised_rPPG_Training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dai_rPPG-VQA_A_Video_Quality_Assessment_Framework_for_Unsupervised_rPPG_Training_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised remote photoplethysmography (rPPG) promises to leverage unlabeled video data, but its
potential is hindered by a critical challenge: training on low-quality "in-the-wild" videos severely
degrades model performance. An essential step missing here is to assess the suitability of the
videos for rPPG model learning before using them for the task. Existing video quality assessment
(VQA) methods are mainly designed for human perception and not directly applicable to the above
purpose. In this work, we propose rPPG-VQA, a novel framework for assessing video suitability for
rPPG. We integrate signal-level and scene-level analyses and design a dual-branch assessment
architecture. The signal-level branch evaluates the physiological signal quality of the videos via
robust signal-to-noise ratio (SNR) estimation with a multi-method consensus mechanism, and the
scene-level branch uses a multimodal large language model (MLLM) to identify interferences like
motion and unstable lighting. Furthermore, we propose a two-stage adaptive sampling (TAS) strategy
that utilizes the quality score to curate optimal training datasets. Experiments show that by
training on large-scale, "in-the-wild" videos filtered by our framework, we can develop unsupervised
rPPG models that achieve a substantial improvement in accuracy on standard benchmarks. Our code is
available at https://github.com/Tianyang-Dai/rPPG-VQA.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/1725 - rPPG-VQA - A Video Quality Assessment Framework for Unsupervised rPPG Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dai, Tianyang, Chang, Ming, Chen, Yan, Hu, Yang

