---
doc_type: source
venue: CVPR 2026
paper_index: 1995
---

# 1995. Spectrally Distilled Representations Aligned with Instruction-Augmented LLMs for Satellite Imagery

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kha_Spectrally_Distilled_Representations_Aligned_with_Instruction-Augmented_LLMs_for_Satellite_Imagery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kha_Spectrally_Distilled_Representations_Aligned_with_Instruction-Augmented_LLMs_for_Satellite_Imagery_CVPR_2026_paper.pdf
- Authors: Do, Minh Kha, Xiang, Wei, Han, Kang, Wu, Di, Phan, Khoa, Chen, Yi-Ping Phoebe, Liu, Gaowen, Kompella, Ramana Rao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1995 - Spectrally Distilled Representations Aligned with Instruction-Augmented LLMs for Satellite Imagery]]

## Concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/geospatial-understanding|Geospatial Understanding]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Vision-language foundation models (VLFMs) promise zero-shot and retrieval understanding for Earth
observation. While operational satellite systems often lack full multi-spectral coverage, making
RGB-only inference highly desirable for scalable deployment, the adoption of VLFMs for satellite
imagery remains hindered by two factors: (1) multi-spectral inputs are informative but difficult to
exploit consistently due to band redundancy and misalignment; and (2) CLIP-style text encoders limit
semantic expressiveness and weaken fine-grained alignment. We present SATtxt, a VLFM that operates
with RGB inputs at inference while retaining spectral cues learned during training and producing
rich cross-modal representations. Our framework comprises two stages. First, Spectral Representation
Distillation transfers spectral priors from a frozen multi-spectral teacher to an RGB student via a
lightweight projector. Second, Spectrally Grounded Alignment with Instruction-Augmented LLMs bridges
the distilled visual space and an expressive LLM embedding space. Across satellite benchmarks,
SATtxt improves zero-shot classification on average by 4.2%, retrieval by 5.9%, linear probing by
2.7%, and open-vocabulary segmentation by 2.8% over baselines, showing an efficient path toward
spectrum-aware vision-language learning for Earth observation. Project page:
https://ikhado.github.io/sattxt/

