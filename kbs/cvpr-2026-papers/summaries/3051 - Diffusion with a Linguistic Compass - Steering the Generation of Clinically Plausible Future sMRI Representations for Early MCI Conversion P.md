---
doc_type: short
full_text: sources/3051 - Diffusion with a Linguistic Compass - Steering the Generation of Clinically Plausible Future sMRI Representations for Early MCI Conversion P.md
---

# 3051. Diffusion with a Linguistic Compass: Steering the Generation of Clinically Plausible Future sMRI Representations for Early MCI Conversion Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Diffusion with a Linguistic Compass: Steering the Generation of Clinically Plausible Future sMRI Representations for Early MCI Conversion Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Diffusion_with_a_Linguistic_Compass_Steering_the_Generation_of_Clinically_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Diffusion_with_a_Linguistic_Compass_Steering_the_Generation_of_Clinically_CVPR_2026_paper.pdf

## Abstract-backed summary

Early prediction of Mild Cognitive Impairment (MCI) conversion is hampered by a trade-off between
immediacy--making fast predictions from a single baseline sMRI--and accuracy--leveraging
longitudinal scans to capture disease progression. We propose MCI-Diff, a diffusion-based framework
that synthesizes clinically plausible future sMRI representations directly from baseline data,
achieving both real-time risk assessment and high predictive performance. First, a multi-task
sequence reconstruction strategy trains a shared denoising network on interpolation and
extrapolation tasks to handle irregular follow-up sampling and learn robust latent trajectories.
Second, an LLM-driven "linguistic compass" is introduced for clinical plausibility sampling:
generated feature candidates are quantized, tokenized, and scored by a fine-tuned language model
conditioned on expected structural biomarkers, guiding autoregressive generation toward realistic
disease patterns. Experiments on ADNI and AIBL cohorts show that MCI-Diff outperforms
state-of-the-art baselines, improving early conversion accuracy by 5-12%.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3051 - Diffusion with a Linguistic Compass - Steering the Generation of Clinically Plausible Future sMRI Representations for Early MCI Conversion P]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Zhihao, Li, Chaozhuo, Zhang, Litian, Zhang, Xi

