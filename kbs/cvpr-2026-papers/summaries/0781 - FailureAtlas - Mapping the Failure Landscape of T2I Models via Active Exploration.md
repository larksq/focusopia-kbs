---
doc_type: short
full_text: sources/0781 - FailureAtlas - Mapping the Failure Landscape of T2I Models via Active Exploration.md
---

# 0781. FailureAtlas: Mapping the Failure Landscape of T2I Models via Active Exploration

**Source type:** CVPR 2026 accepted paper
**Paper title:** FailureAtlas: Mapping the Failure Landscape of T2I Models via Active Exploration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_FailureAtlas_Mapping_the_Failure_Landscape_of_T2I_Models_via_Active_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_FailureAtlas_Mapping_the_Failure_Landscape_of_T2I_Models_via_Active_CVPR_2026_paper.pdf

## Abstract-backed summary

Static benchmark-driven evaluation has provided a valuable foundation for analyzing Text-to-Image
(T2I) models.However, the fixed and predetermined prompt sets in benchmarks inherently limit
diagnostic depth, making it difficult to uncover the full landscape of models' systematic failures
or isolate their root causes.We argue for a complementary paradigm: active exploration, and
introduce FailureAtlas, the first framework designed to autonomously explore and map the vast
failure landscapes of T2I models at scale.Unlike benchmarks that evaluate a fixed prompt set,
FailureAtlas performs guided exploration in the input space, framing error discovery as a structured
search for minimal, failure-inducing concepts. While this is a computationally explosive problem, we
make it tractable with novel acceleration techniques. When applied to Stable Diffusion models, our
method uncovers hundreds of thousands of previously unknown error slices (e.g., over 247,000 in
SD1.5 alone) and provides the first large-scale evidence linking these failures to data scarcity in
the training set. By providing a principled and scalable engine for deep model auditing,
FailureAtlas establishes a new, diagnostic-first methodology to guide the development of more robust
generative AI. The code is available at https://github.com/cure-lab/FailureAtlas.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/slam|SLAM]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0781 - FailureAtlas - Mapping the Failure Landscape of T2I Models via Active Exploration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Muxi, Zhang, Zhaohua, Zhao, Chenchen, Chen, Mingyang, Jiang, Wenyu, Jiang, Tianwen, Zhuo, Jianhuan, Tang, Yu, Xiao, Qiuyong, Zhang, Jihong, Xu, Qiang

