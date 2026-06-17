---
doc_type: short
full_text: sources/1259 - TEAR - Temporal-aware Automated Red-teaming for Text-to-Video Models.md
---

# 1259. TEAR: Temporal-aware Automated Red-teaming for Text-to-Video Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** TEAR: Temporal-aware Automated Red-teaming for Text-to-Video Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_TEAR_Temporal-aware_Automated_Red-teaming_for_Text-to-Video_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_TEAR_Temporal-aware_Automated_Red-teaming_for_Text-to-Video_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-Video (T2V) models are capable of synthesizing high-quality, temporally coherent dynamic
video content, but the diverse generation also inherently introduces critical safety challenges.
Existing safety evaluation methods, which focus on static image and text generation, are
insufficient to capture the complex temporal dynamics in video generation. To address this, we
propose a TEmporal-aware Automated Red-teaming framework, named TEAR, an automated framework
designed to uncover safety risks specifically linked to the dynamic temporal sequencing of T2V
models. TEAR employs a temporal-aware test generator optimized via a two-stage approach: initial
generator training and temporal-aware online preference learning, to craft textually innocuous
prompts that exploit temporal dynamics to elicit policy-violating video output. And a refine model
is adopted to improve the prompt stealthiness and adversarial effectiveness cyclically. Extensive
experimental evaluation demonstrates the effectiveness of TEAR across open-source and commercial T2V
systems with an over 80% attack success rate, a significant boost from the prior best result of 57%.

## Key concepts

- [[concepts/preference-learning|Preference Learning]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1259 - TEAR - Temporal-aware Automated Red-teaming for Text-to-Video Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Jiaming, Hou, Guanyu, Li, Hongwei, Huang, Zhicong, Chen, Kangjie, Yu, Yi, Jiang, Wenbo, Xu, Guowen, Zhang, Tianwei

