---
doc_type: short
full_text: sources/3548 - Real-Time Long Horizon Air Quality Forecasting via Group-Relative Policy Optimization.md
---

# 3548. Real-Time Long Horizon Air Quality Forecasting via Group-Relative Policy Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Real-Time Long Horizon Air Quality Forecasting via Group-Relative Policy Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_Real-Time_Long_Horizon_Air_Quality_Forecasting_via_Group-Relative_Policy_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_Real-Time_Long_Horizon_Air_Quality_Forecasting_via_Group-Relative_Policy_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate long horizon forecasting of particulate matter (PM) concentration fields is essential for
operational public health decisions. However, achieving reliable forecasts remains challenging in
regions with complex terrain and strong atmospheric dynamics such as East Asia. While foundation
models such as Aurora offer global generality, they often miss region-specific dynamics and rely on
non-real-time inputs, limiting their practical utility for localized warning systems. To address
this gap, we construct and release the real-world observations and high-resolution CMAQ--OBS dataset
for East Asia, reducing regional error by 59.5% and enabling real-time 48-120 hour forecasts
critical for public health alerts. However, standard point-wise objectives cannot reflect asymmetric
operational costs, where false alarms deteriorate public trust while missed severe events endanger
populations. This cost mismatch causes SFT models to over-predict and yield high False Alarm Rates.
We introduce Group-Relative Policy Optimization (GRPO) with class-wise rewards and curriculum
rollout to align predictions with operational priorities. Experimental results demonstrate that our
framework significantly improves the reliability of the forecast. Compared to the SFT-only baseline,
our model reduces the False Alarm Rate by 47.3% while achieving a competitive F1-score, proving its
effectiveness for practical, real-world air quality forecasting systems on long lead time scenarios.
Code and dataset are publicly available at https://github.com/kaist-cvml/FAKER-Air.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/safety-alignment|Safety Alignment]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3548 - Real-Time Long Horizon Air Quality Forecasting via Group-Relative Policy Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Inha, Kim, Eunki, Ryu, Wonjeong, Shin, Jaeyo, Yu, Seungjun, Kang, Yoon-Hee, Jeong, Seongeun, Kim, Eunhye, Kim, Soontae, Shim, Hyunjung

