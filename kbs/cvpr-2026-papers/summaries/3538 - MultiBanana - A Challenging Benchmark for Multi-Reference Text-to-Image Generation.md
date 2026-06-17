---
doc_type: short
full_text: sources/3538 - MultiBanana - A Challenging Benchmark for Multi-Reference Text-to-Image Generation.md
---

# 3538. MultiBanana: A Challenging Benchmark for Multi-Reference Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MultiBanana: A Challenging Benchmark for Multi-Reference Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Oshima_MultiBanana_A_Challenging_Benchmark_for_Multi-Reference_Text-to-Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Oshima_MultiBanana_A_Challenging_Benchmark_for_Multi-Reference_Text-to-Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent text-to-image generation models have acquired the ability of multi-reference generation and
editing; that is, to inherit the appearance of subjects from multiple reference images and re-render
them in new contexts. However, existing benchmark datasets often focus on generation using a single
or a few reference images, which prevents us from measuring progress in model performance or
identifying weaknesses when following instructions with a larger number of references. In addition,
their task definitions are still vague, limited to axes such as "what to edit" or "how many
references are given", and therefore fail to capture the challenges inherent in combining
heterogeneous references. To address this gap, we introduce MultiBanana, which is designed to assess
the edge of model capabilities by widely covering problems specific to multi-reference settings: (1)
varying the number of references (up to 8), (2) domain mismatch among references (e.g., photo vs.
anime), (3) scale mismatch between reference and target scenes, (4) references containing rare
concepts (e.g., a red banana), and (5) multilingual textual references for rendering. Our analysis
among a variety of text-to-image models reveals their respective performances, typical failure
modes, and areas for improvement.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3538 - MultiBanana - A Challenging Benchmark for Multi-Reference Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Oshima, Yuta, Miyake, Daiki, Matsutani, Kohsei, Iwasawa, Yusuke, Suzuki, Masahiro, Matsuo, Yutaka, Furuta, Hiroki

