---
doc_type: short
full_text: sources/3764 - Cross-View Splatter - Feed-Forward View Synthesis with Georeferenced Images.md
---

# 3764. Cross-View Splatter: Feed-Forward View Synthesis with Georeferenced Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-View Splatter: Feed-Forward View Synthesis with Georeferenced Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Turkulainen_Cross-View_Splatter_Feed-Forward_View_Synthesis_with_Georeferenced_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Turkulainen_Cross-View_Splatter_Feed-Forward_View_Synthesis_with_Georeferenced_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Cross-View Splatter, a feed-forward method that predicts pixel-aligned Gaussian splats
for outdoor scenes captured at ground level and by satellite. Faithful reconstructions require good
camera coverage, but ground imagery is time-consuming and hard to capture at scale for large outdoor
scenes. Fortunately, satellite imagery can provide a global geometric prior that is easy to access
via public APIs. Cross-View Splatter fuses orthorectified satellite views with GPS-tagged ground
photos to predict Gaussian splats in a unified 3D coordinate frame. By aligning ground and
bird's-eye feature representations, our model improves scene coverage and novel-view synthesis,
compared to ground imagery alone. We train on curated georeferenced datasets and paired
satellite-terrain data, mined from open mapping services. We evaluate our method on a new benchmark
for novel-view synthesis with georeferenced imagery, allowing comparison to prior state-of-the-art
methods. Our code and data preparation will be available at
https://nianticspatial.github.io/cross-view-splatter/.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/person-re-identification|Person Re-Identification]]

## Source note

- [[sources/3764 - Cross-View Splatter - Feed-Forward View Synthesis with Georeferenced Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Turkulainen, Matias, Krishnan, Akshay, Aleotti, Filippo, Sayed, Mohamed, Garcia-Hernando, Guillermo, Kannala, Juho, Solin, Arno, Brostow, Gabriel, Turmukhambetov, Daniyar

