---
doc_type: short
full_text: sources/3016 - ResAD - Normalized Residual Trajectory Modeling for End-to-End Autonomous Driving.md
---

# 3016. ResAD: Normalized Residual Trajectory Modeling for End-to-End Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** ResAD: Normalized Residual Trajectory Modeling for End-to-End Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_ResAD_Normalized_Residual_Trajectory_Modeling_for_End-to-End_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_ResAD_Normalized_Residual_Trajectory_Modeling_for_End-to-End_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

End-to-end autonomous driving (E2EAD) systems, which learn to predict future trajectories directly
from sensor data, are fundamentally challenged by the inherent spatio-temporal imbalance of
trajectory data. This imbalance creates a significant optimization burden, causing models to learn
spurious correlations instead of robust driving logic, while also prioritizing uncertain, distant
predictions, thereby compromising immediate safety. To address these issues, we propose ResAD, a
novel Normalized Residual Trajectory Modeling framework. Instead of predicting the future trajectory
directly, our approach reframes the learning task by predicting the residual from a deterministic
inertial reference. This inertial reference serves as a stable physical prior, encouraging the model
to focus on necessary, context-driven deviations (e.g., traffic rules and obstacles) rather than
simple pattern matching. To mitigate the optimization imbalance caused by uncertain, long-term
horizons, ResAD further incorporates Point-wise Normalization of the predicted residual. This
re-weights the objective to prevent large errors at distant, uncertain waypoints from dominating the
learning signal. On the NAVSIM v1 and v2 benchmarks, ResAD achieves state-of-the-art results of 88.8
PDMS and 85.5 EPDMS with only two denoising steps, showing that it simplifies learning and improves
planning performance.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3016 - ResAD - Normalized Residual Trajectory Modeling for End-to-End Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Zhiyu, Chen, Shaoyu, Yin, Haoran, Zhang, Xinbang, Zou, Jialv, Wang, Xinggang, Zhang, Qian, Zhang, Lefei

