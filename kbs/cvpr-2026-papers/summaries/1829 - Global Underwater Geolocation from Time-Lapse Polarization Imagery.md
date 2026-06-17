---
doc_type: short
full_text: sources/1829 - Global Underwater Geolocation from Time-Lapse Polarization Imagery.md
---

# 1829. Global Underwater Geolocation from Time-Lapse Polarization Imagery

**Source type:** CVPR 2026 accepted paper
**Paper title:** Global Underwater Geolocation from Time-Lapse Polarization Imagery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Aghajanzadeh_Global_Underwater_Geolocation_from_Time-Lapse_Polarization_Imagery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Aghajanzadeh_Global_Underwater_Geolocation_from_Time-Lapse_Polarization_Imagery_CVPR_2026_paper.pdf

## Abstract-backed summary

It is extremely hard for an underwater agent to know where it is. Satellite signals disappear within
centimeters of the surface; acoustic baselines require heavy infrastructure to instrument small
regions. The polarization of the sky, visible underwater, reveals the elevation of the sun. The
pattern of elevation over the day reveals location to an agent with a clock. However, recovering
elevation from polarization images is very difficult. State-of-the-art (SOTA) geolocalization
methods can localize well for locations where they have seen data, but accuracy collapses when the
data comes from a new location. Our physics-guided synthesis pipeline expands a huge library of
polarization images from a small set of sites to 2.8 million solar-elevation-matched training
sequences spanning latitudes, seasons, and water types. A compact two-stage transformer reconstructs
the solar-elevation curve and predicts geolocation. Under leave-one-site-out tests, the site
averaged median geodesic error is 500km--about an eightfold improvement over previous deep-learning
baselines; with limited target-site data, the median error contracts to single-digit kilometers.

## Key concepts

- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/geolocalization|Geolocalization]]

## Source note

- [[sources/1829 - Global Underwater Geolocation from Time-Lapse Polarization Imagery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Aghajanzadeh, Sara, Bai, Xiaoyang, Zhu, Zhongmin, Forsyth, David, Gruev, Viktor

