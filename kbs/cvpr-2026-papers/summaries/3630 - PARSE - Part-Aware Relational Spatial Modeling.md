---
doc_type: short
full_text: sources/3630 - PARSE - Part-Aware Relational Spatial Modeling.md
---

# 3630. PARSE: Part-Aware Relational Spatial Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** PARSE: Part-Aware Relational Spatial Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_PARSE_Part-Aware_Relational_Spatial_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_PARSE_Part-Aware_Relational_Spatial_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Inter-object relations underpin spatial intelligence, yet existing representations--linguistic
prepositions or object-level scene graphs--are too coarse to specify which regions actually support,
contain, or contact one another, leading to ambiguous and physically inconsistent layouts. To
address these ambiguities, a part-level formulation is needed; therefore, we introduce PARSE, a
framework that explicitly models how object parts interact to determine feasible and spatially
grounded scene configurations. PARSE centers on the Part-centric Assembly Graph (PAG), which encodes
geometric relations between specific object parts, and a Part-Aware Spatial Configuration Solver
that converts these relations into geometric constraints to assemble collision-free, physically
valid scenes. Using PARSE, we build PARSE-10K, a dataset of 10,000 3D indoor scenes constructed from
real-image layout priors and a curated part-annotated shape database, each with dense contact
structures and a part-level contact graph. With this structured, spatially grounded supervision,
fine-tuning Qwen3-VL on PARSE-10K yields stronger object-level layout reasoning and more accurate
part-level relation understanding; furthermore, leveraging PAGs as structural priors in 3D
generation models leads to scenes with substantially improved physical realism and structural
complexity. Together, these results show that PARSE significantly advances geometry-grounded spatial
reasoning and supports the generation of physically consistent 3D scenes.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/spatial-intelligence|Spatial Intelligence]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/3630 - PARSE - Part-Aware Relational Spatial Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bai, Yinuo, Xu, Peijun, Shao, Kuixiang, Jiao, Yuyang, Zhang, Jingxuan, Yao, Kaixin, Gu, Jiayuan, Yu, Jingyi

