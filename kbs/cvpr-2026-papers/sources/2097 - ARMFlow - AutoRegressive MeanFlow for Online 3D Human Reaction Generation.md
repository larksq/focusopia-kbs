---
doc_type: source
venue: CVPR 2026
paper_index: 2097
---

# 2097. ARMFlow: AutoRegressive MeanFlow for Online 3D Human Reaction Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Geng_ARMFlow_AutoRegressive_MeanFlow_for_Online_3D_Human_Reaction_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Geng_ARMFlow_AutoRegressive_MeanFlow_for_Online_3D_Human_Reaction_Generation_CVPR_2026_paper.pdf
- Authors: Geng, Zichen, Hayder, Zeeshan, Liu, Wei, Wang, Hesheng, Mian, Ajmal Saeed
- Local PDF: not downloaded

## Linked summary

- [[summaries/2097 - ARMFlow - AutoRegressive MeanFlow for Online 3D Human Reaction Generation]]

## Concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

3D human reaction generation faces three main challenges: (1) high motion fidelity, (2) real-time
inference, and (3) autoregressive adaptability for online scenarios. Existing methods fail to meet
all three simultaneously. We propose ARMFlow, a MeanFlow-based autoregressive framework that models
temporal dependencies between actor and reactor motions. It consists of a causal context encoder and
an MLP-based velocity predictor. We introduce Bootstrap Contextual Encoding (BSCE) in training,
encoding generated history instead of the ground-truth ones, to alleviate error accumulation in
autoregressive generation. We further introduce the offline variant ReMFlow , achieving
state-of-the-art performance with the fastest inference among offline methods. Our ARMFlow addresses
key limitations of online settings by: (1) enhancing semantic alignment via a global contextual
encoder; (2) achieving high accuracy and low latency in a single-step inference; and (3) reducing
accumulated errors through BSCE. Our single-step online generation surpasses existing online methods
on InterHuman and InterX by about 30% in FID, while matching offline state-of-the-art performance
despite using only partial sequence conditions. Code is available in the supplementary.

