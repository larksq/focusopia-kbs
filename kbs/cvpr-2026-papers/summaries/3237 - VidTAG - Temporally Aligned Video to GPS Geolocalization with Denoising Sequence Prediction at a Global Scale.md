---
doc_type: short
full_text: sources/3237 - VidTAG - Temporally Aligned Video to GPS Geolocalization with Denoising Sequence Prediction at a Global Scale.md
---

# 3237. VidTAG: Temporally Aligned Video to GPS Geolocalization with Denoising Sequence Prediction at a Global Scale

**Source type:** CVPR 2026 accepted paper
**Paper title:** VidTAG: Temporally Aligned Video to GPS Geolocalization with Denoising Sequence Prediction at a Global Scale
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kulkarni_VidTAG_Temporally_Aligned_Video_to_GPS_Geolocalization_with_Denoising_Sequence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kulkarni_VidTAG_Temporally_Aligned_Video_to_GPS_Geolocalization_with_Denoising_Sequence_CVPR_2026_paper.pdf

## Abstract-backed summary

The task of video geolocalization aims to determine the precise GPS coordinates of a video's origin
and map its trajectory; with applications in forensics, social media, and exploration. Existing
classification-based approaches operate at a coarse city-level granularity and fail to capture
fine-grained details, while image retrieval methods are impractical on a global scale due to the
need for extensive image galleries which are infeasible to compile. Comparatively, constructing a
gallery of GPS coordinates is straightforward and inexpensive. We propose VidTAG, a dual-encoder
framework that performs frame-to-GPS retrieval using both self-supervised and language-aligned
features. To address temporal inconsistencies in video predictions, we introduce the TempGeo module,
which aligns frame embeddings, and the GeoRefiner module, an encoder-decoder architecture that
refines GPS features using said aligned frame embeddings. Evaluations on Mapillary (MSLS) and GAMa
datasets demonstrate our model's ability to generate temporally consistent trajectories and
outperform baselines, achieving a 20% improvement at the 1 km threshold over GeoCLIP. We also beat
current State-of-the-Art by 25% on global coarse grained video geolocalization (CityGuessr68k). Our
approach enables fine-grained video geolocalization and lays a strong foundation for future
research. More details on the project webpage: parthpk.github.io/vidtag webpage.

## Key concepts

- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/geolocalization|Geolocalization]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/3237 - VidTAG - Temporally Aligned Video to GPS Geolocalization with Denoising Sequence Prediction at a Global Scale]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kulkarni, Parth Parag, Gupta, Rohit, Chhipa, Prakash Chandra, Shah, Mubarak

