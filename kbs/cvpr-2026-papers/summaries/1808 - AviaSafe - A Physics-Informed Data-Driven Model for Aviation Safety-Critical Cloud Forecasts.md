---
doc_type: short
full_text: sources/1808 - AviaSafe - A Physics-Informed Data-Driven Model for Aviation Safety-Critical Cloud Forecasts.md
---

# 1808. AviaSafe: A Physics-Informed Data-Driven Model for Aviation Safety-Critical Cloud Forecasts

**Source type:** CVPR 2026 accepted paper
**Paper title:** AviaSafe: A Physics-Informed Data-Driven Model for Aviation Safety-Critical Cloud Forecasts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_AviaSafe_A_Physics-Informed_Data-Driven_Model_for_Aviation_Safety-Critical_Cloud_Forecasts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_AviaSafe_A_Physics-Informed_Data-Driven_Model_for_Aviation_Safety-Critical_Cloud_Forecasts_CVPR_2026_paper.pdf

## Abstract-backed summary

Current AI weather forecasting models predict conventional atmospheric variables but cannot
distinguish between cloud microphysical species critical for aviation safety. We introduce AviaSafe,
a hierarchical, physics-informed neural forecaster that produces global, six-hourly predictions of
these four hydrometeor species for lead times up to 7 days. Our approach addresses the unique
challenges of cloud prediction: extreme sparsity, discontinuous distributions, and complex
microphysical interactions between species. We integrate the Icing Condition (IC) index from
aviation meteorology as a physics-based constraint that identifies regions where supercooled water
fuels explosive ice crystal growth. The model employs a hierarchical architecture that first
predicts cloud spatial distribution through masked attention, then quantifies species concentrations
within identified regions. Training on ERA5 reanalysis data, our model achieves lower RMSE for cloud
species compared to baseline and outperforms operational numerical models on certain key variables
at 7-day lead times.The ability to forecast individual cloud species enables new applications in
aviation route optimization where distinguishing between ice and liquid water determines engine
icing risk.

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/1808 - AviaSafe - A Physics-Informed Data-Driven Model for Aviation Safety-Critical Cloud Forecasts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Zijian, Huang, Qiusheng, Guo, Anboyu, Zhong, Xiaohui, Li, Hao

