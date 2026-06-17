---
doc_type: short
full_text: sources/0137 - PhysIR-Splat - Physically Consistent Thermal Infrared Radiative Transfer in 3D Gaussian Splatting.md
---

# 0137. PhysIR-Splat: Physically Consistent Thermal Infrared Radiative Transfer in 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhysIR-Splat: Physically Consistent Thermal Infrared Radiative Transfer in 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_PhysIR-Splat_Physically_Consistent_Thermal_Infrared_Radiative_Transfer_in_3D_Gaussian_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_PhysIR-Splat_Physically_Consistent_Thermal_Infrared_Radiative_Transfer_in_3D_Gaussian_CVPR_2026_paper.pdf

## Abstract-backed summary

Thermal infrared (TIR) 3D reconstruction provides geometry that is intrinsically coupled to the
temperature field, even in low-light, nighttime, and smoke-obscured environments. TIR imaging
measures self-emitted thermal radiation driven by object temperature and is largely independent of
external illumination; therefore, simply carrying over visible-spectrum assumptions to TIR-based 3D
reconstruction and novel view synthesis (NVS) often results in floating artifacts and blurred edges.
In addition, radiometric inconsistency and low contrast in TIR weaken structure-from-motion (SfM)
initialization, which in turn hinders subsequent 3D Gaussian Splatting (3DGS) optimization. We
present PhysIR-Splat, a 3DGS framework that follows infrared radiative transfer: we explicitly model
temperature, emissivity, and environmental irradiance on Gaussian primitives and, during rendering,
jointly account for thermal emission, the reflected component, and atmospheric transmittance to
produce physically consistent thermal synthesis. We also introduce VGGT-IR, a Transformer-based
feed-forward initializer that takes TIR input with optional RGB and directly regresses camera poses
and initial geometry, providing a modality-aligned and stable starting point for PhysIR-Splat.
Extensive experiments demonstrate that our method significantly surpasses existing approaches in
thermal reconstruction quality and cross-view consistency, effectively suppressing floating
artifacts and enhancing boundary sharpness. The source code will be publicly available at :
https://github.com/JingyuanGao0919/physir-splat.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0137 - PhysIR-Splat - Physically Consistent Thermal Infrared Radiative Transfer in 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Jingyuan, Hu, Yumeng, Gao, Fei, Zhang, Mingjin

