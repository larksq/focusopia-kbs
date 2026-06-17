---
doc_type: short
full_text: sources/3103 - Feed-forward Gaussian Registration for Head Avatar Creation and Editing.md
---

# 3103. Feed-forward Gaussian Registration for Head Avatar Creation and Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Feed-forward Gaussian Registration for Head Avatar Creation and Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Prinzler_Feed-forward_Gaussian_Registration_for_Head_Avatar_Creation_and_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Prinzler_Feed-forward_Gaussian_Registration_for_Head_Avatar_Creation_and_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

We present MATCH (Multi-view Avatars from Topologically Corresponding Heads), a multi-view Gaussian
registration method for high-quality head avatar creation and editing. State-of-the-art multi-view
head avatars require time-consuming head tracking, which is followed by an expensive avatar
optimization, often resulting in a total creation time that exceeds one day. MATCH instead directly
predicts Gaussian splat textures in correspondence from calibrated multi-view images in 0.5 seconds
per frame. While the learned intra-subject correspondence across frames allows us to quickly build
personalized head avatars, correspondence across subjects enables various applications such as
expression transfer, optimization-free tracking, semantic editing, and identity interpolation. We
learn to establish such correspondences end-to-end, with a transformer-based model that predicts
textures of Gaussian splats in the fixed UV layout of a template mesh. To this end, we introduce a
novel registration-guided attention block, in which each UV map token attends exclusively to image
tokens depicting its corresponding mesh region. MATCH outperforms existing methods for novel-view
synthesis, geometry registration, and head avatar generation, the latter being 10xfaster than the
qualitatively closest baseline. Code and model weights are available under
https://malteprinzler.github.io/projects/match

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/avatar-generation|Avatar Generation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3103 - Feed-forward Gaussian Registration for Head Avatar Creation and Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Prinzler, Malte, Gotardo, Paulo, Tang, Siyu, Bolkart, Timo

