---
doc_type: short
full_text: sources/2820 - Turbo-GS - Accelerating 3D Gaussian Fitting for High-Resolution Radiance Fields.md
---

# 2820. Turbo-GS: Accelerating 3D Gaussian Fitting for High-Resolution Radiance Fields

**Source type:** CVPR 2026 accepted paper
**Paper title:** Turbo-GS: Accelerating 3D Gaussian Fitting for High-Resolution Radiance Fields
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dhiman_Turbo-GS_Accelerating_3D_Gaussian_Fitting_for_High-Resolution_Radiance_Fields_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dhiman_Turbo-GS_Accelerating_3D_Gaussian_Fitting_for_High-Resolution_Radiance_Fields_CVPR_2026_paper.pdf

## Abstract-backed summary

Novel-view synthesis plays a crucial role in computer vision with applications in 3D reconstruction,
mixed reality, and robotics. Recent approaches, such as 3D Gaussian Splatting (3DGS), have emerged
as state-of-the-art solutions, offering high-quality novel view synthesis in real time. However,
training 3DGS models remains slow, particularly for high-resolution images, often requiring hours to
fit a scene with 200 views. In this work, we aim to accelerate the fitting process by reducing
computational overhead and improving learning efficiency. Specifically, we introduce a dilated
rendering technique that renders only a subset of pixels instead of the full image, significantly
reducing computational costs. To enhance learning efficiency, we develop a convergence-aware budget
control mechanism that balances the addition of new Gaussians with the optimization of existing
ones. Additionally, to improve densification efficiency and prevent gradient vanishing, we
incorporate both positional and appearance error to enhance densification effectiveness. With these
improvements, we achieve fast 4K-resolution fitting while maintaining, or even improving, novel view
rendering quality. Extensive experiments demonstrate that our method achieves significantly faster
optimization than existing approaches while preserving high rendering fidelity.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2820 - Turbo-GS - Accelerating 3D Gaussian Fitting for High-Resolution Radiance Fields]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dhiman, Ankit, Lu, Tao, Srinath, R, Arslan, Emre, Xing, Angela, Xiangli, Yuanbo, Radhakrishnan, Venkatesh Babu, Sridhar, Srinath

