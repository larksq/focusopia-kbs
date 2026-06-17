---
doc_type: short
full_text: sources/1849 - GenColorBench - A Color Evaluation Benchmark for Text-to-Image Generation.md
---

# 1849. GenColorBench: A Color Evaluation Benchmark for Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GenColorBench: A Color Evaluation Benchmark for Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Butt_GenColorBench_A_Color_Evaluation_Benchmark_for_Text-to-Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Butt_GenColorBench_A_Color_Evaluation_Benchmark_for_Text-to-Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent years have seen impressive advances in text-to-image generation, with image generative or
unified models, generating high-quality images from text. Yet these models still struggle with
fine-grained color control, often failing to accurately match colors specified in text prompts.
While existing benchmarks evaluate compositional reasoning and prompt adherence, none systematically
assess the color precision. Color is fundamental to human visual perception and communication, and
critical for applications from art to design workflows requiring brand consistency. However, current
benchmarks either neglect color or rely on coarse assessments, missing key capabilities like
interpreting RGB values or aligning with human expectations. To this end, we propose GenColorBench,
the first comprehensive benchmark for T2I color generation, grounded in color systems like ISCC-NBS
and CSS3/X11, including numerical colors which are absent elsewhere. With 44K color-focused prompts
covering 400+ colors, it reveals models' true capabilities via perceptual and automated assessments.
Evaluations of popular T2I models on GenColorBench reveal significant performance variation,
indicating which color conventions models understand the best and exposing their failure modes.
Furthermore, GenColorBench provides insights to guide future improvements in precise color
generation. The benchmark is available at https://moatifbutt.github.io/gencolorbench/.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1849 - GenColorBench - A Color Evaluation Benchmark for Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Butt, Muhammad Atif, Gomez-Villa, Alexandra, Wu, Tao, Vazquez-Corral, Javier, Van De Weijer, Joost, Wang, Kai

