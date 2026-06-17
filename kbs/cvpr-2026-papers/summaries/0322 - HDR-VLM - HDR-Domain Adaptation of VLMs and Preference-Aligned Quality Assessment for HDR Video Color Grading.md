---
doc_type: short
full_text: sources/0322 - HDR-VLM - HDR-Domain Adaptation of VLMs and Preference-Aligned Quality Assessment for HDR Video Color Grading.md
---

# 0322. HDR-VLM: HDR-Domain Adaptation of VLMs and Preference-Aligned Quality Assessment for HDR Video Color Grading

**Source type:** CVPR 2026 accepted paper
**Paper title:** HDR-VLM: HDR-Domain Adaptation of VLMs and Preference-Aligned Quality Assessment for HDR Video Color Grading
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_HDR-VLM_HDR-Domain_Adaptation_of_VLMs_and_Preference-Aligned_Quality_Assessment_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_HDR-VLM_HDR-Domain_Adaptation_of_VLMs_and_Preference-Aligned_Quality_Assessment_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Color grading is central to High Dynamic Range (HDR) video production, shaping the perceptual tone,
contrast, and luminance of content across diverse displays. However, evaluating HDR color grading
quality is particularly difficult due to its semantic, content-dependent nature and the lack of
large-scale annotated data. While pre-trained Vision-Language Models (VLMs) offer strong semantic
priors and generalization ability, their exposure is limited to Standard Dynamic Range (SDR) data,
making them poorly equipped to handle HDR photometry and perceptual nuances. We propose HDR-VLM, the
first method to adapt a VLM to the HDR domain for perceptual quality assessment. Specifically,
HDR-VLM employs a two-stage design: it first bridges the domain gap using a unified HLG-based
encoding and progressive adaptation; then it aligns model assessments with noisy, multi-scale human
preferences via reinforcement learning with curriculum-inspired rewards. Experiments on a
real-world, production-sourced HDR dataset show that HDR-VLM not only outperforms existing quality
assessment methods but also produces interpretable attribution rationales. These rationales offer
actionable guidance for content creators, enhancing the reliability and transparency of automated
HDR quality evaluation.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0322 - HDR-VLM - HDR-Domain Adaptation of VLMs and Preference-Aligned Quality Assessment for HDR Video Color Grading]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yuan, Hao, Zhang, Jiabin, Wu, Yajing, Pang, Ruixuan, Li, Jing

