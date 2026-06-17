---
doc_type: short
full_text: sources/0795 - WildCap - Facial Albedo Capture in the Wild via Hybrid Inverse Rendering.md
---

# 0795. WildCap: Facial Albedo Capture in the Wild via Hybrid Inverse Rendering

**Source type:** CVPR 2026 accepted paper
**Paper title:** WildCap: Facial Albedo Capture in the Wild via Hybrid Inverse Rendering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_WildCap_Facial_Albedo_Capture_in_the_Wild_via_Hybrid_Inverse_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_WildCap_Facial_Albedo_Capture_in_the_Wild_via_Hybrid_Inverse_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing methods achieve high-quality facial albedo capture under controllable lighting, which
increases capture cost and limits usability. We propose WildCap, a novel method for high-quality
facial albedo capture from a smartphone video recorded in the wild. To disentangle high-quality
albedo from complex lighting effects in in-the-wild captures, we propose a novel hybrid inverse
rendering framework. We first apply a data-driven method, i.e., SwitchLight, to convert the captured
images into more constrained conditions and then adopt model-based inverse rendering. However,
unavoidable local artifacts in network predictions, such as shadow-baking, are non-physical and thus
hinder accurate inverse rendering of lighting and material. To address this, we propose a novel
texel grid lighting model to explain non-physical effects as clean albedo illuminated by local
physical lighting. During optimization, we jointly sample a diffusion prior for the albedo map and
optimize the lighting, effectively resolving scale ambiguity between local lights and albedo. Other
reflectance maps are then predicted from the albedo. Our method achieves significantly better
results than prior arts in the same capture setup, closing the quality gap between in-the-wild and
controllable recordings by a large margin.

## Key concepts

- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0795 - WildCap - Facial Albedo Capture in the Wild via Hybrid Inverse Rendering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Yuxuan, Ming, Xin, Li, Tianxiao, Shen, Zhuofan, Zhang, Qixuan, Xu, Lan, Xu, Feng

