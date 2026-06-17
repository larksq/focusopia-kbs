---
doc_type: short
full_text: sources/1660 - Beyond Pixel Simulation - Pathology Image Generation via Diagnostic Semantic Tokens and Prototype Control.md
---

# 1660. Beyond Pixel Simulation: Pathology Image Generation via Diagnostic Semantic Tokens and Prototype Control

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Pixel Simulation: Pathology Image Generation via Diagnostic Semantic Tokens and Prototype Control
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Beyond_Pixel_Simulation_Pathology_Image_Generation_via_Diagnostic_Semantic_Tokens_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Beyond_Pixel_Simulation_Pathology_Image_Generation_via_Diagnostic_Semantic_Tokens_CVPR_2026_paper.pdf

## Abstract-backed summary

In computational pathology, understanding and generation have evolved along disparate paths:
advanced understanding models already exhibit diagnostic-level competence, whereas generative models
largely simulate pixels. Progress remains hindered by three coupled factors: the scarcity of large,
high-quality image-text corpora; the lack of precise, fine-grained semantic control, which forces
reliance on non-semantic cues; and terminological heterogeneity, where diverse phrasings for the
same diagnostic concept impede reliable text conditioning. We introduce UniPath, a semantics-driven
pathology image generation framework that leverages mature diagnostic understanding to enable
controllable generation. UniPath implements Multi-Stream Control: a Raw-Text stream; a High-Level
Semantics stream that uses learnable queries to a frozen pathology MLLM to distill paraphrase-robust
Diagnostic Semantic Tokens and to expand prompts into diagnosis-aware attribute bundles; and a
Prototype stream that affords component-level morphological control via a prototype bank. On the
data front, we curate a 2.65M image-text corpus and a finely annotated, high-quality 68K subset to
alleviate data scarcity. For a comprehensive assessment, we establish a four-tier evaluation
hierarchy tailored to pathology. Extensive experiments demonstrate UniPath's SOTA performance,
including a Patho-FID of 80.9 (51% better than the second-best) and fine-grained semantic control
achieving 98.7% of the real-image. The dataset and code can be obtained from
https://github.com/Hanminghao/UniPath.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1660 - Beyond Pixel Simulation - Pathology Image Generation via Diagnostic Semantic Tokens and Prototype Control]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Minghao, Liu, Yichen, Liu, Yizhou, Chen, Zizhi, Tang, Jingqun, Wu, Xuecheng, Yang, Dingkang, Zhang, Lihua

