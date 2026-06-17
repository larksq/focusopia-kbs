---
doc_type: short
full_text: sources/2931 - The devil is in the details - Enhancing Video Virtual Try-On via Keyframe-Driven Details Injection.md
---

# 2931. The devil is in the details: Enhancing Video Virtual Try-On via Keyframe-Driven Details Injection

**Source type:** CVPR 2026 accepted paper
**Paper title:** The devil is in the details: Enhancing Video Virtual Try-On via Keyframe-Driven Details Injection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_The_devil_is_in_the_details_Enhancing_Video_Virtual_Try-On_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_The_devil_is_in_the_details_Enhancing_Video_Virtual_Try-On_CVPR_2026_paper.pdf

## Abstract-backed summary

Although diffusion transformer (DiT)-based video virtual try-on (VVT) has made significant progress
in synthesizing realistic videos, existing methods still struggle to capture fine-grained garment
dynamics and preserve background integrity across video frames. They also incur high computational
costs due to additional interaction modules introduced into DiTs, while the limited scale and
quality of existing public datasets also restrict model generalization and effective training. To
address these challenges, we propose a novel framework, KeyTailor, along with a large-scale,
high-definition dataset, ViT-HD. The core idea of KeyTailor is a keyframe-driven details injection
strategy, motivated by the fact that keyframes inherently contain both foreground dynamics and
background consistency. Specifically, KeyTailor adopts an instruction-guided keyframe sampling
strategy to filter informative frames from the input video. Subsequently, two tailored
keyframe-driven modules--the garment details enhancement module and the collaborative background
optimization module--are employed to distill garment dynamics into garment-related latents and to
optimize the integrity of background latents, both guided by keyframes. These enriched details are
then injected into standard DiT blocks together with pose, mask, and noise latents, enabling
efficient and realistic try-on video synthesis. This design ensures consistency without explicitly
modifying the DiT architecture, while simultaneously avoiding additional complexity. In addition,
our dataset ViT-HD comprises 15,070 high-quality video samples at a resolution of 810 x 1080,
covering diverse garments. Extensive experiments demonstrate that KeyTailor outperforms
state-of-the-art baselines in terms of garment fidelity and background integrity across both dynamic
and static scenarios. The dataset and code will be publicly released.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/virtual-try-on|Virtual Try-On]]

## Source note

- [[sources/2931 - The devil is in the details - Enhancing Video Virtual Try-On via Keyframe-Driven Details Injection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Qingdong, Chen, Xueqin, Pan, Yanjie, Tang, Peng, Xu, Pengcheng, Gan, Zhenye, Wang, Chengjie, Hu, Xiaobin, Zhang, Jiangning, Wang, Yabiao

