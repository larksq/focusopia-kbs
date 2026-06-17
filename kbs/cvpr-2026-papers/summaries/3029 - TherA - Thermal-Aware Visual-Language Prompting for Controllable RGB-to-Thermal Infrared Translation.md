---
doc_type: short
full_text: sources/3029 - TherA - Thermal-Aware Visual-Language Prompting for Controllable RGB-to-Thermal Infrared Translation.md
---

# 3029. TherA: Thermal-Aware Visual-Language Prompting for Controllable RGB-to-Thermal Infrared Translation

**Source type:** CVPR 2026 accepted paper
**Paper title:** TherA: Thermal-Aware Visual-Language Prompting for Controllable RGB-to-Thermal Infrared Translation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_TherA_Thermal-Aware_Visual-Language_Prompting_for_Controllable_RGB-to-Thermal_Infrared_Translation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_TherA_Thermal-Aware_Visual-Language_Prompting_for_Controllable_RGB-to-Thermal_Infrared_Translation_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the inherent advantages of thermal infrared(TIR) imaging, large-scale data collection and
annotation remain a major bottleneck for TIR-based perception. A practical alternative is to
synthesize pseudo TIR data via image translation; however, most RGB-to-TIR approaches heavily rely
on RGB-centric priors that overlook thermal physics, yielding implausible heat distributions. In
this paper, we introduce TherA, a controllable RGB-to-TIR translation framework that produces
diverse and thermally plausible images at both scene and object level. TherA couples TherA-VLM with
a latent-diffusion-based translator. Given a single RGB image and a user-prompted condition pair,
TherA-VLM yields a thermal-aware embedding that encodes scene, object, material, and heat-emission
context reflecting the input scene-condition pair. Conditioning the diffusion model on this
embedding enables realistic TIR synthesis and fine-grained control across time of day, weather, and
object state. Compared to other baselines, TherA achieves state-of-the-art translation performance,
demonstrating improved zero-shot translation performance up to 33% increase averaged across all
metrics.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/3029 - TherA - Thermal-Aware Visual-Language Prompting for Controllable RGB-to-Thermal Infrared Translation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Dong-Guw, Rhee, Tai Hyoung, Jang, Hyunsoo, Shin, Young-Sik, Shin, Ukcheol, Kim, Ayoung

