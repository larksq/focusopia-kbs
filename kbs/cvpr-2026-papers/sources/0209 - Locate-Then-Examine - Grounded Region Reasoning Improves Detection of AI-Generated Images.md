---
doc_type: source
venue: CVPR 2026
paper_index: 209
---

# 0209. Locate-Then-Examine: Grounded Region Reasoning Improves Detection of AI-Generated Images

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ji_Locate-Then-Examine_Grounded_Region_Reasoning_Improves_Detection_of_AI-Generated_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_Locate-Then-Examine_Grounded_Region_Reasoning_Improves_Detection_of_AI-Generated_Images_CVPR_2026_paper.pdf
- Authors: Ji, Yikun, Hong, Yan, Deng, Bowen, Lan, Jun, Zhu, Huijia, Wang, Weiqiang, Zhang, Liqing, Zhang, Jianfu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0209 - Locate-Then-Examine - Grounded Region Reasoning Improves Detection of AI-Generated Images]]

## Concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

The rapid growth of AI-generated imagery has blurred the boundary between real and synthetic
content, raising practical concerns for digital integrity. Vision-language models (VLMs) can provide
natural language explanations, but standard one-pass classifiers often miss subtle artifacts in
high-quality synthetic images and offer limited grounding in the pixels. We propose
Locate-Then-Examine (LTE), a two-stage VLM-based forensic framework that first localizes suspicious
regions and then re-examines these crops together with the full image to refine the real vs.
AI-generated verdict and its explanation. LTE explicitly links each decision to localized visual
evidence through region proposals and region-aware reasoning. To support training and evaluation, we
introduce TRACE, a dataset of 20,000 real and high-quality synthetic images with region-level
annotations and automatically generated forensic explanations, constructed by a VLM-based pipeline
with additional consistency checks and quality control. Across TRACE and multiple external
benchmarks, LTE achieves competitive accuracy and improved robustness while providing
human-understandable, region-grounded explanations suitable for forensic deployment.

