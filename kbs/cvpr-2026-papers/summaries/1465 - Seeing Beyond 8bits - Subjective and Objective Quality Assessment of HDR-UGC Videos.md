---
doc_type: short
full_text: sources/1465 - Seeing Beyond 8bits - Subjective and Objective Quality Assessment of HDR-UGC Videos.md
---

# 1465. Seeing Beyond 8bits: Subjective and Objective Quality Assessment of HDR-UGC Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Seeing Beyond 8bits: Subjective and Objective Quality Assessment of HDR-UGC Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Saini_Seeing_Beyond_8bits_Subjective_and_Objective_Quality_Assessment_of_HDR-UGC_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Saini_Seeing_Beyond_8bits_Subjective_and_Objective_Quality_Assessment_of_HDR-UGC_CVPR_2026_paper.pdf

## Abstract-backed summary

High Dynamic Range (HDR) user-generated (UGC) videos are rapidly proliferating across social
platforms, yet most perceptual video quality assessment (VQA) systems remain tailored to Standard
Dynamic Range (SDR). HDR's higher bit depth, wide color gamut, and elevated luminance range expose
distortions such as near-black crushing, highlight clipping, banding, and exposure flicker that
amplify UGC artifacts and challenge SDR models. To catalyze progress, we curate HDR-UGC-44K, a
large-scale subjective dataset of ~44K videos from 6.5K sources with >1.5M crowd ratings, spanning
diverse scenes, capture conditions, and compression settings. We further introduce HDR-Q, the first
Multimodal Large Language Model (MLLM) for HDR-UGC VQA. We propose (i) a novel HDR-aware vision
encoder to produce HDR-sensitive embeddings, and (ii) HDR-Aware Policy Optimization (HAPO), an RL
finetuning framework that anchors reasoning to HDR cues. HAPO augments GRPO via an HDR-SDR
contrastive KL that encourages token reliance on HDR inputs and a gaussian weighted regression
reward for fine-grained MOS calibration. Across HDR-UGC-44K and public HDR-VQA benchmarks, HDR-Q
delivers state-of-the-art performance. Project page: https://shreshthsaini.github.io/Beynod8Bits

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1465 - Seeing Beyond 8bits - Subjective and Objective Quality Assessment of HDR-UGC Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Saini, Shreshth, Chen, Bowen, Wang, Yilin, Birkbeck, Neil, Adsumilli, Balu, Bovik, Alan C.

