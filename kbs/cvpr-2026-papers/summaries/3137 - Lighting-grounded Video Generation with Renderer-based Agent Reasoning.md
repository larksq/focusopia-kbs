---
doc_type: short
full_text: sources/3137 - Lighting-grounded Video Generation with Renderer-based Agent Reasoning.md
---

# 3137. Lighting-grounded Video Generation with Renderer-based Agent Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Lighting-grounded Video Generation with Renderer-based Agent Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Lighting-grounded_Video_Generation_with_Renderer-based_Agent_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Lighting-grounded_Video_Generation_with_Renderer-based_Agent_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have achieved remarkable progress in video generation, but their controllability
remains a major limitation. Key scene factors such as layout, lighting, and camera trajectory are
often entangled or only weakly modeled, restricting their applicability in domains like filmmaking
and virtual production where explicit scene control is essential. We present LiVER, a
diffusion-based framework for scene-controllable video generation. To achieve this, we introduce a
novel framework that conditions video synthesis on explicit 3D scene properties, supported by a new
large-scale dataset with dense annotations of object layout, lighting, and camera parameters. Our
method disentangles these properties by rendering control signals from a unified 3D representation.
We propose a lightweight conditioning module and a progressive training strategy to integrate these
signals into a foundational video diffusion model, ensuring stable convergence and high fidelity.
Our framework enables a wide range of applications, including image-to-video and video-to-video
synthesis where the underlying 3D scene is fully editable. To further enhance usability, we develop
a scene agent that automatically translates high-level user instructions into the required 3D
control signals. Experiments show that LiVER achieves state-of-the-art photorealism and temporal
consistency while enabling precise, disentangled control over scene factors, setting a new standard
for controllable video generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3137 - Lighting-grounded Video Generation with Renderer-based Agent Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Ziqi, Yang, Taoyu, Chang, Zheng, Li, Si, Jiang, Han, Weng, Shuchen, Shi, Boxin

