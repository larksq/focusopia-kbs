---
doc_type: source
venue: CVPR 2026
paper_index: 3650
---

# 3650. Ref4D-VideoBench: Four-Dimensional Reference-Based Evaluation of Text-to-Video Generative Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wei_Ref4D-VideoBench_Four-Dimensional_Reference-Based_Evaluation_of_Text-to-Video_Generative_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wei_Ref4D-VideoBench_Four-Dimensional_Reference-Based_Evaluation_of_Text-to-Video_Generative_Models_CVPR_2026_paper.pdf
- Authors: Wei, Jiajia, He, Yujia, Hou, Yuhan, Qi, Hang, Wang, Sihua, Shi, Jincheng, Li, Kwok Fung, Zheng, Zibin, Wu, Weibin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3650 - Ref4D-VideoBench - Four-Dimensional Reference-Based Evaluation of Text-to-Video Generative Models]]

## Concepts

- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-text-retrieval|Video-Text Retrieval]]

## Abstract

Most existing evaluations of generated videos adopt a no-reference paradigm. Although recent
benchmarks cover multiple dimensions and show moderate correlation with human preferences, relying
solely on textual prompts weakens real-world constraints and makes it difficult to produce
accountable and interpretable judgments on instance-level issues such as target behavior deviation,
temporal inconsistency, and commonsense violations. In scenarios with explicit expectations, such as
controlled generation, reference videos naturally provide rich, unambiguous spatio-temporal
evidence, enabling stricter and more trustworthy assessment. Motivated by this, we propose
Ref4D-VideoBench, a reference-based, fine-grained, multi-dimensional benchmark for generated video
evaluation. Ref4D-VideoBench contains 600 high-quality reference videos with tightly
evidence-bounded prompts, and introduces a 12-metric structured evaluation suite along four key
dimensions: basic semantic alignment, motion consistency, event temporal consistency, and world
knowledge consistency. Experiments on eight text-to-video models show that our method achieves
stronger agreement with human judgments than representative no-reference frameworks. Our code is
available at https://github.com/TAILab-W/Ref4D-VideoBench.

