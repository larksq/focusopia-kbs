---
doc_type: short
full_text: sources/2566 - See and Fix the Flaws - Enabling VLMs and Diffusion Models to Comprehend Visual Artifacts via Agentic Data Synthesis.md
---

# 2566. See and Fix the Flaws: Enabling VLMs and Diffusion Models to Comprehend Visual Artifacts via Agentic Data Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** See and Fix the Flaws: Enabling VLMs and Diffusion Models to Comprehend Visual Artifacts via Agentic Data Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_See_and_Fix_the_Flaws_Enabling_VLMs_and_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_See_and_Fix_the_Flaws_Enabling_VLMs_and_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite recent advances in diffusion models, AI generated images still often contain visual
artifacts that compromise realism. Although more thorough pre-training and bigger models might
reduce artifacts, there is no assurance that they can be completely eliminated, which makes artifact
mitigation a highly crucial area of study. Previous artifact-aware methodologies depend on
human-labeled artifact datasets, which are costly and difficult to scale, underscoring the need for
an automated approach to reliably acquire artifact-annotated datasets. In this paper, we propose
**ArtiAgent**, which efficiently creates pairs of real and artifact-injected images. It comprises
three agents: a perception agent that recognizes and grounds entities and subentities from real
images, a synthesis agent that introduces artifacts via artifact injection tools through novel
patch-wise embedding manipulation within a diffusion transformer, and a curation agent that filters
the synthesized artifacts and generates both local and global explanations for each instance. Using
our pipeline, we collect 100K pairwise instances and demonstrate both efficacy and versatility
across diverse applications. Code is available at https://github.com/krafton-ai/ArtiAgent.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2566 - See and Fix the Flaws - Enabling VLMs and Diffusion Models to Comprehend Visual Artifacts via Agentic Data Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Jaehyun, Ahn, Minyoung, Kim, Minkyu, Lee, Jonghyun, Lee, Jae-Gil, Park, Dongmin

