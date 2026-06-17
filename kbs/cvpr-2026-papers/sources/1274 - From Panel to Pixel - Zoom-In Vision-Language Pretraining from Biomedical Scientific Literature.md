---
doc_type: source
venue: CVPR 2026
paper_index: 1274
---

# 1274. From Panel to Pixel: Zoom-In Vision-Language Pretraining from Biomedical Scientific Literature

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_From_Panel_to_Pixel_Zoom-In_Vision-Language_Pretraining_from_Biomedical_Scientific_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_From_Panel_to_Pixel_Zoom-In_Vision-Language_Pretraining_from_Biomedical_Scientific_CVPR_2026_paper.pdf
- Authors: Yuan, Kun, Sun, Min, Chen, Zhen, Lozano, Alejandro, He, Xiangteng, Li, Shi, Navab, Nassir, Sun, Xiaoxiao, Padoy, Nicolas, Yeung-Levy, Serena
- Local PDF: not downloaded

## Linked summary

- [[summaries/1274 - From Panel to Pixel - Zoom-In Vision-Language Pretraining from Biomedical Scientific Literature]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

There is growing interest in biomedical vision--language models trained on scientific literature.
However, most pipelines compress rich multi-panel figures and long captions into coarse figure-level
pairs, discarding the fine-grained correspondences clinicians rely on when zooming into local
structures. We introduce Panel2Patch, a data pipeline that mines hierarchical structure from
multi-panel, marker-heavy biomedical figures and their surrounding text, and converts them into
multi-granular supervision. Given figures and captions, Panel2Patch parses layouts, panels, and
visual markers, then constructs aligned image--text pairs at the figure, panel, and region levels,
preserving local semantics instead of treating each figure as a single sample. Built on this corpus,
we develop a granularity-aware pretraining strategy that unifies heterogeneous objectives from
coarse didactic descriptions to fine region-focused phrases in a shared embedding space. Applying
Panel2Patch to a small subset of literature figures yields substantially better performance than
prior pipelines, demonstrating that exploiting hierarchical figure structure can provide more
effective supervision with less pretraining data.

