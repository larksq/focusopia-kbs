---
doc_type: short
full_text: sources/1270 - VLM-Loc - Localization in Point Cloud Maps via Vision-Language Models.md
---

# 1270. VLM-Loc: Localization in Point Cloud Maps via Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** VLM-Loc: Localization in Point Cloud Maps via Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_VLM-Loc_Localization_in_Point_Cloud_Maps_via_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_VLM-Loc_Localization_in_Point_Cloud_Maps_via_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-point-cloud (T2P) localization aims to infer precise spatial positions within 3D point cloud
maps from natural language descriptions, reflecting how humans perceive and communicate spatial
layouts through language. However, existing methods largely rely on shallow text-point cloud
correspondence without effective spatial reasoning, limiting their accuracy in complex environments.
To address this limitation, we propose VLM-Loc, a framework that leverages the spatial reasoning
capability of large vision-language models (VLMs) for T2P localization. Specifically, we transform
point clouds into bird's-eye-view (BEV) images and scene graphs that jointly encode geometric and
semantic context, providing structured inputs for the VLM to learn cross-modal representations
bridging linguistic and spatial semantics. On top of these representations, we introduce a partial
node assignment mechanism that explicitly associates textual cues with scene graph nodes, enabling
interpretable spatial reasoning for accurate localization. To facilitate systematic evaluation
across diverse scenes, we present CityLoc, a benchmark built from multi-source point clouds for
fine-grained T2P localization. Experiments on CityLoc demonstrate VLM-Loc achieves superior accuracy
and robustness compared to state-of-the-art methods. Our code, model, and dataset are available at
\href https://github.com/MCG-NKU/nku-3d-vision repository .

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1270 - VLM-Loc - Localization in Point Cloud Maps via Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Shuhao, Liao, Youqi, Wang, Peijie, Liao, Wenlong, Zhang, Qilin, Busam, Benjamin, Chen, Xieyuanli, Liu, Yun

