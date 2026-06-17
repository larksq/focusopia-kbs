---
doc_type: short
full_text: sources/3777 - Thermal Diffusion Matters - Infrared Spatial-Temporal Video Super-Resolution through Heat Conduction Priors.md
---

# 3777. Thermal Diffusion Matters: Infrared Spatial-Temporal Video Super-Resolution through Heat Conduction Priors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Thermal Diffusion Matters: Infrared Spatial-Temporal Video Super-Resolution through Heat Conduction Priors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Thermal_Diffusion_Matters_Infrared_Spatial-Temporal_Video_Super-Resolution_through_Heat_Conduction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Thermal_Diffusion_Matters_Infrared_Spatial-Temporal_Video_Super-Resolution_through_Heat_Conduction_CVPR_2026_paper.pdf

## Abstract-backed summary

Infrared video acquisition inherently suffers from low spatial resolution and limited frame rates
due to the physical constraints of thermal imaging sensors. These limitations make infrared video
enhancement uniquely challenging, as it requires restoring spatial details and temporal continuity
from highly undersampled thermal signals. To address this challenge, we propose THERIS, a unified
THERmal-physics inspired framework for Infrared spatial-temporal video Super-resolution. Grounded in
the physical principles of thermal diffusion, THERIS leverages heat conduction dynamics that govern
the spatiotemporal evolution of infrared pixel intensities. Specifically, the proposed Thermal
Diffusion Interpolation Module (TDIM) treats temporal feature sequences as one-dimensional heat
fields and performs frequency-domain diffusion to synthesize temporally coherent intermediate
frames. Building on this foundation, the Thermo-Aware State Space Module (TSSM) refines
spatiotemporal representations through learnable spectral filtering and selective state-space
modeling, while maintaining consistency guided by the thermodynamic prior inherited from TDIM.
Additionally, a Temperature Field Modeling Loss is introduced to enforce adherence to the heat
conduction equation, promoting temporal coherence and spatial stability in the generated results.
Extensive experiments demonstrate that THERIS achieves state-of-the-art performance while producing
visually coherent results. To facilitate further research in the infrared video processing domain,
we also introduce IRVAL, a high-resolution dataset comprising 108,512 video frames at 512x512
resolution.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/thermal-imaging|Thermal Imaging]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3777 - Thermal Diffusion Matters - Infrared Spatial-Temporal Video Super-Resolution through Heat Conduction Priors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Mingxuan, Li, Shuang, Zhang, Yutang, Geng, Jing, Shen, Yirui, Kang, Jingxuan, Zhuang, Fuzhen, Wang, Shuigen

