---
doc_type: short
full_text: sources/0679 - AnchorFlow - Training-Free 3D Editing via Latent Anchor-Aligned Flows.md
---

# 0679. AnchorFlow: Training-Free 3D Editing via Latent Anchor-Aligned Flows

**Source type:** CVPR 2026 accepted paper
**Paper title:** AnchorFlow: Training-Free 3D Editing via Latent Anchor-Aligned Flows
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_AnchorFlow_Training-Free_3D_Editing_via_Latent_Anchor-Aligned_Flows_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_AnchorFlow_Training-Free_3D_Editing_via_Latent_Anchor-Aligned_Flows_CVPR_2026_paper.pdf

## Abstract-backed summary

Training-free 3D editing aims to modify 3D shapes based on human instructions without model
finetuning. It plays a crucial role in 3D content creation. However, existing approaches often
struggle to produce strong or geometrically stable edits, largely due to inconsistent latent anchors
introduced by timestep-dependent noise during diffusion sampling. To address these limitations, we
introduce AnchorFlow, which is built upon the principle of latent anchor consistency. Specifically,
AnchorFlow establishes a global latent anchor shared between the source and target trajectories, and
enforces coherence using a relaxed anchor-alignment loss together with an anchor-aligned update
rule. This design ensures that transformations remain stable and semantically faithful throughout
the editing process. By stabilizing the latent reference space, AnchorFlow enables more pronounced
semantic modifications. Moreover, AnchorFlow is mask-free. Without mask supervision, it effectively
preserves geometric fidelity. Experiments on the Eval3DEdit benchmark show that AnchorFlow
consistently delivers semantically aligned and structurally robust edits across diverse editing
types. Project page: https://zhenglinzhou.github.io/AnchorFlow/.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/0679 - AnchorFlow - Training-Free 3D Editing via Latent Anchor-Aligned Flows]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Zhenglin, Ma, Fan, Gui, Chengzhuo, Xia, Xiaobo, Fan, Hehe, Yang, Yi, Chua, Tat-Seng

