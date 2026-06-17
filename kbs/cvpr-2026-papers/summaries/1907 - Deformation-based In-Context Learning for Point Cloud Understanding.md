---
doc_type: short
full_text: sources/1907 - Deformation-based In-Context Learning for Point Cloud Understanding.md
---

# 1907. Deformation-based In-Context Learning for Point Cloud Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Deformation-based In-Context Learning for Point Cloud Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Deformation-based_In-Context_Learning_for_Point_Cloud_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_Deformation-based_In-Context_Learning_for_Point_Cloud_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in point cloud In-Context Learning (ICL) have demonstrated strong multitask
capabilities. Existing approaches typically adopt a Masked Point Modeling (MPM)-based paradigm for
point cloud ICL. However, MPM-based methods directly predict the target point cloud from masked
tokens without leveraging geometric priors, requiring the model to infer spatial structure and
geometric details solely from token-level correlations via transformers. Additionally, these methods
suffer from a training-inference objective mismatch, as the model learns to predict the target point
cloud using target-side information that is unavailable at inference time. To address these
challenges, we propose DeformPIC, a deformation-based framework for point cloud ICL. Unlike existing
approaches that rely on masked reconstruction, DeformPIC learns to deform the query point cloud
under task-specific guidance from prompts, enabling explicit geometric reasoning and consistent
objectives. Extensive experiments demonstrate that DeformPIC consistently outperforms previous
state-of-the-art methods, achieving reductions of 1.6, 1.8, and 4.7 points in average Chamfer
Distance on reconstruction, denoising, and registration tasks, respectively. Furthermore, we
introduce a new out-of-domain benchmark to evaluate generalization across unseen data distributions,
where DeformPIC achieves state-of-the-art performance.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/1907 - Deformation-based In-Context Learning for Point Cloud Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Chengxing, Deng, Jinhong, Lei, Yinjie, Li, Wen

